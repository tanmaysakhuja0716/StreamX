"""Exercise generated functions on fixed test fixtures only, without a browser."""
import unittest

from viewbolt_ui.compiler.reactive_blocks import build_blocks


APP = """import viewbolt as st
a = st.slider("Number", 1, 100)
b = a * 2
c = a + 10
total = b + c
st.write(total)
name = st.text_input("Name")
st.write(name)
st.write(name, total)
"""


class FakeUI:
    def __init__(self):
        self.calls = []

    def slider(self, label, low, high):
        self.calls.append(("slider", label, low, high))
        return 10

    def text_input(self, label):
        self.calls.append(("text_input", label))
        return "Tanmay"

    def write(self, *args):
        self.calls.append(("write", *args))


def functions(program):
    # Only the hardcoded test fixtures are executed. The compiler never
    # evaluates source passed to it, and the CLI only prints generated code.
    namespace = {}
    exec(program.emit_python(), namespace)
    return namespace


def run(blocks, namespace, ui, values):
    for block in blocks:
        args = [ui] if block.needs_ui else []
        args.extend(values[i] for i in block.step.parents)
        values[block.id] = namespace[block.name](*args)


class ReactiveBlockTests(unittest.TestCase):
    def test_initial_pass(self):
        p = build_blocks(APP)
        ui, values = FakeUI(), {}
        run(p.blocks, functions(p), ui, values)
        self.assertEqual(ui.calls, [
            ("slider", "Number", 1, 100), ("write", 40),
            ("text_input", "Name"), ("write", "Tanmay"), ("write", "Tanmay", 40),
        ])

    def test_slider_only(self):
        p = build_blocks(APP)
        ui, values = FakeUI(), {0: 20, 5: "Tanmay"}
        blocks = p.affected("a")
        self.assertEqual([b.id for b in blocks], [1, 2, 3, 4, 7])
        run(blocks, functions(p), ui, values)
        self.assertEqual(ui.calls, [("write", 70), ("write", "Tanmay", 70)])

    def test_name_reuses_previous_total(self):
        p = build_blocks(APP)
        ui = FakeUI()
        run(p.affected("name"), functions(p), ui, {3: 40, 5: "TJ"})
        self.assertEqual(ui.calls, [("write", "TJ"), ("write", "TJ", 40)])

    def test_batch_shared_output_once(self):
        p = build_blocks(APP)
        ui = FakeUI()
        run(p.affected("name", "a", "a"), functions(p), ui, {0: 5, 5: "TJ"})
        self.assertEqual(ui.calls, [("write", 25), ("write", "TJ"), ("write", "TJ", 25)])

    def test_alias_docstring_and_same_line(self):
        p = build_blocks('"""demo"""\nimport streamlit as ui\nx = 3; y = x + 1; ui.write(y, x)')
        ui = FakeUI()
        run(p.blocks, functions(p), ui, {})
        self.assertEqual(ui.calls, [("write", 4, 3)])

    def test_independent_function(self):
        p = build_blocks(APP)
        ns = {}
        exec(p.blocks[3].source, ns)
        self.assertEqual(ns[p.blocks[3].name](8, 9), 17)

    def test_static_output_and_fstring(self):
        p = build_blocks('import viewbolt as s\ns.write("start")\nx = 7\ns.write(f"{x:03d}")')
        ui = FakeUI()
        run(p.blocks, functions(p), ui, {})
        self.assertEqual(ui.calls, [("write", "start"), ("write", "007")])

    def test_deferred_exception(self):
        p = build_blocks("x = 1 / 0")
        ns = functions(p)
        with self.assertRaises(ZeroDivisionError):
            ns[p.blocks[0].name]()

    def test_no_emission_on_fallback(self):
        p = build_blocks(APP + 'if st.button("Get code"): st.write(91)')
        self.assertTrue(p.fallback_reason)
        self.assertEqual(p.blocks, ())
        with self.assertRaises(ValueError):
            p.emit_python()
        with self.assertRaises(ValueError):
            p.affected("a")

    def test_unknown_widget(self):
        with self.assertRaises(ValueError):
            build_blocks(APP).affected("b")


if __name__ == "__main__":
    unittest.main()
