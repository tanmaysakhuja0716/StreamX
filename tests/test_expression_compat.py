"""Regression tests against compiled JS, including non-error wrong results."""
import json
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest

from viewbolt_ui.compiler.browser_transcrypt import compile_browser_app
from viewbolt_ui.compiler.runtime_locations import SourceLocations


@unittest.skipUnless(shutil.which("node"), "requires Node")
class ExpressionTests(unittest.TestCase):
    def run_js(self, source, *, helper=None, debug=False):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp).resolve()
            site = root / "site"
            site.mkdir()
            (site / "package.json").write_text('{"type":"module"}')
            app = root / "app.py"
            app.write_text(source, encoding="utf-8")
            if helper:
                (root / "helper.py").write_text(helper, encoding="utf-8")
            entry = compile_browser_app(source, site, root, app,
                                        locations=SourceLocations(root, True) if debug else None)
            script = """
for (const key of ['requests', 'random', 'math', 'json']) {
    globalThis['__viewbolt_'+key] = {configureExceptions(){}, configurePythonTypes(){}};
}
globalThis.__viewbolt_adapter = {json: data => console.log(JSON.stringify(data))};
const app = await import(process.argv[2]);
await app.runApp();
"""
            proc = subprocess.run(["node", "--input-type=module", "-", entry],
                                  input=script, cwd=site, text=True, capture_output=True, timeout=20)
            self.assertEqual(proc.returncode, 0, proc.stderr)
            return json.loads(proc.stdout)

    def test_walrus_short_circuit_and_comprehension(self):
        result = self.run_js("""
import viewbolt as st
def parse(lines):
    rows = []
    for raw in lines:
        if not (text := raw.strip()) or text.startswith("#"):
            continue
        rows.append(text)
    return rows
calls = []
def twice(n):
    calls.append(n)
    return n * 2
last = 99
skipped = False and (last := twice(10))
empty = [(last := twice(i)) for i in []]
before = last
data = [{"n": (last := twice(i)), "large": last > 4} for i in [1,3]]
st.json([parse([" ", " #test", " a "]), before, data, last, calls])
""", debug=True)
        self.assertEqual(result, [["a"], 99, [{"n": 2, "large": False},
                                               {"n": 6, "large": True}], 6, [1, 3]])

    def test_nested_scopes_and_while(self):
        self.assertEqual(self.run_js("""
import viewbolt as st
from helper import count_down
x = 55
st.json([count_down(3), count_down(1), x])
""", helper="""
def count_down(x):
    out = []
    while (x := x - 1) > 0:
        out.append(x)
    return [out, x]
"""), [[[2, 1], 0], [[], 0], 55])

    def test_generator_tags_and_bitmask(self):
        self.assertEqual(self.run_js("""
import viewbolt as st
def tokens():
    yield 0, "prod"
    yield 1, "audit"
    yield 2, "prod"
tags = {t for _, t in tokens()}
groups = [tags, {"edge"}, {"core"}]
merged = set().union(*groups)
st.json([sorted(list(merged)), sorted(list(tags & {"prod"})), len(tags), 6 & 3])
"""), [["audit", "core", "edge", "prod"], ["prod"], 2, 2])

    def test_decimal_rounding_and_sum(self):
        self.assertEqual(self.run_js("""
import viewbolt as st
total = sum(n for n in [97.8, 63.75, 19.0, 12.8])
st.json([total, round(total / 4, 3), round(2.675, 2), round(-1.25, 1), round(1.75, 1)])
"""), [193.35, 48.337, 2.67, -1.2, 1.8])

    def test_shadowed_builtins_and_other_methods(self):
        self.assertEqual(self.run_js("""
import viewbolt as st
class Example:
    def union(self, x, y):
        return x - y
def sum(x):
    return 100
def round(a, b):
    return 123
st.json([sum([1]), round(1.2, 1), Example().union(8, 2)])
"""), [100, 123, 6])
