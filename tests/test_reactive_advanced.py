import json
import os
from pathlib import Path
import unittest
from unittest.mock import patch
from importlib.util import find_spec

from viewbolt_ui.compiler.reactive_entry import reactive_exports
from viewbolt_ui.compiler.reactive_advanced import plan, Decline

APP = (Path(__file__).resolve().parents[1] / "examples/advanced_dependencies/app.py").read_text()
BASE = APP.split('def calculate')[0]
END = '\nst.write(result)\nst.write(customer)\n'


def export(src, enabled='1'):
    with patch.dict(os.environ, VIEWBOLT_ADVANCED=enabled):
        scope = {}
        exec(reactive_exports(src), scope)
        return scope


class SafetyTests(unittest.TestCase):
    def test_switch(self):
        self.assertIn('sx_reactive_reason', export(APP, '0'))
        self.assertIn('Full rerun requested', export('# viewbolt: full\n' + APP)['sx_reactive_reason'])

    def test_standard_first(self):
        s = export(BASE + 'result = qty * rate' + END)
        self.assertNotIn('planner', json.loads(s['sx_reactive_graph']))

    def test_unavailable(self):
        with patch.dict('sys.modules', {'beniget': None}):
            self.assertIn('sx_reactive_reason', export(APP))

    def test_side_effects(self):
        for body in ('items=[]\nalias=items\nalias.append(qty)\nresult=len(items)',
                     'import random\nresult=random.randint(1,qty)',
                     'result=fetch(qty)', 'result=qty\nresult=rate',
                     'def f(n):\n    global rate\n    rate=n\n    return rate\nresult=f(qty)',
                     'def f(x):\n    x[0]=qty\n    return x[0]\nresult=f(rate)',
                     'class Box:\n    pass\nresult=Box()', 'print(qty)\nresult=qty*2'):
            with self.subTest(body=body), self.assertRaises(Decline):
                plan(BASE + body + END)


@unittest.skipUnless(find_spec('beniget') and find_spec('gast'), 'optional analyzer')
class AdvancedTests(unittest.TestCase):
    def test_example(self):
        s = export(APP)
        g = json.loads(s['sx_reactive_graph'])
        self.assertEqual(g['planner'], 'advanced')
        self.assertEqual(g['nodes'][3]['reads'], ['qty', 'rate'])
        self.assertEqual(g['nodes'][5]['parents'], [2])
        calc = s['sx_reactive_blocks'][3]
        for n in range(1, 51):
            self.assertEqual(calc(n, 3), sum(i*i for i in range(0, n, 2))*3)

    def test_regions(self):
        for body, expected, value in [
            ('values=[i*i for i in range(qty)]\nresult=sum(values)', ['qty'], 30),
            ('lookup={i:i*rate for i in range(qty)}\nresult=lookup[qty-1]', ['qty','rate'], 12),
            ('result=sum(i for i in range(qty))', ['qty'], 10),
            ('scale=lambda x:x*rate\nresult=scale(qty)', ['qty','rate'], 15),
            ('x,y=qty,rate\nresult=x*y', ['qty','rate'], 15),
            ('def f(n):\n    def g(x):\n        return x*n\n    return g(rate)\nresult=f(qty)', ['qty','rate'], 15),
            ('def f(n):\n    return n*rate\ndef g(n):\n    return f(n)+1\nresult=g(qty)', ['qty','rate'], 16),
            ('def f(n):\n    total=0\n    for i in range(n):\n        total=total+i*rate\n    return total\nresult=f(qty)', ['qty','rate'], 30),
        ]:
            with self.subTest(body=body):
                s = {}
                exec(plan(BASE + body + END), s)
                graph = json.loads(s['sx_reactive_graph'])
                self.assertEqual(graph['nodes'][3]['reads'], expected)
                self.assertEqual(s['sx_reactive_blocks'][3](*[5,3][:len(expected)]), value)


class DefaultPlannerTests(unittest.TestCase):
    def test_automatic(self):
        with patch.dict(os.environ):
            os.environ.pop('VIEWBOLT_ADVANCED', None)
            scope = {}
            exec(reactive_exports(APP), scope)
            self.assertEqual(json.loads(scope['sx_reactive_graph'])['planner'], 'advanced')

    def test_default_directive(self):
        with patch.dict(os.environ):
            os.environ.pop('VIEWBOLT_ADVANCED', None)
            self.assertIn('Full rerun requested', reactive_exports('# viewbolt: full\n' + APP))

    def test_unsafe_shapes(self):
        for body in (
            'def f(n):\n    a=[i for i in range(n)]\n    return a\nresult=f(qty)',
            'def f(n):\n    return range(n)\nresult=f(qty)',
            'f=lambda n: (i for i in range(n))\nresult=f(qty)',
            'a=[x for x in range(qty)]\nresult=a*2',
            'a={i:range(i) for i in range(qty)}\nresult=a[0]',
            'def f(n):\n    return n\nresult=f(range(qty))',
            'def f(n):\n    return f(n)\nresult=f(qty)',
            'def f(n):\n    a=0\n    for i in range(n):\n        a=range(i)\n    return a\nresult=f(qty)',
        ):
            with self.subTest(body=body), self.assertRaises(Decline):
                plan(BASE + body + END)

    def test_full_on_escaped_collection(self):
        src = BASE + 'values=[i for i in range(qty)]\nresult=values*2' + END
        self.assertIn('sx_reactive_reason', export(src))
