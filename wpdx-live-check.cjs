'use strict';
const fs=require('node:fs');
const html=fs.readFileSync(__dirname+'/atlas.html','utf8');
const core=html.match(/<script id="atlas-core">([\s\S]*?)<\/script>/)[1];
const {apiURL,analyze}=new Function(core+';return {apiURL,analyze}')();
(async()=>{
 const url=new URL(apiURL('Uganda'));url.searchParams.set('$limit','20');
 const res=await fetch(url,{signal:AbortSignal.timeout(25000),headers:{Accept:'application/json'}});
 if(!res.ok)throw Error('WPdx HTTP '+res.status+' '+(await res.text()).slice(0,300));
 const rows=await res.json();
 if(!Array.isArray(rows)||!rows.length)throw Error('WPdx returned no records');
 const required=['wpdx_id','clean_country_name','status_id','report_date'];
 for(const key of required)if(!rows.some(r=>r&&Object.hasOwn(r,key)))throw Error('Missing API column: '+key);
 const result=analyze(rows,'Uganda');
 if(!result.points.length)throw Error('No valid dated Ugandan observations');
 console.log(JSON.stringify({country:'Uganda',checked_at:new Date().toISOString(),sample_rows:rows.length,matched:result.matched,valid_distinct_points:result.points.length,missing_id:result.missingID,undated:result.undated,future:result.future},null,2));
})().catch(e=>{console.error(e.message);process.exitCode=1});
