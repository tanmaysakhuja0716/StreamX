from pathlib import Path
import shutil
import subprocess
import unittest


@unittest.skipUnless(shutil.which("node"), "Node.js required")
class AsyncTests(unittest.TestCase):
    def js(self, body):
        module = Path(__file__).resolve().parents[1] / "viewbolt_ui/renderer/core/reactive_async.js"
        source = module.read_text() + """
import assert from 'node:assert/strict';
const s = createAsyncScheduler();
const out = [];
const commit = value => out.push(value);
let finish, signal;
const slow = s.run('a', sig => {
    signal = sig;
    return new Promise(resolve => { finish = resolve; });
}, commit);
""" + body
        proc = subprocess.run(["node", "--input-type=module"], input=source,
                              capture_output=True, text=True, timeout=10)
        self.assertEqual(proc.returncode, 0, proc.stderr)

    def test_stale_response(self):
        self.js("""
await s.run('a', () => 'new', commit);
assert.ok(signal.aborted);
finish('old');
assert.equal(await slow, false);
assert.deepEqual(out, ['new']);
""")

    def test_independent_requests(self):
        self.js("""
await s.run('b', () => 2, commit);
finish(1);
await slow;
assert.deepEqual(out, [2,1]);
assert.equal(s.pending(), 0);
""")

    def test_dispose(self):
        self.js("""
s.dispose();
finish(1);
await slow;
assert.ok(signal.aborted);
assert.deepEqual(out, []);
await assert.rejects(s.run('b', () => 1, commit), /disposed/);
""")

    def test_failure_recovery(self):
        self.js("""
await assert.rejects(s.run('b', async () => {throw Error('offline')}, commit), /offline/);
await s.run('b', () => 42, commit);
s.cancel('a');
finish(1);
await slow;
assert.deepEqual(out, [42]);
""")
