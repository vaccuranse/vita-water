'use strict';
const fs=require('node:fs');
const http=require('node:http');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const html=fs.readFileSync(__dirname+'/atlas.html','utf8');
const server=http.createServer((req,res)=>{
 if(req.url!=='/atlas.html'){res.writeHead(404);res.end();return}
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(html);
});
(async()=>{
 let browser;
 try{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  browser=await chromium.launch();
  const context=await browser.newContext({viewport:{width:390,height:844},acceptDownloads:true});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:'+server.address().port+'/atlas.html');
  await page.selectOption('#country','Uganda');
  await page.click('#live');
  await page.waitForFunction(()=>!document.getElementById('live').disabled,{},{timeout:35000});
  const message=await page.locator('#message').innerText();
  assert(message.startsWith('Loaded.'),message);
  const count=Number((await page.locator('#shown').innerText()).split(' ')[0]);
  assert(Number.isInteger(count)&&count>0&&count<=5000,'Invalid distinct ID count');
  assert(await page.locator('#rows tr').count()>0,'No regional rows');
  const [file]=await Promise.all([page.waitForEvent('download'),page.click('#export')]);
  const result=JSON.parse(fs.readFileSync(await file.path(),'utf8'));
  assert.equal(result.country,'Uganda');
  assert(result.origin.includes('WPdx+ API'));
  assert.equal(result.regionalSummary.reduce((n,r)=>n+r.total,0),count);
  assert(result.organizations.length>0);
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({country:result.country,distinct_observations:count,regions:result.regionalSummary.length,contributing_organizations:result.organizations.length,checked_at:new Date().toISOString(),browser:'Chromium mobile viewport',result:'real API fetch and summary export passed'},null,2));
 }finally{if(browser)await browser.close();if(server.listening)await new Promise(r=>server.close(r))}
})().catch(e=>{console.error(e);process.exitCode=1});
