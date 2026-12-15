const fs=require('node:fs');
const html=fs.readFileSync(__dirname+'/sensor.html','utf8');
const core=html.match(/<script id="sensor-core">([\s\S]*?)<\/script>/)[1];
const passed=(function(){
const a=new Function(core+";return {vector,captureSample,seriesStats,summarizeSamples,toCSV}")();let passed=0;function check(x){if(!x)throw Error('Failed '+(passed+1));passed++}
check(a.vector({x:null,y:0,z:0})===null);
check(a.vector({x:Infinity,y:0,z:0})===null);
check(a.vector({x:0,y:0,z:0}).x===0);
check(a.captureSample({},0)===null);
check(a.captureSample({acceleration:{x:1,y:2,z:3}},-1)===null);
const sample=a.captureSample({accelerationIncludingGravity:{x:0,y:0,z:9.8}},0);
check(sample.linear===null&&sample.including_gravity.z===9.8);
check(a.seriesStats([])===null);
check(a.seriesStats([5,5,5]).rms_centered===0);
check(a.seriesStats([-1,1]).rms_centered===1);
check(a.seriesStats([-2,2]).peak_centered===2);
const points=[0,20,40,120].map((t,i)=>({t_ms:t,linear:{x:i%2?1:-1,y:0,z:0},including_gravity:null}));
const r=a.summarizeSamples(points);
check(r.count===4);
check(r.span_ms===120);
check(r.mean_event_rate_hz===25);
check(r.median_interval_ms===20);
check(r.gaps_over_twice_median===1);
check(r.including_gravity.x===null);
check(a.summarizeSamples([]).mean_event_rate_hz===null);
check(a.toCSV([sample]).split('\n')[1]==='0,,,,0,0,9.8');
return passed;
})();
console.log(passed+'/'+passed+' sensor cases passed');

async function permissionLifecycle(){
  const assert=require('node:assert/strict');
  const scripts=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
  for(const event of ['visibilitychange','pagehide','none']){
    const els={},handlers={},listeners={};let resolve;
    const doc={hidden:false,getElementById:id=>els[id]??(els[id]={value:'10',setAttribute(){}}),addEventListener:(k,v)=>handlers[k]=v};
    const motion={requestPermission:()=>new Promise(r=>resolve=r)};
    const win={isSecureContext:true,DeviceMotionEvent:motion,addEventListener:(k,v)=>listeners[k]=v,removeEventListener:k=>delete listeners[k]};
    new Function('document','window','DeviceMotionEvent','navigator','performance','setTimeout','clearTimeout','confirm',scripts.join('\n'))(doc,win,motion,{}, {now:()=>0},()=>1,()=>{},()=>true);
    const pending=els.start.onclick();
    if(event==='visibilitychange'){doc.hidden=true;handlers.visibilitychange();doc.hidden=false;}
    if(event==='pagehide')listeners.pagehide();
    resolve('granted');await pending;
    assert.equal(Boolean(listeners.devicemotion),event==='none',event);
    assert.equal(els.start.disabled,event==='none',event);
  }
  console.log('3/3 sensor permission lifecycle cases passed');
}
permissionLifecycle().catch(e=>{console.error(e);process.exitCode=1});
