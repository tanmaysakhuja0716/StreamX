import unittest
from viewbolt_ui.compiler.reactive_entry import reactive_exports

PREFIX = '# viewbolt: reactive\nimport viewbolt as st\nx = st.slider("X", 1, 9)\n'


def compile_case(body):
    scope = {}
    exec(reactive_exports(PREFIX + body), scope)
    return scope


class MutationTests(unittest.TestCase):
    def test_versions(self):
        blocks = compile_case("a = [1]\nbefore = a[0]\na[0] = x\nafter = a[0]")["sx_reactive_blocks"]
        self.assertEqual(blocks[1](), 1)
        self.assertEqual(blocks[2](9), 9)

    def test_append(self):
        blocks = compile_case("a = []\na.append(x)\ny = a[0]")["sx_reactive_blocks"]
        self.assertEqual(blocks[1](4), 4)
        self.assertEqual(blocks[1](5), 5)

    def test_dictionary(self):
        blocks = compile_case("d = {}\nd['v'] = x\ny = d['v']")["sx_reactive_blocks"]
        self.assertEqual(blocks[1](3), 3)

    def test_unsafe_writes(self):
        for tail in ["a[x] = 2", "a[5] = 1", "a.append(fetch())", "other = a"]:
            self.assertIn("sx_reactive_reason", compile_case("a = [1]\n" + tail + "\ny = a[0]"))
