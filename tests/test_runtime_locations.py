"""Check real compiled frames and browser stack formats without a web server."""
import json
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest

from viewbolt_ui.compiler.browser_transcrypt import compile_browser_app
from viewbolt_ui.compiler.runtime_locations import SourceLocations


class RuntimeLocationsTests(unittest.TestCase):
    def test_markers_and_gaps(self):
        loc = SourceLocations(".")
        a, b = [f"/*{loc.prefix}:0:{edge}*/" for edge in "SE"]
        text, ranges = loc.index(f"before\n{a}\ninside\n{b}\nafter")
        self.assertEqual(text, "before\ninside\nafter")
        self.assertEqual(ranges, [[2, 2, 0]])
        self.assertEqual(loc.index(a + "\ninside")[1], [])

    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name).resolve()
        self.site = self.root / "site"
        self.site.mkdir()
        (self.site / "package.json").write_text('{"type":"module"}')
        core = Path(__file__).resolve().parents[1] / "viewbolt_ui/renderer/core"
        for name in ["diagnostics.js", "python_locations.js", "friendly_errors.js"]:
            shutil.copyfile(core / name, self.site / name)

    def build(self, source, debug=None):
        path = self.root / "app.py"
        path.write_text(source, encoding="utf8")
        locations = None if debug is None else SourceLocations(self.root, debug)
        return compile_browser_app(source, self.site, self.root, path, locations=locations)

    def node(self, code):
        if not shutil.which("node"):
            self.skipTest("requires Node")
        program = """
import assert from 'node:assert/strict';
import {registerPythonLocations, pythonFrames} from './python_locations.js';
import {reportError, getLastError} from './diagnostics.js';
import {classifyViewBoltError} from './friendly_errors.js';
for (const key of ['requests', 'random', 'math', 'json']) {
    globalThis['__viewbolt_'+key] = {configureExceptions(){}, configurePythonTypes(){}};
}
globalThis.__viewbolt_adapter = {write(){}, button:()=>true};
async function load(path) {
    const app = await import(path);
    registerPythonLocations(new URL(path, import.meta.url), app.__viewbolt_locations__);
    return app;
}
""" + code
        subprocess.run(["node", "--input-type=module", "-"], cwd=self.site,
                       input=program, text=True, check=True)

    def test_real_full_and_helper(self):
        (self.root / "helper.py").write_text(
            'def fail():\n    raise ValueError("Bad amount")\n')
        source = 'import viewbolt as st\nfrom helper import fail\n\nif st.button("Run"):\n    fail()\n'
        entry = self.build(source, True)
        self.node("const app = await load(" + json.dumps(entry) + ");" + """
Error.stackTraceLimit = 64;
await assert.rejects(async () => app.runApp(), e => {
    const saved = reportError(e);
    assert.equal(classifyViewBoltError(e, saved).code, "SX-204");
    assert.equal(saved.pythonFrames[0].file, "helper.py");
    assert.equal(saved.pythonFrames[0].line, 2);
    assert.match(saved.pythonFrames[0].source, /raise ValueError/);
    assert(saved.pythonFrames.some(f => f.file === "app.py" && f.line === 5));
    return true;
});
""")

    def test_reactive_and_production_isolation(self):
        source = 'import viewbolt as st\nx=st.slider("X",0,10,1)\n# gap\ny=10/x\nst.write(y)\n'
        path = self.build(source, False)
        self.assertNotIn("sxloc_", (self.site / path).read_text())
        prod = self.build(source)
        self.assertNotIn("__viewbolt_locations__", (self.site / prod).read_text())
        self.node("const app = await load(" + json.dumps(path) + ");" + """
assert.throws(() => app.sx_reactive_blocks[1](0), e => {
    const saved = reportError(e);
    assert.equal(classifyViewBoltError(e, saved).code, "SX-201");
    assert.deepEqual(saved.pythonFrames[0], {file:"app.py",line:4,kind:"block"});
    return true;
});
""")

    def test_browser_formats_and_unmapped_frames(self):
        self.node(r"""
const base = "http://localhost:8765/transcrypt_builds/build_a/viewbolt_entry.js";
registerPythonLocations(base, {
    version:1, modules:{"viewbolt_entry.js":[[20,22,0]]},
    records:[["app.py",7,"statement"]]
});
for (const stack of ["doWork@"+base+":20:42", "    at x ("+base+"?v=123:22:1)",
    "    at "+base+":21:1", "@"+base+":20"]) {
    const error = {name:"ReferenceError", message:"unavailable", stack};
    const saved = reportError(error);
    assert.equal(saved.pythonFrames[0].line, 7);
    assert.equal(getLastError().stack, stack);
    assert.equal(classifyViewBoltError(error, saved).code, "SX-212");
}
assert.equal(pythonFrames({sourceURL:base,line:20}, null)[0].line, 7);
for (const stack of ["x@"+base+":19:5", "x@"+base+":23:1", null,
    "x@"+base.replace("build_a", "build_b")+":20:1",
    "x@"+base.replace("localhost", "example.org")+":20:1"]) {
    assert.deepEqual(pythonFrames({}, stack), []);
}
const e = {name:"ViewBoltValidationError", message:"Did you mean 'title'?"};
assert.equal(classifyViewBoltError(e, reportError(e)), null);
registerPythonLocations(base, undefined);
assert.deepEqual(pythonFrames({}, "go@"+base+":20:1"), []);
""")
