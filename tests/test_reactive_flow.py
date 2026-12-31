"""Control flow, generated Python, and one Transcrypt/Node integration fixture."""
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest

from viewbolt_ui.compiler.reactive_blocks import build_blocks
from viewbolt_ui.compiler.reactive_entry import reactive_exports


ROOT = Path(__file__).resolve().parents[1]
APP = (ROOT / "examples/reactive_checkout/app.py").read_text(encoding="utf-8")
INPUT = 'import viewbolt as st\nx = st.slider("Count", 1, 10)\n'


def functions(program):
    # Only fixed local test fixtures are executed here.
    namespace = {}
    exec(program.emit_python(), namespace)
    return [namespace[b.name] for b in program.blocks]


class ReactiveFlowTests(unittest.TestCase):
    def test_checkout_dependencies(self):
        p = build_blocks(APP)
        self.assertIsNone(p.fallback_reason)
        self.assertEqual([b.id for b in p.affected("customer")], [10])
        self.assertEqual([b.id for b in p.affected("member")], [5, 6, 8, 9])
        self.assertEqual(p.blocks[4].step.reads, ("price", "units"))

    def test_if_elif_assignment(self):
        p = build_blocks(INPUT + """if x < 2:
    y = 1
elif x < 5:
    y = 2
else:
    y = 3
""")
        calculate = functions(p)[1]
        self.assertEqual([calculate(n) for n in (1, 2, 5)], [1, 2, 3])

    def test_lazy_branch(self):
        p = build_blocks(INPUT + "v = 12 / x if x != 0 else 7")
        self.assertEqual(functions(p)[1](0), 7)

    def test_multiple_output_branches(self):
        class UI:
            def __init__(self):
                self.calls = []

            def write(self, *args):
                self.calls.append(args)

            caption = write
        render = functions(build_blocks(APP))[8]
        for args, count in [((40, True), 2), ((0, True), 1), ((0, False), 0)]:
            ui = UI()
            render(ui, *args)
            self.assertEqual(len(ui.calls), count)

    def test_helper_chain(self):
        p = build_blocks(INPUT + """def twice(n):
    return n * 2
def total(n):
    value = 0
    for k in range(1, n):
        value += twice(k)
    return value
result = total(x)
st.write(result)
""")
        self.assertNotIn("def twice", p.blocks[2].source)
        block = functions(p)[1]
        self.assertEqual(block(1), 0)
        self.assertEqual(block(4), 12)

    def test_branch_local_initialization(self):
        p = build_blocks(INPUT + """def classify(n):
    if n > 5:
        label = "high"
    else:
        label = "low"
    return label
v = classify(x)
""")
        self.assertEqual(functions(p)[1](8), "high")

    def test_unknown_calls_or_side_effects_fall_back(self):
        for body in ["return fetch(n)", "return x + n", "return f(n)",
                     "st.write(n)\n    return n", "return st.session_state.x",
                     "n.append(1)\n    return n"]:
            with self.subTest(body=body):
                p = build_blocks(INPUT + "def f(n):\n    " + body + "\ny = f(x)")
                self.assertTrue(p.fallback_reason)
                self.assertEqual(p.blocks, ())

    def test_partial_assignments_and_dynamic_widgets(self):
        for tail in ['if x: y = 1', 'if x: y = 1\nelse: z = 2',
                     'if x: st.checkbox("Unknown")', 'if x: st.write(x)\nelse: y = 0']:
            with self.subTest(tail=tail):
                self.assertTrue(build_blocks(INPUT + tail).fallback_reason)

    def test_uninitialized_locals(self):
        for body in ["if n: v = 1\n    return v", "for i in range(n): v = i\n    return v",
                     "if n: return 1", "v += 1\n    return v"]:
            with self.subTest(body=body):
                self.assertTrue(build_blocks(INPUT + "def f(n):\n    " + body).fallback_reason)

    def test_reject_counter_or_bound_changes(self):
        for var in ("i", "n"):
            code = f"def f(n):\n    for i in range(n): {var} += 1\n    return n"
            self.assertTrue(build_blocks(INPUT + code).fallback_reason)

    def test_names_and_positions_are_not_fixed(self):
        p = build_blocks('''import viewbolt as ui
ui.title("New layout")
tag = ui.text_input("Tag")
size = ui.slider("Size", 1, 9)
adjusted = size * 4
ui.write(tag)
ui.write(adjusted)
''')
        self.assertEqual([b.id for b in p.affected("size")], [3, 5])
        self.assertEqual([b.id for b in p.affected("tag")], [4])

    @unittest.skipUnless(shutil.which("node"), "Node.js required")
    def test_checkout_transcrypt(self):
        with tempfile.TemporaryDirectory(prefix="sx_checkout_") as tmp:
            work = Path(tmp).resolve()
            (work / "package.json").write_text('{"type":"module"}', encoding="utf-8")
            (work / "checkout.py").write_text(reactive_exports(APP), encoding="utf-8")
            shutil.copyfile(ROOT / "viewbolt_ui/renderer/core/reactive_runtime.js", work / "runtime.mjs")
            result = subprocess.run(
                [sys.executable, "-m", "transcrypt", "-b", "-n", "-k", "-t", "-o",
                 "-od", str(work / "compiled"), str(work / "checkout.py")],
                cwd=work, text=True, capture_output=True, timeout=60)
            self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
            script = """
import assert from 'node:assert/strict';
import { createReactiveRuntime } from './runtime.mjs';
globalThis.window = globalThis;
const app = await import('./compiled/checkout.js');
const rt = createReactiveRuntime(JSON.parse(app.sx_reactive_graph), app.sx_reactive_blocks);
rt.mount(() => ({
    slider: () => 2, number_input: () => 100,
    checkbox: () => false, text_input: () => 'Tanmay'
}));
assert.equal(rt.snapshot().values.payable, 200);
assert.deepEqual(rt.update({customer: 'TJ'}).executed, [10]);
assert.deepEqual(rt.update({member: true}).executed, [5,8]);
const sale = rt.update({units: 4});
assert.equal(rt.snapshot().values.payable, 360);
assert.equal(sale.outputs.find(x => x.id === 8).items.length, 2);
const plain = rt.update({member: false});
assert.equal(rt.snapshot().values.payable, 400);
assert.deepEqual(plain.outputs.find(x => x.id === 8).items, []);
"""
            result = subprocess.run([shutil.which("node"), "--input-type=module"], input=script,
                                    cwd=work, text=True, capture_output=True, timeout=20)
            self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
