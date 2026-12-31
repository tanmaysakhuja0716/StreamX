"""Supported callback bindings, effect checks and graph edges."""
import json
import os
import unittest
from unittest.mock import patch

import beniget

from viewbolt_ui.compiler.reactive_entry import reactive_exports

APP = """import viewbolt as st
st.session_state.setdefault("count", 0)
def add(step):
    st.session_state.count += step
name = st.text_input("Name")
st.button("Add", on_click=add, args=(2,), disabled=not name)
st.checkbox("Bonus", on_change=add, args=(1,))
st.write(st.session_state.count)
st.write(name)
"""


def graph(source):
    scope = {}
    exec(reactive_exports(source), scope)
    if "sx_reactive_graph" not in scope:
        raise AssertionError(scope["sx_reactive_reason"])
    return json.loads(scope["sx_reactive_graph"])


@patch.dict(os.environ, VIEWBOLT_ADVANCED="1")
class CallbackTests(unittest.TestCase):
    def test_resolves_functions(self):
        with patch.object(beniget, "DefUseChains", wraps=beniget.DefUseChains) as du:
            g = graph(APP)
            du.assert_called()
        self.assertEqual(g["planner"], "callbacks")
        nodes = g["nodes"]
        self.assertEqual([n["line"] for n in nodes], [2, 5, 6, 6, 7, 8, 9])
        self.assertEqual(nodes[3]["disabled_by"], nodes[2]["target"])
        for i, amount in [(3, 2), (4, 1)]:
            self.assertEqual(nodes[i]["callback"], [
                dict(state=nodes[0]["target"], op="add", amount=amount)])
        self.assertEqual(nodes[5]["parents"], [0])
        self.assertEqual(nodes[6]["parents"], [1])

    def test_alias_and_effect_order(self):
        src = """import streamlit as ui
if 'count' not in ui.session_state:
    ui.session_state['count'] = 3
ui.session_state.setdefault('flag', False)
def run():
    ui.session_state['count'] = ui.session_state.count - 1
    ui.session_state.count += 2
    ui.session_state.flag = not ui.session_state['flag']
if ui.button('Run', on_click=run):
    ui.info(ui.session_state.count)
"""
        nodes = graph(src)["nodes"]
        self.assertEqual([x["op"] for x in nodes[2]["callback"]], ["sub", "add", "toggle"])
        self.assertEqual(set(nodes[3]["parents"]), {0, 2})

    def test_supported_change_controls(self):
        for control in ['text_input("T"', 'slider("S", 1, 10', 'toggle("T"',
                        'radio("R", ["A", "B"]', 'selectbox("S", [1,2]']:
            with self.subTest(control=control):
                g = graph(APP.replace('checkbox("Bonus"', control))
                self.assertEqual(g["nodes"][4]["callback"][0]["amount"], 1)

    def test_ordinary_widget_skips_beniget(self):
        with patch.object(beniget, "DefUseChains") as du:
            graph('import viewbolt as st\nif st.button("Go"): st.info("OK")')
            du.assert_not_called()

    def test_disabled_planner(self):
        with patch.dict(os.environ, VIEWBOLT_ADVANCED="0"):
            self.assertIn("sx_reactive_reason", reactive_exports(APP))
        self.assertIn("sx_reactive_reason", reactive_exports("# viewbolt: full\n" + APP))

    def test_rejects_unsafe_callbacks_as_a_whole(self):
        for old, new in [
            ("+= step", "+= step\n    send()"), ("+= step", "+= fetch()"),
            ("+= step", "= True"), ("+= step", "+= 2**70"),
            ("count +=", "other +="), ("def add", "@deco\ndef add"),
            ("add(step)", "add(st)"), ("name =", "add = 1\nname ="),
            ("add(step)", "add(step=1)"), ("args=(2,)", "args=(name,)"),
            ("on_click=add", "on_click=lambda: print(1)"),
            ("on_click=add", "on_click=other"), ("on_click=add", "on_change=add"),
            ('text_input("Name")', 'text_input("Name", key="count")'),
            ("count", "constructor"), ("count", "get"),
            ("st.write(name)", "st.write(add)"), ("name =", "def add(): pass\nname ="),
            ("args=(1,)", "kwargs={'step':1}"), ('"count", 0', '"count", 1.5'),
        ]:
            with self.subTest(replacement=new):
                result = reactive_exports(APP.replace(old, new))
                self.assertIn("sx_reactive_reason", result)
                self.assertNotIn("sx_reactive_graph =", result)
