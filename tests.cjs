// Run: node tests.cjs (Node 18+, no dependencies)
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync(__dirname+'/index.html','utf8');
const scripts = [...html.matchAll(/<script(?: [^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
for (const s of scripts) new vm.Script(s);
new vm.Script(fs.readFileSync(__dirname+'/sw.js','utf8'));
const diagnose=vm.runInNewContext(scripts[0]+';diagnose');
const base={model:'afridev',water:'yes',hazard:'no',noise:'no',rest:30,restart:5,seconds:60,strokes:40,litres:16};
const cases=[
[{},[],[]],
[{restart:6},['leak'],[]],
[{litres:9.99},['flowLow'],[]],
[{litres:10},['flowMarginal'],[]],
[{litres:14.99},['flowMarginal'],[]],
[{litres:15},[],['referenceRange']],
[{litres:15.99},[],['referenceRange']],
[{hazard:'yes'},['hazard'],['hazardNotCleared','leakInvalid','flowInvalid']],
[{water:'no'},['noWater'],['waterNotConfirmed','leakInvalid','flowInvalid']],
[{noise:'yes'},['noise'],[]],
[{model:'other'},[],['unsupported']],
[{rest:29},[],['leakInvalid']],
[{seconds:59},[],['flowInvalid']],
[{strokes:39},[],['flowInvalid']],
[{noise:null},[],['noiseUnknown']],
[{litres:0},[],['flowInvalid']],
[{litres:NaN},[],['flowInvalid']],
[{restart:1.5},[],['leakInvalid']],
[{hazard:'unknown'},[],['hazardNotCleared','leakInvalid','flowInvalid']],
[{restart:9,litres:8,noise:'yes'},['noise','leak','flowLow'],[]]
];
for(const [patch,flags,checks] of cases){
 const r=diagnose({...base,...patch});
 assert.equal(JSON.stringify(r.flags),JSON.stringify(flags),JSON.stringify(patch));
 assert.equal(JSON.stringify(r.checks),JSON.stringify(checks),JSON.stringify(patch));
}
console.log(cases.length+'/'+cases.length+' diagnostic cases passed; scripts parse successfully');
