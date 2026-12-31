import subprocess
import unittest
from pathlib import Path

from viewbolt_ui.compiler.reactive_entry import reactive_exports

ROOT = Path(__file__).resolve().parents[1]


class DiagnosticTests(unittest.TestCase):
    def test_import_source_line(self):
        scope = {}
        exec(reactive_exports((ROOT / "examples/fallback_diagnostics/app.py").read_text()), scope)
        self.assertEqual(scope["sx_reactive_reason"], "line 2: untracked import math")
        self.assertNotIn("sx_reactive_graph", scope)

    def test_http_original_line(self):
        scope = {}
        source = ('import viewbolt as st\nimport requests\n\n'
                  'r = requests.get("url")\nst.write(r.text)\n\nimport math\n')
        exec(reactive_exports(source), scope)
        self.assertEqual(scope["sx_reactive_reason"], "line 7: untracked import math")

    def test_fallback_categories(self):
        src = (ROOT / "viewbolt_ui/renderer/engine.js").read_text()
        code = src[src.index("function fullDiagnostic("):src.index("function publishFull(")]
        subprocess.run(["node", "--input-type=module"], input=code + """
import assert from 'node:assert/strict';
const diag = fullDiagnostic('line 2: untracked import math', 3);
assert.equal(diag.code, 'import');
assert.equal(diag.line, 2);
assert.equal(diag.generation, 3);
assert.equal(diag.mode, 'full');
assert.equal(fullDiagnostic('No tracked widgets', 1).code, 'static');
assert.equal(fullDiagnostic('Full rerun requested by directive', 1).code, 'explicit-full');
assert.equal(fullDiagnostic('automatic writes require ordinary execution', 1).code, 'http');
assert.equal(fullDiagnostic('line 9: problem', 1, 'mount').line, null);
assert.equal(fullDiagnostic('problem', 1, 'update').code, 'reactive-update');
""", text=True, timeout=10, check=True)
