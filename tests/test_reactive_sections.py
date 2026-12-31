import json
from pathlib import Path
import unittest

from viewbolt_ui.compiler.reactive_entry import reactive_exports


APP = (Path(__file__).resolve().parents[1] / "examples/reactive_catalog/app.py").read_text()


def load(source=APP):
    scope = {}
    exec(reactive_exports(source), scope)
    return scope


class SectionTests(unittest.TestCase):
    def test_guards(self):
        nodes = json.loads(load()["sx_reactive_graph"])["nodes"]
        self.assertEqual([n["target"] for n in nodes if n.get("visible_if") == "opened"],
                         ["index", "qty"])
        self.assertEqual(nodes[-1]["reads"], ["customer"])

    def run_compute(self, target, **values):
        scope = load()
        nodes = json.loads(scope["sx_reactive_graph"])["nodes"]
        node = next(n for n in nodes if n["target"] == target)
        args = [values[k] for k in node["reads"]]
        used = []
        def track(i, value):
            used.append(i)
            return value
        return scope["sx_reactive_blocks"][node["id"]](*args, track), used

    def test_closed_branch(self):
        self.assertEqual(self.run_compute("product", opened=False, index=999), (None, [0]))

    def test_list_lookup(self):
        self.assertEqual(self.run_compute("product", opened=True, index=2)[0], "Bag")

    def test_dict_lookup(self):
        self.assertEqual(self.run_compute("cost", opened=True, product="Pen", qty=3)[0], 60)

    def test_branch_escape(self):
        self.assertIn("sx_reactive_reason", load(APP + "st.write(cost)"))

    def test_collection_writes(self):
        for stmt in ['products.append("Test")', 'prices["Book"] = 1', 'st.write(products)']:
            with self.subTest(stmt=stmt):
                self.assertIn("sx_reactive_reason", load(APP + stmt))

    def test_conditional_key_fallback(self):
        self.assertIn("sx_reactive_reason", load(APP.replace('0, 2, 0)', '0, 2, 0, key="idx")')))
