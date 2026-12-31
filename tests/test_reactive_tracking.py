import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest

from viewbolt_ui.compiler.reactive_entry import reactive_exports

ROOT = Path(__file__).resolve().parents[1]
APP = (ROOT / "examples/reactive_switch/app.py").read_text(encoding="utf-8")


class TrackingTests(unittest.TestCase):
    def test_active_reads(self):
        scope = {}
        exec(reactive_exports(APP), scope)
        graph = json.loads(scope["sx_reactive_graph"])
        node = graph["nodes"][3]
        self.assertTrue(node["track_reads"])
        for flag, expected in [(False, [0, 1]), (True, [0, 2])]:
            seen = []

            def read(index, value):
                seen.append(index)
                return value

            values = [flag, 10, 20]
            args = [values[i] for i in node["parents"]]
            result = scope["sx_reactive_blocks"][3](*args, read)
            self.assertEqual(result, 20 if flag else 10)
            self.assertEqual(seen, expected)

    @unittest.skipUnless(shutil.which("node"), "Node.js required")
    def test_switch_and_equal_result(self):
        with tempfile.TemporaryDirectory() as tmp:
            work = Path(tmp).resolve()
            (work / "package.json").write_text('{"type":"module"}')
            (work / "demo.py").write_text(reactive_exports(APP))
            shutil.copyfile(ROOT / "viewbolt_ui/renderer/core/reactive_runtime.js", work / "runtime.mjs")
            proc = subprocess.run([sys.executable, "-m", "transcrypt", "-b", "-n", "-k", "-t", "-o",
                                   "-od", str(work / "compiled"), str(work / "demo.py")],
                                  cwd=work, capture_output=True, text=True, timeout=60)
            self.assertEqual(proc.returncode, 0, proc.stdout + proc.stderr)
            proc = subprocess.run([shutil.which("node"), "--input-type=module"], cwd=work,
                                  capture_output=True, text=True, timeout=20, input="""
import assert from 'node:assert/strict';
import {createReactiveRuntime} from './runtime.mjs';
globalThis.window = globalThis;
const app = await import('./compiled/demo.js');
const rt = createReactiveRuntime(JSON.parse(app.sx_reactive_graph), app.sx_reactive_blocks);
rt.mount(() => ({slider: (label, lo, hi, value) => value, checkbox: () => false}));
assert.deepEqual(rt.update({second: 10}).executed, []);
assert.deepEqual(rt.update({use_second: true}).executed, [3]);
assert.deepEqual(rt.update({first: 77}).executed, []);
assert.deepEqual(rt.update({second: 25}).executed, [3,4]);
assert.equal(rt.snapshot().values.selected, 25);
assert.deepEqual(rt.update({first: 50, use_second: false}).executed, [3,4]);
assert.equal(rt.snapshot().values.selected, 50);
""")
            self.assertEqual(proc.returncode, 0, proc.stderr)
