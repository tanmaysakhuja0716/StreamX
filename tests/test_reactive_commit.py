"""Check the widget commit path with deterministic timers and no browser."""
from pathlib import Path
import subprocess
import unittest

from viewbolt_ui.compiler.reactive_entry import reactive_exports

CORE = Path(__file__).resolve().parents[1] / "viewbolt_ui" / "renderer" / "core"
APP = 'import viewbolt as st\nname = st.text_input("Name", "TJ")\nst.write(name)\n'
OPT = "# viewbolt: reactive\n"


class CommitTests(unittest.TestCase):
    def test_auto_and_legacy_marker(self):
        self.assertIn("sx_reactive_graph =", reactive_exports(APP))
        self.assertIn("sx_reactive_graph =", reactive_exports(OPT + APP))

    def test_syntax_error_visible(self):
        with self.assertRaises(SyntaxError):
            reactive_exports(OPT + APP + "broken = (")

    def test_scheduler_policy(self):
        adapter = (CORE / "streamlit_adapter.js").read_text()
        browser = (CORE / "reactive_browser.js").read_text()
        marker = next(line for line in browser.splitlines()
                      if 'Object.defineProperty(refresh, "viewboltReactiveCommit"' in line)
        start = adapter.index("const update = async () =>", adapter.index("const liveEnabled"))
        end = adapter.index("};", adapter.index("scheduleRerun(widgetRerun,", start)) + 2
        script = (CORE / "scheduler.js").read_text() + """
import assert from 'node:assert/strict';
const timers = new Map();
const micro = [];
globalThis.queueMicrotask = fn => micro.push(fn);
function flush() { while (micro.length) micro.shift()(); }
let serial = 0, runs = 0;
globalThis.setTimeout = (fn, ms) => { timers.set(++serial, {fn, ms}); return serial; };
globalThis.clearTimeout = id => timers.delete(id);
function refresh() { runs++; }
function full() { runs++; }
""" + marker + """
async function commit(widgetRerun, liveEnabled=false, form=false, k={}) {
    const node = {isConnected:true};
    let liveTimer = null;
    const syncSession = () => {};
    const executeCallback = async () => {};
""" + adapter[start:end] + """
    await update();
}
await commit(full);
await commit(refresh);
await commit(refresh);
assert.deepEqual([...timers.values()].map(t => t.ms), [150]);
assert.equal(getSchedulerStats().merged, 1);
cancelScheduledRerun(full);
assert.ok(micro.length > 0);
flush();
assert.equal(runs, 1);
assert.equal(getSchedulerStats().pending, 0);
await commit(refresh);
cancelScheduledRerun(refresh);
flush();
assert.equal(runs, 1);
await commit(refresh);
await commit(refresh, true);
flush();
assert.equal(runs, 1);
assert.equal([...timers.values()][0].ms, 150);
cancelScheduledRerun(refresh);
await commit(refresh, false, true);
await commit(refresh, false, false, {on_change:'ignore'});
assert.equal(timers.size, 0);
assert.equal(micro.length, 0);
scheduleRerun(full, 0);
assert.equal(timers.size, 1);
cancelScheduledRerun(full);
globalThis.queueMicrotask = undefined;
await commit(refresh);
assert.equal([...timers.values()][0].ms, 0);
cancelScheduledRerun(refresh);
"""
        subprocess.run(["node", "--input-type=module"], input=script,
                       text=True, check=True, timeout=10)
