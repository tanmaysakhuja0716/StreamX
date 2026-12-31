"""Standalone tests. No browser, ViewBolt server or external packages required."""
import unittest

from viewbolt_ui.compiler.reactive_analysis import analyze


APP = """import viewbolt as st
a = st.slider("Number", 1, 100)
b = a * 2
c = b + 10
st.write(c)
name = st.text_input("Name")
st.write(name)
"""


class ReactiveAnalysisTests(unittest.TestCase):
    def test_independent_widgets(self):
        plan = analyze(APP)
        self.assertIsNone(plan.fallback_reason)
        self.assertEqual(plan.inputs, ("a", "name"))
        self.assertEqual([s.line for s in plan.affected("a")], [3, 4, 5])
        self.assertEqual([s.line for s in plan.affected("name")], [7])

    def test_shared_output_runs_once(self):
        plan = analyze(APP + "st.write(c, name, a, c)\n")
        self.assertEqual([s.line for s in plan.affected("name", "a")], [3, 4, 5, 7, 8])
        self.assertEqual(plan.steps[-1].parents, (0, 2, 4))
        self.assertEqual(plan.affected("name")[-1].reads, ("a", "c", "name"))

    def test_alias_constants_and_format_spec(self):
        plan = analyze('''import streamlit as ui
ui.title("Demo")
factor = 2
n = ui.number_input("n", value=-1)
width = ui.slider("width", 1, 5)
v = n * factor
ui.write(f"{v:{width}}")
''')
        self.assertEqual([s.line for s in plan.affected("n")], [6, 7])
        self.assertEqual([s.line for s in plan.affected("width")], [7])

    def test_same_line_statements_have_different_ids(self):
        plan = analyze(APP + "x = a + 1; y = x * 2; st.text(y)")
        self.assertEqual(plan.steps[-1].parents, (7,))
        self.assertEqual([s.target for s in plan.affected("a")[-3:]], ["x", "y", None])

    def test_no_partial_plan_on_unsupported_code(self):
        for tail in (
            'if st.button("Get code"): st.write(91)', 'a = a + 1', 'a += 1',
            'a[0] = 2', 'st.session_state.x = a', 'st.write(st.session_state.x)',
            'st.write(unknown)', 'x = fetch()', 'import requests', 'st = 42',
            'n = st.slider("Dynamic", 0, a)', 'x = st.text_input("Name")',
            'st.write(a, **options)', 'x = st.checkbox("c", on_change=callback)',
            'for i in range(3): st.write(i)', 'def f(): return a',
        ):
            with self.subTest(tail=tail):
                plan = analyze(APP + tail)
                self.assertEqual(plan.steps, ())
                self.assertIn("line 8", plan.fallback_reason)
                with self.assertRaises(ValueError):
                    plan.affected("a")

    def test_input_key_is_not_variable_name(self):
        plan = analyze('import viewbolt as sx\nn = sx.checkbox("Go", key="ok")')
        self.assertEqual(plan.inputs, ("n",))
        self.assertEqual(plan.affected("n"), ())
        with self.assertRaises(ValueError):
            plan.affected("ok")

    def test_syntax_errors_remain_visible(self):
        with self.assertRaises(SyntaxError):
            analyze("x = (")


if __name__ == "__main__":
    unittest.main()
