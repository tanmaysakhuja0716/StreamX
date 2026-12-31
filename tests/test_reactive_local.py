import json
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch

from viewbolt_ui.compiler.reactive_entry import reactive_exports


class LocalPlannerTests(unittest.TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name).resolve()
        for p in (Path(__file__).resolve().parents[1] / 'examples/advanced_local').glob('*.py'):
            (self.root / p.name).write_bytes(p.read_bytes())

    def export(self, prefix=''):
        entry = self.root / 'app.py'
        context = (self.root, entry, list(self.root.glob('*.py')))
        scope = {}
        with patch.dict('os.environ', VIEWBOLT_ADVANCED='1'):
            exec(reactive_exports(prefix + entry.read_text(), local_files=context), scope)
        return scope

    def test_chain_and_change(self):
        s = self.export()
        g = json.loads(s['sx_reactive_graph'])
        self.assertEqual(g['planner'], 'advanced')
        self.assertEqual(g['nodes'][4]['reads'], ['qty', 'rate'])
        self.assertEqual(g['nodes'][5]['reads'], ['delivery', 'subtotal'])
        self.assertEqual(s['sx_reactive_blocks'][4](5, 3), 90)
        (self.root / 'sx_costs.py').write_text('def batch_cost(n): return n + 1')
        self.assertEqual(self.export()['sx_reactive_blocks'][4](5, 3), 18)

    def test_direct(self):
        (self.root / 'sx_pricing.py').write_text('def quote(n, r): return n * r')
        self.assertEqual(self.export()['sx_reactive_blocks'][4](5, 3), 15)
        self.assertIn('sx_reactive_reason', self.export('# viewbolt: full\\n'))

    def test_decline(self):
        for src in ('print(1)\\ndef batch_cost(n): return n',
                    'def batch_cost(n): return n + delivery',
                    'from sx_pricing import quote\\ndef batch_cost(n): return quote(n,1)',
                    'def batch_cost(n): return fetch(n)'):
            with self.subTest(src=src):
                (self.root / 'sx_costs.py').write_text(src)
                self.assertIn('sx_reactive_reason', self.export())
