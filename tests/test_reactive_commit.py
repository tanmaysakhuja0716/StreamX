"""Check the widget commit path with deterministic timers and no browser."""
from pathlib import Path
import subprocess
import unittest

from streamx_ui.compiler.reactive_entry import reactive_exports

CORE = Path(__file__).resolve().parents[1] / "streamx_ui" / "renderer" / "core"
APP = 'import streamx as st\nname = st.text_input("Name", "TJ")\nst.write(name)\n'
OPT = "# streamx: reactive\n"


class CommitTests(unittest.TestCase):
    def test_opt_in(self):
        self.assertEqual(reactive_exports(APP), "")
        self.assertIn("sx_reactive_graph =", reactive_exports(OPT + APP))

    def test_syntax_error_visible(self):
        with self.assertRaises(SyntaxError):
            reactive_exports(OPT + APP + "broken = (")

    def test_scheduler_policy(self):
        adapter = (CORE / "streamlit_adapter.js").read_text()
        browser = (CORE / "reactive_browser.js").read_text()
        marker = next(line for line in browser.splitlines()
                      if 'Object.defineProperty(refresh, "streamxReactiveCommit"' in line)
        start = adapter.index("const update = async () =>", adapter.index("const liveEnabled"))
        end = adapter.index("};", adapter.index("scheduleRerun(widgetRerun,", start)) + 2
        script = (CORE / "scheduler.js").read_text() + """
import assert from 'node:assert/strict';
const timers = new Map();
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
assert.deepEqual([...timers.values()].map(t => t.ms), [150, 0]);
assert.equal(getSchedulerStats().merged, 1);
cancelScheduledRerun(full);
const job = [...timers.values()][0];
timers.clear();
job.fn();
assert.equal(runs, 1);
assert.equal(getSchedulerStats().pending, 0);
await commit(refresh, true);
assert.equal([...timers.values()][0].ms, 150);
cancelScheduledRerun(refresh);
await commit(refresh, false, true);
await commit(refresh, false, false, {on_change:'ignore'});
assert.equal(timers.size, 0);
"""
        subprocess.run(["node", "--input-type=module"], input=script,
                       text=True, check=True, timeout=10)
