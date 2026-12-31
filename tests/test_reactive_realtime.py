import ast
import json
from pathlib import Path
import unittest

from viewbolt_ui.compiler.reactive_entry import reactive_exports


def plan(source):
    for stmt in ast.parse(reactive_exports(source)).body:
        if isinstance(stmt, ast.Assign) and stmt.targets[0].id == "sx_reactive_graph":
            return json.loads(stmt.value.value)
    return None


class RealtimePlanTests(unittest.TestCase):
    def test_chat_demo(self):
        path = Path(__file__).resolve().parents[1] / "examples/realtime/app.py"
        graph = plan(path.read_text(encoding="utf-8"))
        self.assertIsNotNone(graph)
        self.assertEqual(graph["planner"], "realtime")
        self.assertEqual(set(graph["live"]["channels"]), {"feed", "room"})
        send = [a for a in graph["live"]["actions"].values() if a["operation"] == "send"]
        self.assertEqual(send, [dict(channel="room", operation="send", input="message")])

    def test_one_subscription_two_independent_fields(self):
        graph = plan("""import viewbolt as ui
feed = ui.sse("/events")
ui.write(feed.status)
ui.text(feed.latest)
ui.write(feed.get_status())
""")
        live = [n for n in graph["nodes"] if n.get("event", {}).get("role") == "live"]
        self.assertEqual(len(live), 2)
        out = [n["parents"] for n in graph["nodes"] if n["kind"] == "output"]
        self.assertEqual(out[0], out[2])
        self.assertNotEqual(out[0], out[1])

    def test_fallback(self):
        for body in ('st.write(feed.receive())', 'feed.send("a")',
                     'if st.button("x"):\n    feed.send("hi")',
                     'other = st.sse("/events")', 'st.write(feed.get_messages())'):
            with self.subTest(body=body):
                self.assertIsNone(plan('import viewbolt as st\nfeed = st.sse("/events")\n' + body))
