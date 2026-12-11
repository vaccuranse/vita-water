// Run with Node.js 18+: node atlas-tests.cjs
const fs=require('node:fs');
const html=fs.readFileSync(__dirname+'/atlas.html','utf8');
const core=html.match(/<script id="atlas-core">([\s\S]*?)<\/script>/)[1];
const passed=(function(){
const a=new Function(core+";return {parseCSV,normalize,analyze,group,apiURL,encodeSnapshot,decodeSnapshot}")();let passed=0;function check(x){if(!x)throw Error('Case '+(passed+1)+' failed');passed++}
const now=Date.parse('2026-12-11');
const header='#wpdx_id,#clean_country_name,#clean_adm1,#status_id,#report_date,#source';
const input=header+'\nA,Uganda,"North, East",Yes,2024-01-01,"Org ""A"""\nA,Uganda,North,No,2025-01-01,Org\nB,Kenya,North,Yes,2025-01-01,Org\nC,Uganda,West,No,2025-02-30,Org\nD,Uganda,West,Yes,2026-12-01,Org\nD,Uganda,West,No,2026-12-01,Org\n,Uganda,West,No,2025-01-01,Org\nF,Uganda,West,No,2027-01-01,Org';
const rows=a.parseCSV(input);check(rows.length===8);check(rows[0].clean_adm1==='North, East');check(rows[0].source==='Org "A"');
const r=a.analyze(rows,'Uganda',now);check(r.matched===7);check(r.points.length===2);check(r.points[0].status==='no');check(r.points[1].status==='unknown');check(r.missingID===1);check(r.undated===1);check(r.future===1);
const groups=a.group(r.points,now);check(groups.length===2);check(groups[0].no===1);check(groups[0].stale===1);check(groups[1].unknown===1);
check(a.analyze(rows,'Kenya',now).points.length===1);
try{a.parseCSV(header+'\nA,Uganda');throw Error('must reject')}catch(e){check(e.message==='Unequal row lengths')}
try{a.parseCSV(header+'\n"A');throw Error('must reject')}catch(e){check(e.message==='Unclosed quote')}
check(a.normalize({status_id:'partial'}).status==='unknown');
const snap={schema:'vita-atlas-public-v1',country:'Uganda',loaded:'2026-12-11T00:00:00Z',data:r};
const encoded=a.encodeSnapshot(snap,now);
check(a.decodeSnapshot(encoded,now).data.points.length===2);
check(a.decodeSnapshot(encoded,now).data.points[1].status==='unknown');
function rejects(fn){let failed=false;try{fn()}catch(e){failed=true}check(failed)}
rejects(()=>a.decodeSnapshot('{broken',now));
rejects(()=>a.encodeSnapshot({...snap,country:'Kenya'},now));
rejects(()=>a.encodeSnapshot({...snap,loaded:'2027-01-01'},now));
rejects(()=>a.encodeSnapshot({...snap,data:{...r,points:[r.points[0],r.points[0]]}},now));
rejects(()=>a.encodeSnapshot({...snap,data:{...r,matched:0}},now));
rejects(()=>a.encodeSnapshot({...snap,data:{...r,points:[{...r.points[0],date:'2025-02-30'}]}},now));
rejects(()=>a.encodeSnapshot({...snap,data:{...r,points:[{...r.points[0],status:'safe'}]}},now));
check(!a.encodeSnapshot({...snap,data:{...r,points:r.points.map(p=>({...p,latitude:42,private_note:'not retained'}))}},now).includes('private_note'));
return passed;
})();
console.log(passed+'/'+passed+' Atlas cases passed');
