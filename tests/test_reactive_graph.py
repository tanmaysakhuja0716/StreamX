"""Graph diagnostics only. No browser or development server is required."""
import json
import unittest

from viewbolt_ui.compiler.reactive_analysis import Analysis, Step
from viewbolt_ui.compiler.reactive_graph import DependencyGraph, build_graph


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


class GraphTests(unittest.TestCase):
    def test_direct_edges(self):
        graph = build_graph(APP)
        self.assertEqual(dict(graph.inputs), {"a": 0, "name": 5})
        self.assertEqual(graph.children, ((1, 2), (3,), (3,), (4, 7), (), (6, 7), (), ()))

    def test_diamond_is_ordered_and_deduplicated(self):
        graph = build_graph(APP)
        self.assertEqual(graph.affected_ids("a"), (1, 2, 3, 4, 7))
        self.assertEqual(graph.affected_ids("name"), (6, 7))
        self.assertEqual(graph.affected_ids("name", "a", "a"), (1, 2, 3, 4, 6, 7))
        self.assertEqual(graph.affected_ids(), ())

    def test_agrees_with_linear_analyzer(self):
        graph = build_graph(APP)
        for inputs in [(), ("a",), ("name",), ("name", "a")]:
            steps = tuple(graph.analysis.steps[i] for i in graph.affected_ids(*inputs))
            self.assertEqual(steps, graph.analysis.affected(*inputs))

    def test_constants_and_unrelated_outputs_are_skipped(self):
        graph = build_graph('import viewbolt as st\nx = st.checkbox("On")\nk = 2\nst.write(k)\nst.write(x, k)')
        self.assertEqual(graph.affected_ids("x"), (3,))

    def test_unknown_input_rejected(self):
        with self.assertRaisesRegex(ValueError, "Unknown widget"):
            build_graph(APP).affected_ids("total")

    def test_fallback_discards_graph(self):
        graph = build_graph(APP + 'if st.button("Get code"): st.write(91)')
        self.assertTrue(graph.analysis.fallback_reason)
        self.assertEqual(graph.to_dict()["nodes"], [])
        with self.assertRaises(ValueError):
            graph.affected_ids("name")

    def test_json_and_multiple_statements_per_line(self):
        graph = build_graph('import viewbolt as st\nx = st.slider("Private label"); y = x + 1; st.write(y)')
        encoded = json.dumps(graph.to_dict())
        self.assertNotIn("Private label", encoded)
        nodes = json.loads(encoded)["nodes"]
        self.assertEqual([n["id"] for n in nodes], [0, 1, 2])
        self.assertEqual([n["line"] for n in nodes], [2, 2, 2])
        self.assertEqual(nodes[1]["parents"], [0])
        self.assertEqual(nodes[1]["children"], [2])

    def test_cycle_rejected(self):
        with self.assertRaisesRegex(ValueError, "Invalid edge"):
            DependencyGraph(Analysis((Step(1, "compute", "x", ("x",), (0,)),)))


if __name__ == "__main__":
    unittest.main()
