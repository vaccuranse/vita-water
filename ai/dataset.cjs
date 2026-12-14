'use strict';
function validTimestamp(v){
 if(typeof v!=='string')return false;
 const m=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.exec(v);
 if(!m||m[0]!==v)return false;
 const [y,mo,d,h,mi,s]=m.slice(1).map(Number);
 const leap=y%4===0&&(y%100!==0||y%400===0);
 return mo>=1&&mo<=12&&d>=1&&d<=[31,leap?29:28,31,30,31,30,31,31,30,31,30,31][mo-1]&&h<24&&mi<60&&s<60&&Number.isFinite(Date.parse(v));
}
function prepare(rows){
 if(!Array.isArray(rows)||rows.length>100000)throw Error('invalid manifest');
 const seen=new Set(),models=new Map(),valid=[],excluded=[];
 const id=v=>typeof v==='string'&&/^[A-Za-z0-9._-]{1,80}$/.test(v);
 const number=v=>typeof v==='number'&&Number.isFinite(v)&&v>=0;
 for(const r of rows){
  if(!r||!id(r.recording_id)||!id(r.site_code)||seen.has(r.recording_id))throw Error('invalid or duplicate recording ID / site');
  seen.add(r.recording_id);
  if(r.provenance!=='observed'||r.permission!==true||r.mechanic_reviewed!==true||r.label==='uncertain'){excluded.push({recording_id:r.recording_id,reason:'provenance_permission_review_or_uncertain'});continue;}
  if(!['afridev','india_mark_ii'].includes(r.pump_model)||!['no_fault_observed','fault_observed'].includes(r.label)||!validTimestamp(r.recorded_at)||!r.features||!['rms','peak','event_rate_hz'].every(k=>number(r.features[k]))||r.features.event_rate_hz<=0||r.features.peak<r.features.rms)throw Error('invalid measurement metadata');
  if(models.has(r.site_code)&&models.get(r.site_code)!==r.pump_model)throw Error('conflicting pump model at site');
  models.set(r.site_code,r.pump_model);
  valid.push({recording_id:r.recording_id,site_code:r.site_code,pump_model:r.pump_model,recorded_at:r.recorded_at,provenance:'observed',permission:true,mechanic_reviewed:true,label:r.label,features:{rms:r.features.rms,peak:r.features.peak,event_rate_hz:r.features.event_rate_hz}});
 }
 const sites=[...models.keys()].sort();
 if(sites.length<3)throw Error('need at least 3 sites');
 const n=sites.length,cut1=Math.max(1,Math.floor(n*.6)),cut2=Math.max(cut1+1,Math.floor(n*.8));
 const parts={train:[],validation:[],test:[]};const map=new Map(sites.map((s,i)=>[s,i<cut1?'train':i<cut2?'validation':'test']));
 for(const r of valid)parts[map.get(r.site_code)].push(r);
 for(const [k,p] of Object.entries(parts))if(new Set(p.map(x=>x.label)).size!==2)throw Error('both labels required in '+k+'; collect more independent sites');
 return {schema:'vita-ai-split-0.1',warning:'declared metadata only; not validated labels or model',site_count:n,excluded,parts};
}
function selftest(){
 let passed=0;const check=x=>{if(!x)throw Error('test '+(passed+1));passed++};
 const row=(s,i,label)=>({recording_id:s+'-'+i,site_code:s,pump_model:'afridev',recorded_at:'2026-01-01T00:00:00Z',provenance:'observed',permission:true,mechanic_reviewed:true,label,features:{rms:1,peak:2,event_rate_hz:50}});
 const rows=['A','B','C','D','E'].flatMap(s=>[row(s,1,'no_fault_observed'),row(s,2,'fault_observed')]);
 const out=prepare(rows);check(out.site_count===5);check(Object.values(out.parts).flat().length===10);check(Object.values(out.parts).every(p=>new Set(p.map(r=>r.label)).size===2));
 const sets=Object.values(out.parts).map(p=>new Set(p.map(r=>r.site_code)));check(![...sets[0]].some(s=>sets[1].has(s)||sets[2].has(s)));check(![...sets[1]].some(s=>sets[2].has(s)));
 check(prepare([...rows,{...row('X',1,'fault_observed'),provenance:'synthetic'}]).excluded.length===1);
 check(prepare([...rows,{...row('X',1,'uncertain')}]).excluded.length===1);
 check(prepare([...rows,{...row('X',1,'fault_observed'),permission:false}]).excluded.length===1);
 function rejects(f){let ok=false;try{f()}catch(e){ok=true}check(ok)}
 rejects(()=>prepare([rows[0],rows[0]]));rejects(()=>prepare(rows.slice(0,2)));rejects(()=>prepare(rows.filter(r=>r.label==='fault_observed')));rejects(()=>prepare([...rows,{...row('A',3,'fault_observed'),pump_model:'india_mark_ii'}]));rejects(()=>prepare([...rows,{...row('X',1,'fault_observed'),features:{rms:3,peak:1,event_rate_hz:50}}]));
 for(const recorded_at of ['2026-02-30T00:00:00Z','2025-02-29T00:00:00Z','01/02/2026','2026-01-01','2026-01-01T00:00:00','2026-01-01T24:00:00Z','2026-01-01T00:00:00Z\n'])rejects(()=>prepare([{...rows[0],recorded_at},...rows.slice(1)]));
 for(const recorded_at of ['2024-02-29T00:00:00Z','2026-01-01T12:34:56.123+05:30','2026-01-01T12:34:56-03:00'])check(prepare([{...rows[0],recorded_at},...rows.slice(1)]).parts.train[0].recorded_at===recorded_at);
 return passed;
}
if(typeof require!=='undefined'&&require.main===module){
 const fs=require('node:fs');const args=process.argv.slice(2);
 if(args[0]==='--test'){const n=selftest();console.log(n+'/'+n+' dataset tests passed');}
 else {if(args.length!==2)throw Error('Usage: node ai/dataset.cjs manifest.json split.json');if(fs.statSync(args[0]).size>50000000)throw Error('manifest too large');const out=prepare(JSON.parse(fs.readFileSync(args[0],'utf8')));fs.writeFileSync(args[1],JSON.stringify(out,null,2),{flag:'wx'});console.log('Split written; no model trained.');}
}
