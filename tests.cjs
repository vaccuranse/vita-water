// Run: node tests.cjs (Node 18+, no dependencies)
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync(__dirname+'/index.html','utf8');
const scripts = [...html.matchAll(/<script(?: [^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
for (const s of scripts) new vm.Script(s);
new vm.Script(fs.readFileSync(__dirname+'/sw.js','utf8'));
const {diagnose,cleanSite,cleanEvent,summarize,signalStats,normalizeBackup,checkedWorkspaceWrite}=vm.runInNewContext(scripts[0]+';({diagnose,cleanSite,cleanEvent,summarize,signalStats,normalizeBackup,checkedWorkspaceWrite})');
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

let extra=0;
function check(name,fn){fn();extra++}
const mk={...base,model:'india_mark_ii'};
check('India Mark II normal',()=>assert.equal(diagnose(mk).flags.length,0));
check('India Mark II marginal at 15',()=>assert.equal(diagnose({...mk,litres:15}).flags[0],'flowMarginal'));
check('India Mark II low',()=>assert.equal(diagnose({...mk,litres:9.9}).flags[0],'flowLow'));
check('India Mark II restart',()=>assert.equal(diagnose({...mk,restart:6}).flags[0],'leak'));
check('India Mark II unsafe',()=>assert.equal(diagnose({...mk,hazard:'yes'}).flowValid,false));
const site={code:'UG-001',country:'Uganda',lat:1,lon:32};
const r={id:'r1',created:'2026-12-11T00:00:00.000Z',synthetic:false,observations:{...mk,site:site.code},screening:diagnose(mk)};
const demo={...r,id:'demo',synthetic:true};
const e={id:'e1',code:site.code,state:'verified',note:'',evidence:'r1',created:'2026-12-11T01:00:00.000Z'};
check('site valid',()=>assert.equal(cleanSite(site).code,site.code));
check('reject decimal coordinates',()=>assert.throws(()=>cleanSite({...site,lat:1.5})));
check('reject half-coordinate',()=>assert.throws(()=>cleanSite({...site,lat:null})));
check('reject demo code',()=>assert.throws(()=>cleanSite({...site,code:'DEMO-1'})));
check('follow-up accepted',()=>assert.equal(cleanEvent(e,[r],[site]).evidence,'r1'));
check('training cannot verify follow-up',()=>assert.throws(()=>cleanEvent({...e,evidence:'demo'},[demo],[site])));
check('unknown site rejected',()=>assert.throws(()=>cleanEvent(e,[r],[])));
check('missing evidence rejected',()=>assert.throws(()=>cleanEvent({...e,evidence:''},[r],[site])));
check('wrong source evidence rejected',()=>assert.throws(()=>cleanEvent(e,[{...r,observations:{...r.observations,site:'UG-002'}}],[site])));
check('flagged result cannot verify',()=>assert.throws(()=>cleanEvent(e,[{...r,screening:diagnose({...mk,litres:8})}],[site])));
check('training excluded from metrics',()=>assert.equal(summarize([site],[r,demo],[e]).field,1));
check('follow-up metric',()=>assert.equal(summarize([site],[r],[e]).followup,1));
check('missing evidence not counted',()=>assert.equal(summarize([site],[],[e]).followup,0));
check('RMS',()=>assert.equal(signalStats('1\n-1\n1\n-1',4).rmsCentered,1));
check('DC offset',()=>assert.equal(signalStats('5\n5',2).rmsCentered,0));
check('invalid sample',()=>assert.throws(()=>signalStats('a\n1',2)));
check('invalid rate',()=>assert.throws(()=>signalStats('1\n2',0)));
check('backup recomputes screening',()=>assert.equal(normalizeBackup({schema:'vita-water-1.0',sites:[site],events:[],reports:[{...r,screening:{flags:['fake']}}]}).reports[0].screening.flags.length,0));
check('duplicate backup rejected',()=>assert.throws(()=>normalizeBackup({schema:'vita-water-1.0',sites:[site,site],events:[],reports:[]})));
check('backup refuses false verification',()=>assert.throws(()=>normalizeBackup({schema:'vita-water-1.0',sites:[site],events:[e],reports:[demo]})));

const emptyWorkspace={schema:'vita-water-1.0',sites:[],reports:[],events:[]};
let stored=null,writes=0;
const storage={getItem:()=>stored,setItem:(key,val)=>{stored=val;writes++}};
check('workspace first write',()=>{const out=checkedWorkspaceWrite(storage,'test',null,emptyWorkspace);assert.equal(out.encoded,stored);assert.equal(writes,1)});
check('stale tab refuses overwrite',()=>{const before=stored;assert.throws(()=>checkedWorkspaceWrite(storage,'test',null,emptyWorkspace));assert.equal(stored,before);assert.equal(writes,1)});
check('invalid data not persisted',()=>{const before=stored;assert.throws(()=>checkedWorkspaceWrite(storage,'test',before,{...emptyWorkspace,sites:[site,site]}));assert.equal(stored,before);assert.equal(writes,1)});
check('workspace write recalculates screening',()=>{const out=checkedWorkspaceWrite(storage,'test',stored,{...emptyWorkspace,sites:[site],reports:[{...r,screening:{flags:['fake']}}]});assert.equal(out.clean.reports[0].screening.flags.length,0);assert.equal(writes,2)});
check('quota failure surfaces',()=>{assert.throws(()=>checkedWorkspaceWrite({getItem:()=>null,setItem:()=>{throw Error('quota')}},'test',null,emptyWorkspace))});

console.log((cases.length+extra)+'/'+(cases.length+extra)+' regression cases passed; scripts parse successfully');
