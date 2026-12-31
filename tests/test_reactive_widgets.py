"""Tests for inline widget extraction, with the same public compiler entry as run/build."""
import json
import os
import unittest
from unittest.mock import patch

from viewbolt_ui.compiler.reactive_entry import reactive_exports


def export(source):
    scope = {}
    exec(reactive_exports(source), scope)
    return scope


def graph(source):
    scope = export(source)
    if 'sx_reactive_graph' not in scope:
        raise AssertionError(scope.get('sx_reactive_reason'))
    return json.loads(scope['sx_reactive_graph'])


class ReactiveWidgetTests(unittest.TestCase):
    def test_registration(self):
        app = """import viewbolt as st
st.title("Technical App")
name=st.text_input("Enter name: ")
if name:
    st.subheader(f"Hello {name}")
if st.button("Continue",disabled=not name):
    st.success(f"{name}, you are registered")
"""
        g = graph(app)
        nodes = g['nodes']
        self.assertEqual([x['line'] for x in nodes], [2, 3, 4, 6, 6, 6])
        self.assertEqual(nodes[3]['reads'], ['name'])
        self.assertEqual(nodes[4]['disabled_by'], nodes[3]['target'])
        self.assertTrue(nodes[4]['pulse'])
        self.assertEqual(set(nodes[5]['parents']), {1, 4})
        self.assertTrue(nodes[5]['track_reads'])
        self.assertIn('sx_reactive_reason', export('# viewbolt: full\n' + app))

    def test_aliases_inline_controls_and_fresh_names(self):
        g = graph("""import streamlit as ui
_sx_input_1 = ui.text_input("Input", live=True)
if ui.toggle("Show"):
    ui.info(_sx_input_1)
if not ui.checkbox("Hide"):
    ui.warning("Visible")
if ui.selectbox("Level", ["A","B"]) == "A":
    ui.success("Selected")
if ui.radio("Team", ["X","Y"]) == "Y":
    ui.error("Unavailable")
ui.write(ui.slider("Count", 1, 5))
""")
        self.assertEqual(len(g['inputs']), 6)
        self.assertEqual(g['inputs']['_sx_input_1'], 0)

    def test_control_metadata(self):
        g = graph("""import viewbolt as st
enabled = st.toggle("Enabled")
label = st.text_input("Label", disabled=not enabled)
send = st.button("Save", key="one", disabled=not label)
if send:
    st.success(label)
elif enabled:
    st.info("Waiting")
if st.button("Save", key="two"):
    st.caption("Another save")
""")
        self.assertEqual(sum(bool(n.get('pulse')) for n in g['nodes']), 2)
        self.assertEqual(sum('disabled_by' in n for n in g['nodes']), 2)

    def test_unsafe_calls_stay_full(self):
        prefix = 'import viewbolt as st\nflag = st.checkbox("Flag")\n'
        for body in [
            'if flag and st.button("Only sometimes"): st.write(1)',
            'if st.button("A"): send_email()',
            'if st.button("A", on_click=save): st.success("ok")',
            'if flag:\n    if st.button("Nested"): st.write(1)',
            'if st.button("A", disabled=fetch()): st.write(1)',
            'if st.button("A"): st.session_state.x = 1',
            'if st.button("A"): st.write(1)\nif st.button("A"): st.write(2)',
            'p = st.multiselect("Many", ["a","b"])\nst.write(p)',
            'if st.selectbox("Dynamic", get_choices()): st.write(1)',
        ]:
            with self.subTest(body=body):
                scope = export(prefix + body)
                self.assertIn('sx_reactive_reason', scope)
                self.assertNotIn('sx_reactive_graph', scope)

    def test_advanced_control_flow(self):
        import beniget
        src = """import viewbolt as st
st.title("Totals")
qty = st.slider("Quantity", 1, 20, 3)
total = sum(i*i for i in range(qty))
if st.button("Total", disabled=qty < 2):
    st.success(total)
"""
        with patch.dict(os.environ, VIEWBOLT_ADVANCED='1'), patch.object(
                beniget, "DefUseChains", wraps=beniget.DefUseChains) as tracker:
            g = graph(src)
            tracker.assert_called()
        self.assertEqual(g['planner'], 'advanced')
        self.assertEqual(g['nodes'][2]['parents'], [1])
        self.assertEqual(set(g['nodes'][-1]['parents']), {2, 4})
        with patch.dict(os.environ, VIEWBOLT_ADVANCED='0'):
            self.assertIn('sx_reactive_reason', export(src))
