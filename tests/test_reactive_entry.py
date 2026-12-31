"""Automatic selection and compiler export checks. Browser behaviour is tested separately."""
import ast
import json
import unittest

from viewbolt_ui.compiler.reactive_entry import reactive_exports

APP = """import viewbolt as st
a = st.slider("Number", 1, 100, 10)
b = a * 2
c = a + 10
total = b + c
st.write(total)
person = st.text_input("Name")
st.write(person)
st.write(person, total)
"""
MARKER = "# viewbolt: reactive\n"


class ReactiveEntryTests(unittest.TestCase):
    def test_automatic_graph_preserves_lines(self):
        scope = {}
        exec(reactive_exports(APP), scope)
        graph = json.loads(scope["sx_reactive_graph"])
        self.assertEqual(graph["nodes"][0]["line"], 2)
        self.assertEqual(graph["inputs"], {"a": 0, "person": 5})
        self.assertEqual(scope["sx_reactive_blocks"][3](20, 20), 40)
        self.assertEqual(reactive_exports(APP), reactive_exports(APP + MARKER))

    def test_export_order_and_graph(self):
        scope = {}
        exec(reactive_exports(MARKER + APP), scope)
        graph = json.loads(scope["sx_reactive_graph"])
        blocks = scope["sx_reactive_blocks"]
        self.assertEqual(graph["inputs"], {"a": 0, "person": 5})
        self.assertEqual(len(blocks), 8)
        self.assertEqual([fn.__name__ for fn in blocks],
                         ["_sx_block_" + str(n["id"]) for n in graph["nodes"]])
        self.assertEqual(blocks[3](20, 20), 40)
        self.assertEqual(graph["nodes"][0]["line"], 3)

    def test_fallback_no_partial_blocks(self):
        extra = 'if st.button("Get code"): send_email()'
        scope = {}
        exec(reactive_exports(MARKER + APP + extra), scope)
        self.assertIn("If", scope["sx_reactive_reason"])
        self.assertNotIn("sx_reactive_blocks", scope)

    def test_static_app_needs_no_scheduler(self):
        code = reactive_exports(MARKER + 'import viewbolt as st\nst.write("Hello")')
        self.assertIn("No tracked widgets", code)
        self.assertNotIn("sx_reactive_graph", code)

    def test_exports_do_not_run_widgets_at_module_load(self):
        tree = ast.parse(reactive_exports(MARKER + APP))
        for stmt in tree.body:
            if isinstance(stmt, ast.Assign):
                self.assertFalse(any(isinstance(n, ast.Call) for n in ast.walk(stmt)))
