"""Compile a fixed Step 45 fixture once. Run its real JS blocks without a browser."""
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest

from viewbolt_ui.compiler.reactive_blocks import build_blocks


APP = """import viewbolt as st
a = st.slider("Number", 1, 100)
b = a * 2
c = a + 10
total = b + c
st.write(total)
person = st.text_input("Name")
st.write(person)
st.write(person, total)
"""
ROOT = Path(__file__).resolve().parents[1]
NODE = shutil.which("node")

PRELUDE = """
import assert from 'node:assert/strict';
import { createReactiveRuntime } from './runtime.mjs';
import { readFileSync } from 'node:fs';
globalThis.window = globalThis;
const { sx_blocks } = await import('./compiled/sx_demo.js');
const graph = JSON.parse(readFileSync('./graph.json', 'utf8'));
const runtime = createReactiveRuntime(graph, sx_blocks);
let reads = 0;
const widgets = id => ({
    slider() { reads++; return 10; },
    text_input() { reads++; return 'Tanmay'; }
});
const first = runtime.mount(widgets);
const args = result => result.outputs.map(output => output.args);
"""


@unittest.skipUnless(NODE, "Install Node.js to run reactive runtime tests")
class ReactiveRuntimeTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        temp = tempfile.TemporaryDirectory(prefix="sx_runtime_")
        cls.addClassCleanup(temp.cleanup)
        cls.work = Path(temp.name).resolve()
        program = build_blocks(APP)
        names = ", ".join(block.name for block in program.blocks)
        source = program.emit_python() + "\n\nsx_blocks = [" + names + "]\n"
        (cls.work / "sx_demo.py").write_text(source, encoding="utf-8")
        (cls.work / "graph.json").write_text(json.dumps(program.graph.to_dict()), encoding="utf-8")
        (cls.work / "package.json").write_text('{"type":"module"}', encoding="utf-8")
        shutil.copyfile(ROOT / "viewbolt_ui/renderer/core/reactive_runtime.js", cls.work / "runtime.mjs")
        proc = subprocess.run(
            [sys.executable, "-m", "transcrypt", "-b", "-n", "-k", "-t", "-o",
             "-od", str(cls.work / "compiled"), str(cls.work / "sx_demo.py")],
            capture_output=True, text=True, cwd=cls.work, timeout=60,
        )
        if proc.returncode:
            raise RuntimeError(proc.stdout + proc.stderr)

    def js(self, source):
        proc = subprocess.run(
            [NODE, "--input-type=module"], input=PRELUDE + source,
            capture_output=True, text=True, cwd=self.work, timeout=15,
        )
        self.assertEqual(proc.returncode, 0, proc.stderr + proc.stdout)
        if proc.stdout.strip():
            print(proc.stdout.strip())

    def test_initial_state(self):
        self.js("""
        assert.deepEqual(first.executed, [0,1,2,3,4,5,6,7]);
        assert.deepEqual(args(first), [[40], ['Tanmay'], ['Tanmay', 40]]);
        assert.equal(runtime.snapshot().values.total, 40);
        assert.equal(reads, 2);
        """)

    def test_slider_then_name(self):
        self.js("""
        const a = runtime.update({a: 20});
        assert.deepEqual(a.executed, [1,2,3,4,7]);
        assert.deepEqual(args(a), [[70], ['Tanmay', 70]]);
        const person = runtime.update({person: 'TJ'});
        assert.deepEqual(person.executed, [6,7]);
        assert.deepEqual(args(person), [['TJ'], ['TJ', 70]]);
        assert.equal(reads, 2);
        console.log('Slider changed:', a.executed, 'Name changed:', person.executed);
        """)

    def test_no_change(self):
        self.js("""
        const same = runtime.update({a:10, person:'Tanmay'});
        assert.deepEqual(same, {revision:1, executed:[], outputs:[]});
        assert.deepEqual(runtime.update({}).executed, []);
        """)

    def test_same_turn_batch(self):
        self.js("""
        const one = runtime.schedule({a:15});
        const two = runtime.schedule({person:'TJ', a:20});
        assert.equal(one, two);
        assert.equal(runtime.snapshot().values.a, 10);
        assert.throws(() => runtime.update({a:2}), /pending/);
        const result = await two;
        assert.equal(result.revision, 2);
        assert.deepEqual(result.executed, [1,2,3,4,6,7]);
        assert.deepEqual(args(result), [[70], ['TJ'], ['TJ', 70]]);
        console.log('Batched:', result.executed, 'Shared output:', args(result)[2]);
        """)

    def test_reverted_change(self):
        self.js("""
        const result = runtime.schedule({a: 99});
        runtime.schedule({a:10});
        assert.deepEqual((await result).executed, []);
        """)

    def test_unchanged_derived_value(self):
        self.js("""
        const fns = [...sx_blocks];
        fns[3] = () => 40;
        const r = createReactiveRuntime(graph, fns);
        r.mount(widgets);
        assert.deepEqual(r.update({a:20}).executed, [1,2,3]);
        """)

    def test_invalid_batch_rejected(self):
        self.js("""
        const before = runtime.snapshot();
        assert.throws(() => runtime.schedule({a:30, total:0}), /Unknown widget/);
        assert.throws(() => runtime.update({a:[]}), /scalar/);
        assert.deepEqual(runtime.snapshot(), before);
        """)

    def test_failure_rolls_back_and_recovers(self):
        self.js("""
        const fns = [...sx_blocks];
        let fail = false;
        fns[7] = (...args) => {
            if (fail) throw new Error('forced output error');
            return sx_blocks[7](...args);
        };
        const r = createReactiveRuntime(graph, fns);
        r.mount(widgets);
        const before = r.snapshot();
        fail = true;
        await assert.rejects(r.schedule({a:20}), /forced output/);
        assert.deepEqual(r.snapshot(), before);
        fail = false;
        assert.equal((await r.schedule({a:20})).revision, 2);
        assert.equal(r.snapshot().values.total, 70);
        """)

    def test_dispose_and_isolation(self):
        self.js("""
        const other = createReactiveRuntime(graph, sx_blocks);
        assert.throws(() => other.update({a:2}), /Mount/);
        other.mount(widgets);
        const ticket = runtime.schedule({a:30});
        runtime.dispose();
        await assert.rejects(ticket, /disposed/);
        assert.throws(() => runtime.snapshot(), /disposed/);
        assert.equal(other.snapshot().values.a, 10);
        """)

    def test_fallback_and_malformed_graph(self):
        self.js("""
        assert.throws(() => createReactiveRuntime({...graph, fallback_reason:'If'}, sx_blocks),
                      /Full rerun/);
        graph.nodes[1].parents = [2];
        assert.throws(() => createReactiveRuntime(graph, sx_blocks), /Invalid dependency/);
        """)


if __name__ == "__main__":
    unittest.main()
