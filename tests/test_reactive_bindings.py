"""Small opt-in compiler checks. No servers, browsers or full suite required."""
import json
import os
from pathlib import Path
import unittest
from unittest.mock import patch

from viewbolt_ui.compiler.reactive_entry import reactive_exports


ROOT = Path(__file__).resolve().parents[1]
APP = (ROOT / "examples/beniget_bindings/app.py").read_text(encoding="utf-8")
BASE = '''import viewbolt as st
qty = st.slider("Qty", 1, 10, 3)
rate = st.slider("Rate", 1, 100, 10)
'''


def export(source):
    scope = {}
    with patch.dict(os.environ, VIEWBOLT_ADVANCED="1"):
        exec(reactive_exports(source), scope)
    return scope


class BindingTests(unittest.TestCase):
    def graph(self, source):
        scope = export(source)
        self.assertIn("sx_reactive_graph", scope, scope.get("sx_reactive_reason"))
        graph = json.loads(scope["sx_reactive_graph"])
        self.assertEqual(graph["dependencyEngine"], "beniget")
        return graph["nodes"], scope["sx_reactive_blocks"]

    def test_simple(self):
        nodes, _ = self.graph(BASE + 'z = qty * rate; st.write(z)')
        self.assertEqual(nodes[2]["parents"], [0, 1])
        self.assertEqual(nodes[3]["parents"], [2])

    def test_closure_and_lazy_reads(self):
        nodes, funcs = self.graph(APP)
        self.assertEqual(nodes[4]["parents"], [2, 0, 1])
        self.assertEqual(nodes[6]["parents"], [3])
        seen = set()

        def read(parent, value):
            seen.add(parent)
            return value

        self.assertEqual(funcs[4](False, 3, 10, read), 0)
        self.assertEqual(seen, {2})
        seen.clear()
        self.assertEqual(funcs[4](True, 3, 10, read), 25)
        self.assertEqual(seen, {0, 1, 2})
        self.assertEqual(funcs[4](True, 3, 20, read), 55)

    def test_parameter_shadow(self):
        nodes, funcs = self.graph(BASE + """
def helper(rate):
    return min(abs(rate - 8), 10)
answer = helper(qty)
st.write(answer)
""")
        self.assertEqual(nodes[2]["parents"], [0])
        self.assertEqual(funcs[2](3), 5)

    def test_comprehension(self):
        nodes, funcs = self.graph(BASE + """
peak = max([i * rate for i in range(1, qty + 1)])
st.write(peak)
""")
        self.assertEqual(nodes[2]["parents"], [0, 1])
        self.assertEqual(funcs[2](3, 10), 30)

    def test_session_key(self):
        nodes, _ = self.graph(BASE.replace('1, 10, 3)', '1, 10, 3, key="units")')
                              + 'st.write(st.session_state.units)')
        self.assertEqual(nodes[2]["parents"], [0])

    def test_full(self):
        for source in ("# viewbolt: full\n" + APP, BASE + "st.write(missing)",
                       BASE + "st.write(fetch(qty))", BASE + "qty = rate\nst.write(qty)",
                       BASE + "xs = []\nother = xs\nother.append(qty)\nst.write(xs)",
                       BASE + "max = qty\nst.write(max(qty, rate))"):
            with self.subTest(source=source):
                scope = export(source)
                self.assertIn("sx_reactive_reason", scope)
                self.assertNotIn("sx_reactive_graph", scope)

    def test_missing_analyzer(self):
        with patch.dict("sys.modules", {"beniget": None}):
            scope = export(BASE + "st.write(qty)")
        self.assertIn("sx_reactive_reason", scope)
        self.assertNotIn("sx_reactive_graph", scope)


if __name__ == "__main__":
    unittest.main()
