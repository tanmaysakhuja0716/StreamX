import json
from pathlib import Path
import subprocess
import unittest

from viewbolt_ui.compiler.reactive_entry import reactive_exports
from viewbolt_ui.compiler.reactive_numeric import numeric_export

APP = """# viewbolt: reactive
import viewbolt as st
def score(n):
    best = 0
    for i in range(57):
        candidate = (n * (i % 13) + 4) // 3
        if candidate > best:
            best = candidate
    return best

x = st.slider("Input", 1, 100, 5)
result = score(x)
st.write(result)
"""


class NumericTests(unittest.TestCase):
    def test_auto_and_explicit_full(self):
        body = APP.split('\n', 1)[1]
        self.assertIn('sx_numeric_v1', numeric_export(reactive_exports(body)))
        self.assertEqual(numeric_export(reactive_exports('# viewbolt: full\n' + body)), '')

    def test_unsupported_expressions(self):
        for expr in ['n / 3', 'n // 0', 'n % 0', 'n - 1', 'n ** 2', 'n // (i + 1)']:
            with self.subTest(expr=expr):
                src = APP.replace('(n * (i % 13) + 4) // 3', expr)
                self.assertEqual(numeric_export(reactive_exports(src)), '')

    def test_dynamic_bound(self):
        self.assertEqual(numeric_export(reactive_exports(
            APP.replace('range(57)', 'range(n)'))), '')

    def test_equivalence_and_fallback(self):
        code = numeric_export(reactive_exports(APP))
        self.assertIn('sx_numeric_v1', code)
        root = Path(__file__).resolve().parents[1]
        js = (root / 'viewbolt_ui/renderer/core/reactive_browser.js').read_text()
        guard = js[js.index('const numericMiss'):js.index('// Experimental single-page')]
        cases = [[n, max((n * (i % 13) + 4) // 3 for i in range(57))]
                 for n in range(0, 500, 3)]
        script = code + guard + """
import assert from 'node:assert/strict';
const stats = {hits:0, fallbacks:0};
const check = guardedNumeric(() => 'ordinary', Object.values(sx_numeric_v1)[0], stats);
const cases = """ + json.dumps(cases) + """;
for (const [n, expected] of cases) assert.equal(check(n), expected);
assert.equal(stats.hits,cases.length);
for (const n of [-1,-0,1.2,'2',true,Infinity,NaN,2147483647]) {
    assert.equal(check(n),'ordinary');
}
assert.equal(stats.fallbacks,8);
assert.equal(check(3),13);
assert.throws(guardedNumeric(()=>0,()=>{throw Error('bug')},stats),/bug/);
"""
        subprocess.run(['node','--input-type=module'], input=script,
                       text=True, check=True, timeout=15)
