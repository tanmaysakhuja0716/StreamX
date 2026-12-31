"""Small compiler regressions for ViewBolt built-in controls and state."""
import ast
import json
from pathlib import Path
import unittest

from viewbolt_ui.compiler.reactive_entry import reactive_exports


COUNTER = '''import viewbolt as st
if "count" not in st.session_state:
    st.session_state.count=0
if st.button("increase"):
    st.session_state.count+=1
st.write(st.session_state.count)
'''


def metadata(source):
    module = ast.parse(reactive_exports(source))
    return {stmt.targets[0].id: stmt.value.value for stmt in module.body
            if isinstance(stmt, ast.Assign) and isinstance(stmt.value, ast.Constant)}


class BuiltinControlTests(unittest.TestCase):
    def nodes(self, source):
        data = metadata(source)
        self.assertIn("sx_reactive_graph", data, data.get("sx_reactive_reason"))
        return json.loads(data["sx_reactive_graph"])["nodes"]

    def test_counter(self):
        state, button, output = self.nodes(COUNTER)
        self.assertEqual(state["event"], {"key": "count", "role": "state", "initial": 0})
        self.assertEqual(button["event"]["state"], state["target"])
        self.assertEqual(button["event"]["op"], "add")
        self.assertEqual(button["event"]["amount"], 1)
        self.assertEqual(output["parents"], [state["id"]])
        self.assertEqual([n["line"] for n in (state, button, output)], [2, 4, 6])

    def test_alias_and_existing_defaults(self):
        nodes = self.nodes("""import streamlit as ui
ui.session_state.setdefault("score", 10)
if ui.button("Minus", key="dec"):
    ui.session_state["score"] = ui.session_state["score"] - 2
ui.write(ui.session_state.score)
""")
        self.assertEqual(nodes[1]["event"]["op"], "sub")
        self.assertEqual(nodes[2]["parents"], [0])

    def test_demo(self):
        root = Path(__file__).resolve().parents[1]
        nodes = self.nodes((root / "examples/reactive_builtins/app.py").read_text(encoding="utf-8"))
        actions = [n for n in nodes if n.get("event", {}).get("role") == "button"]
        self.assertIn("disabled_by", actions[0])
        self.assertEqual(actions[1]["event"]["op"], "toggle")
        self.assertEqual([op["amount"] for op in actions[2]["event"]["ops"]], [0, False])
        self.assertEqual(nodes[-1]["parents"], [nodes[-2]["id"]])

    def test_keyword_dependency(self):
        nodes = self.nodes("""import viewbolt as st
name = st.text_input("Name")
st.progress(0.5, text=name)
""")
        self.assertEqual(nodes[1]["parents"], [0])

    def test_declines_unsafe_patterns(self):
        for source in (
            COUNTER.replace("if st.button", "st.write(st.session_state.count)\nif st.button"),
            COUNTER.replace("count=0", "other=0"),
            COUNTER.replace("count+=1", "count+=1\n    print('effect')"),
            COUNTER.replace('"increase"', '"increase", key="count"'),
            COUNTER.replace("count+=1", "count+=get_value()"),
            "# viewbolt: full\n" + COUNTER,
        ):
            with self.subTest(source=source):
                self.assertIn("sx_reactive_reason", metadata(source))
