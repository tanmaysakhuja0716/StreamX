import json
from pathlib import Path
from unittest import TestCase
from unittest.mock import patch

from viewbolt_ui.compiler.reactive_entry import reactive_exports

APP = (Path(__file__).resolve().parents[1] / "examples/automatic_mode/app.py").read_text()
FULL = "# viewbolt: full\n"


class AutoTests(TestCase):
    def test_example(self):
        ns = {}
        exec(reactive_exports(APP), ns)
        graph = json.loads(ns["sx_reactive_graph"])
        self.assertEqual(set(graph["inputs"]), {"units", "price", "customer"})

    def test_explicit_full_bypasses_analysis(self):
        with patch("viewbolt_ui.compiler.reactive_entry._exports") as planner:
            code = reactive_exports(FULL + APP)
            planner.assert_not_called()
        self.assertIn("Full rerun requested", code)
        self.assertNotIn("sx_reactive_graph", code)
        self.assertNotIn("sx_reactive_blocks", code)

    def test_later_comment_does_not_disable(self):
        self.assertIn("sx_reactive_graph =", reactive_exports(APP + FULL))

    def test_no_partial_plan(self):
        for src in ("import humanize\n" + APP, APP + "print(units)\n",
                    'import viewbolt as st\nst.text("Static")',
                    'import viewbolt as st\nimport requests\nr=requests.post("url")\nst.write(r.text)'):
            with self.subTest(src=src):
                code = reactive_exports(src)
                self.assertIn("sx_reactive_reason", code)
                self.assertNotIn("Analyzer fallback:", code)
                self.assertNotIn("sx_reactive_graph", code)
                self.assertNotIn("sx_reactive_blocks", code)

    def test_syntax_errors_visible(self):
        for marker in ("", FULL, "# viewbolt: reactive\n"):
            with self.assertRaises(SyntaxError):
                reactive_exports(marker + "x = (")

    def test_planner_error_falls_back(self):
        with patch("viewbolt_ui.compiler.reactive_entry._exports", side_effect=ValueError()):
            self.assertIn("Analyzer fallback: ValueError", reactive_exports(APP))
