import json
import shutil
import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from viewbolt_ui.compiler.reactive_entry import reactive_exports

ROOT = Path(__file__).resolve().parents[1]
APP = (ROOT / "examples/reactive_http/app.py").read_text()
BASE = "# viewbolt: reactive\nimport requests\nimport viewbolt as st\n"


def exported(source):
    scope = {}
    exec(reactive_exports(source), scope)
    return scope


class HttpTests(unittest.TestCase):
    def test_dependencies(self):
        graph = json.loads(exported(APP)["sx_reactive_graph"])
        requests = [n for n in graph["nodes"] if "http" in n]
        self.assertEqual([n["http"]["method"] for n in requests], ["get", "post", "put", "delete"])
        self.assertEqual(requests[0]["reads"], ["qty", "url"])
        self.assertEqual(requests[1]["reads"], ["customer", "qty", "url"])
        self.assertEqual(requests[1]["http"]["button"], "Create")

    def test_default(self):
        body = APP.split("\n", 1)[1]
        graph = json.loads(exported(body)["sx_reactive_graph"])
        specs = [node["http"] for node in graph["nodes"] if "http" in node]
        self.assertEqual([item["method"] for item in specs], ["get", "post", "put", "delete"])
        self.assertTrue(all(item["button"] for item in specs[1:]))
        self.assertNotIn("sx_reactive_graph", exported("# viewbolt: full\n" + body))

    def test_unsupported_writes(self):
        for verb in ["post", "put", "patch", "delete"]:
            code = BASE + f'r = requests.{verb}("url")\nst.write(r.text)'
            self.assertIn("sx_reactive_reason", exported(code))

    def test_unsupported_response(self):
        for tail in ["st.write(r.content)", "st.write(r.raw)", "x = r.text\nst.write(x)"]:
            self.assertIn("sx_reactive_reason", exported(BASE + 'r = requests.get("url")\n' + tail))

    def test_library(self):
        self.assertIn("sx_reactive_reason", exported((ROOT / "examples/reactive_fallback/app.py").read_text()))

    def test_analysis_error(self):
        with patch("viewbolt_ui.compiler.reactive_entry.build_blocks", side_effect=ValueError("test")):
            self.assertIn("Analyzer fallback", exported(APP)["sx_reactive_reason"])

    def test_invalid_syntax(self):
        with self.assertRaises(SyntaxError):
            reactive_exports(BASE + "if :")

    @unittest.skipUnless(shutil.which("node"), "Node required")
    def test_browser_slots_with_mock_transport(self):
        with tempfile.TemporaryDirectory() as tmp:
            core = ROOT / "viewbolt_ui/renderer/core"
            for name in ("reactive_async.js", "reactive_http.js"):
                shutil.copyfile(core / name, Path(tmp) / name)
            (Path(tmp) / "package.json").write_text('{"type":"module"}')
            js = """
import assert from 'node:assert/strict';
import {createHttpSlots} from './reactive_http.js';
const tick = () => new Promise(resolve => setTimeout(resolve, 0));
const calls = [], shown = [], controls = [];
globalThis.document = {createElement: () => ({addEventListener(k,f){this.click=f;}})};
const host = {appendChild(node){controls.push(node)}};
const api = {
  get(url, opts){return new Promise(resolve => calls.push({url,opts,resolve}))},
  post(url, opts){calls.push({url,opts}); return {status_code:201}}
};
const h = createHttpSlots(api, () => true, (_,args) => shown.push(args), e => {throw e});
const get = {method:'get',fields:[['params',['qty']]],parts:[['json',['total']]]};
h.bind(0,get,host,['a',3]);
h.bind(0,get,host,['a',5]);
assert.equal(calls[1].opts.params.qty,5);
calls[1].resolve({json:()=>({total:500})});
await tick();
calls[0].resolve({json:()=>({total:300})});
await tick();
assert.deepEqual(shown,[[500]]);
const post = {button:'Create',method:'post',fields:[['json',['qty']]],parts:[['status_code',[]]]};
h.bind(1,post,host,['a',2]);
h.bind(1,post,host,['a',9]);
assert.equal(calls.length,2);
await controls[1].click();
assert.equal(calls.length,3);
assert.equal(calls[2].opts.json.qty,9);
assert.deepEqual(shown,[[500],[201]]);
h.dispose();
"""
            result = subprocess.run(["node", "--input-type=module"], input=js, cwd=tmp,
                                    capture_output=True, text=True, timeout=15)
            self.assertEqual(result.returncode, 0, result.stderr)
