import json
from pathlib import Path
import unittest

from viewbolt_ui.compiler.reactive_entry import reactive_exports

APP = (Path(__file__).resolve().parents[1] / "examples/reactive_counter/app.py").read_text()


def exports(source):
    scope = {}
    exec(reactive_exports(source), scope)
    return scope


class EventTests(unittest.TestCase):
    def test_actions(self):
        graph = json.loads(exports(APP)["sx_reactive_graph"])
        self.assertEqual([node["event"]["op"] for node in graph["nodes"][1:4]],
                         ["add", "sub", "set"])
        self.assertEqual(graph["nodes"][5]["parents"], [0])
        self.assertEqual(graph["nodes"][8]["parents"], [4])

    def test_new_key_and_step(self):
        graph = json.loads(exports(APP.replace("count", "points").replace("+= 1", "+= 7"))["sx_reactive_graph"])
        self.assertEqual(graph["nodes"][0]["event"]["key"], "points")
        self.assertEqual(graph["nodes"][1]["event"]["amount"], 7)

    def test_dynamic_action_fallback(self):
        self.assertIn("sx_reactive_reason", exports(APP.replace("+= 1", "+= fetch()")))

    def test_undeclared_fallback(self):
        self.assertIn("sx_reactive_reason", exports(APP.replace("count += 1", "other += 1")))

    def test_side_effect_fallback(self):
        self.assertIn("sx_reactive_reason", exports(APP.replace("count += 1", "count += 1\n    send()")))

    def test_key_collision(self):
        source = APP.replace('"Tanmay")', '"Tanmay", key="count")')
        self.assertIn("sx_reactive_reason", exports(source))
