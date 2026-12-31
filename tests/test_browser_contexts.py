"""Small compile-and-run checks. No browser or external server required."""
import ast
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest

from viewbolt_ui.compiler.browser_transcrypt import compile_browser_app, prepare_source


class BrowserContextTests(unittest.TestCase):
    def test_file_reads(self):
        for method in ["read_text", "read_bytes", "read_csv", "read_json"]:
            for prefix in ["", "await "]:
                code = prepare_source(f"import streamlit as ui\nx = {prefix}ui.files.{method}(f)")
                self.assertIn("async def runApp", code)
                self.assertEqual(sum(isinstance(n, ast.Await) for n in ast.walk(ast.parse(code))), 1)

    def test_sync_and_shadowed_names(self):
        for source in [
            "x = st.files.metadata(f)",
            "x = other.files.read_text(f)",
            "def wrap(st): return st.files.read_json(f)",
            "def open(x): return x\ny = open(42)",
        ]:
            code = prepare_source("import viewbolt as st\n" + source)
            self.assertNotIn("await ", code)
            self.assertNotIn("globalThis.__viewbolt_adapter.files", code)

    @unittest.skipUnless(shutil.which("node"), "requires Node")
    def check_js(self, source, checks, helper=None):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder).resolve()
            app = root / "app.py"
            app.write_text(source, encoding="utf8")
            if helper:
                (root / "helper.py").write_text(helper, encoding="utf8")
            renderer = root / "renderer"
            renderer.mkdir()
            core = Path(__file__).resolve().parents[1] / "viewbolt_ui/renderer/core"
            for name in ("files.js", "json.js", "python_errors.js"):
                shutil.copyfile(core / name, renderer / name)
            (renderer / "package.json").write_text('{"type":"module"}')
            entry = compile_browser_app(source, renderer, root, app)
            script = """
import assert from 'node:assert/strict';
import {fileBridge} from './files.js';
import {jsonBridge} from './json.js';
for (const key of ['requests','random','math']) {
    globalThis['__viewbolt_'+key]={configureExceptions(){},configurePythonTypes(){}};
}
globalThis.__viewbolt_json=jsonBridge;
const out=[];
const uploaded=new Blob(['A🙂\\r\\nB\\nC']);
globalThis.__viewbolt_adapter={files:fileBridge, write:(...x)=>out.push(x),
                              file_uploader:()=>uploaded};
const app=await import(process.argv[2]);
await app.runApp();
""" + checks
            result = subprocess.run(["node", "--input-type=module", "-", entry],
                                    cwd=renderer, input=script,
                                    capture_output=True, text=True, timeout=20)
            self.assertEqual(result.returncode, 0, result.stderr)

    def test_uploaded_file_and_cursor(self):
        self.check_js('''import viewbolt as st
from helper import load
f = st.file_uploader("File")
st.write(load(f))
st.write(len(st.files.read_bytes(f)))
with open(f, encoding="utf-8") as stream:
    st.write(stream.read(2), stream.tell())
    stream.seek(0)
    for line in stream:
        st.write(line)
        break
    st.write(stream.readlines())
st.write(stream.closed)
with open(f, "rb") as raw:
    st.write(raw.read(1))
try:
    with open("arbitrary.txt") as bad:
        st.write("unexpected")
except Exception:
    st.write("blocked")
''', r"""assert.deepEqual(out, [['A🙂\r\nB\nC'],[10],['A🙂',2],['A🙂\n'],[['B\n','C']],[true],[[65]],['blocked']]);
const fd = await fileBridge.open(uploaded);
fd.close();
assert.throws(()=>fd.read());
await assert.rejects(fileBridge.open(uploaded,"w"));
assert.deepEqual(await fileBridge.read_csv(new Blob(['a,"b,c"\r\n'])),[['a','b,c']]);
assert.equal((await fileBridge.read_json(new Blob(['{"count":42}']))).count,42);
""", "import streamlit as ui\ndef load(file): return ui.files.read_text(file)")

    def test_context_lifetime(self):
        self.check_js('''import viewbolt as st
class Guard:
    def __init__(self, label):
        self.label = label
    def __enter__(self):
        if self.label == "fail":
            raise ValueError("failed")
        return 42
    def __exit__(self, typ, value, trace):
        st.write(self.label, typ is None)
        return self.label == "suppress"
def run():
    with Guard("outer") as x, Guard("inner") as y:
        return x + y
st.write(run())
with Guard("suppress"):
    raise ValueError("expected")
try:
    with Guard("cleanup"), Guard("fail"):
        st.write("unreachable")
except ValueError:
    st.write("caught")
for i in range(2):
    with Guard("loop"):
        if i == 0:
            continue
        break
''', """assert.deepEqual(out, [['inner',true],['outer',true],[84],['suppress',false],
                               ['cleanup',false],['caught'],['loop',true],['loop',true]]);""")


if __name__ == "__main__":
    unittest.main()
