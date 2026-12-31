import unittest

from viewbolt_ui.compiler.reactive_blocks import build_blocks
from viewbolt_ui.compiler.reactive_entry import reactive_exports


BASE = """import viewbolt as st
qty = st.slider("Quantity", 1, 10, 2, key="units")
person = st.text_input("Customer", "Tanmay", key="customer")
"""


class SessionTests(unittest.TestCase):
    def test_two_independent_keys(self):
        p = build_blocks(BASE + """bill = st.session_state.units * 100
st.write("Bill", bill)
st.write("Customer", st.session_state["customer"])
st.write("Order", st.session_state.customer, bill)
""")
        self.assertEqual([b.id for b in p.affected("qty")], [2, 3, 5])
        self.assertEqual([b.id for b in p.affected("person")], [4, 5])

    def test_alias_and_string_key(self):
        p = build_blocks('import streamlit as ui\na = ui.checkbox("A", key="a-b")\nui.write(ui.session_state["a-b"])')
        self.assertEqual(p.blocks[1].step.reads, ("a",))

    def test_direct_and_session_share_parent(self):
        p = build_blocks(BASE + "v = qty + st.session_state.units")
        self.assertEqual(p.blocks[2].step.parents, (0,))
        scope = {}
        exec(p.emit_python(), scope)
        self.assertEqual(scope["_sx_block_2"](7), 14)

    def test_conditional_session_reads(self):
        scope = {}
        exec(reactive_exports("# viewbolt: reactive\n" + BASE +
                              "v = st.session_state.customer if qty > 3 else 'Guest'"), scope)
        seen = []
        def read(i, value):
            seen.append(i)
            return value
        self.assertEqual(scope["sx_reactive_blocks"][2]("TJ", 2, read), "Guest")
        self.assertEqual(seen, [0])

    def test_unsupported_session_access(self):
        for tail in ["st.session_state.units += 1", "st.session_state['units'] = 4",
                     "v = st.session_state[person]", "v = st.session_state.missing",
                     "v = st.session_state.get('units')", "st.session_state.clear()"]:
            with self.subTest(tail=tail):
                self.assertTrue(build_blocks(BASE + tail).fallback_reason)

    def test_read_before_widget(self):
        p = build_blocks("import viewbolt as st\nst.write(st.session_state.units)\n"
                         "qty = st.slider('Q', 1, 10, key='units')")
        self.assertTrue(p.fallback_reason)
