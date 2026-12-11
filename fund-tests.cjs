const fs=require('node:fs');
const html=fs.readFileSync(__dirname+'/fund.html','utf8');
const core=html.match(/<script>([\s\S]*?)<\/script>/)[1].split('const names=')[0];
const passed=(function(){
const budget=new Function(core+";return budget")();let passed=0;function check(x){if(!x)throw Error('Failed '+(passed+1));passed++}function rejects(fn){let ok=false;try{fn()}catch(e){ok=true}check(ok)}
check(budget([0,0,0,0,0,0],0).total===0);
check(budget([100,50,20,10,5,15],10).total===220);
check(budget([1.23,0,0,0,0,0],10).total===1.35);
check(budget([10,0,0,0,0,0],100).total===20);
rejects(()=>budget([1,2],0));rejects(()=>budget([-1,0,0,0,0,0],0));rejects(()=>budget([NaN,0,0,0,0,0],0));rejects(()=>budget([1,0,0,0,0,0],101));return passed;
})();
console.log(passed+'/'+passed+' budget cases passed');
