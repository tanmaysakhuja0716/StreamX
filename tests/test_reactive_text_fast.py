"""Exercise the actual renderer with a minimal text node and adapter."""
from pathlib import Path
import subprocess
import unittest


class TextFastTests(unittest.TestCase):
    def test_direct_and_fallback(self):
        root = Path(__file__).resolve().parents[1]
        src = (root / "viewbolt_ui/renderer/core/reactive_browser.js").read_text()
        render = src[src.index("    function renderOutputs("):src.index("    function syncSections(")]
        leaf = src[src.index("function plainTextLeaf("):]
        script = render + leaf + """
import assert from 'node:assert/strict';
const textStats = {direct:0, unchanged:0};
const text = {nodeType:3, data:'old'};
const node = {tagName:'P', dataset:{viewboltType:'text',viewboltRenderKey:'reactive/0/0'},
    childNodes:[text], firstChild:text};
const slot = {childNodes:[node], firstChild:node};
const slots = new Map([[0,slot]]);
const graph = {nodes:[{}]};
const record = {id:0, method:'text', args:['<b>literal</b>']};
let normal = 0;
const document = {createElement:()=>({children:[]})};
const state={}, refresh=()=>{}, sessionState={};
function createStreamlitAdapter(){return {text(){}, write(){}, title(){}}}
function reconcile(){normal++}
renderOutputs([record]);
renderOutputs([record]);
assert.equal(text.data,'<b>literal</b>');
assert.deepEqual(textStats,{direct:1,unchanged:1});
assert.equal(normal,0);
for (const change of [{method:'write'},{method:'title'},{args:[23]},
                       {args:['']},{args:['a','b']},{id:0,method:undefined,items:[]}]) {
    renderOutputs([{...record,...change}]);
}
assert.equal(normal,6);
node.dataset.viewboltType='title';
renderOutputs([record]);
node.dataset.viewboltType='text';
node.dataset.viewboltRenderKey='other';
renderOutputs([record]);
node.dataset.viewboltRenderKey='reactive/0/0';
text.nodeType=1;
renderOutputs([record]);
assert.equal(normal,9);
assert.equal(textStats.direct,1);
"""
        subprocess.run(["node", "--input-type=module"], input=script,
                       text=True, check=True, timeout=10)
