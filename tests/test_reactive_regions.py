import json
import unittest
from unittest.mock import patch

from viewbolt_ui.compiler.reactive_entry import reactive_exports
from viewbolt_ui.compiler.reactive_advanced import Decline, plan

BASE = """import viewbolt as st
qty = st.slider("Quantity", 1, 100, 5)
age = st.slider("Age", 1, 100, 4)
discount = st.slider("Discount", 0, 50, 2)
"""
TOTAL = "total = sum(i*i for i in range(qty))\n"
SCORE = "score = sum(i*2 for i in range(age))\n"


class RegionTests(unittest.TestCase):
    def blocks(self, body):
        scope = {}
        with patch.dict('os.environ', VIEWBOLT_ADVANCED='1'):
            exec(reactive_exports(BASE + body), scope)
        graph = json.loads(scope['sx_reactive_graph'])
        self.assertEqual(graph['planner'], 'advanced')
        return graph['nodes'], scope['sx_reactive_blocks']

    def test_independent(self):
        nodes, fn = self.blocks(TOTAL + SCORE + 'st.write(total)\nst.write(score)')
        self.assertEqual([n['parents'] for n in nodes[3:]], [[0], [1], [3], [4]])
        self.assertEqual((fn[3](5), fn[4](4)), (30, 12))

    def test_cached_parent(self):
        nodes, fn = self.blocks(TOTAL + 'final=total-discount\nst.write(total)\nst.write(final)')
        self.assertEqual(nodes[4]['reads'], ['discount', 'total'])
        self.assertEqual(nodes[4]['parents'], [2, 3])
        for n in range(1, 30):
            total = fn[3](n)
            self.assertEqual(fn[4](2, total), sum(i*i for i in range(n))-2)

    def test_interleaved(self):
        nodes, fn = self.blocks(TOTAL + 'st.write(total)\n' + SCORE + 'st.write(score)')
        self.assertEqual(nodes[5]['parents'], [1])
        self.assertEqual(fn[5](4), 12)

    def test_shared_helper(self):
        nodes, fn = self.blocks('def f(x):\n    return sum(i for i in range(x))\n'
                                'a=f(qty)\nb=f(age)\nst.write(a)\nst.write(b)')
        self.assertEqual(nodes[4]['parents'], [1])
        self.assertEqual((fn[3](5), fn[4](4)), (10, 6))

    def test_hidden_and_shared(self):
        nodes, fn = self.blocks('items=[i*i for i in range(qty)]\na=sum(items)\nb=len(items)\n'
                                'score=a+b+discount\nst.write(score)')
        self.assertTrue(nodes[3]['internal_list'])
        self.assertEqual(nodes[4]['parents'], [3])
        self.assertEqual(nodes[5]['parents'], [3])
        items = fn[3](5)
        self.assertEqual(fn[6](fn[4](items), fn[5](items), 2), 37)

    def test_branch_reads(self):
        nodes, fn = self.blocks(TOTAL + 'if age>5:\n    price=total-discount\n'
                                'else:\n    price=total\nst.write(price)')
        self.assertTrue(nodes[4]['track_reads'])
        for age, expected, used in [(4, 30, {1, 3}), (6, 28, {1, 2, 3})]:
            seen = set()
            def read(parent, value):
                seen.add(parent)
                return value
            self.assertEqual(fn[4](age, 2, 30, read), expected)
            self.assertEqual(seen, used)

    def test_declines_whole_plan(self):
        for body in ('items=[i for i in range(qty)]\nst.write(items)',
                     TOTAL + 'st.write(total)\nprint(age)\nst.write(age)',
                     'st.write(total)\n' + TOTAL + 'st.write(total)',
                     'items=[i for i in range(qty)]\na=sum(items)\nitems[0]=age\nb=len(items)\nst.write(a)\nst.write(b)'):
            with self.subTest(body=body), self.assertRaises(Decline):
                plan(BASE + body)
