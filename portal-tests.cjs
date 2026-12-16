'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const root=__dirname,read=p=>fs.readFileSync(path.join(root,p),'utf8');
const pages=['portal.html','index.html','atlas.html','field.html','sensor.html','repair.html','academy.html','fund.html','status.html'];
const sw=read('sw.js');new vm.Script(sw);
let scripts=0;
for(const page of pages){const html=read(page);for(const m of html.matchAll(/<script(?: [^>]*)?>([\s\S]*?)<\/script>/g)){new vm.Script(m[1],{filename:page});scripts++}assert(sw.includes("'"+page+"'"),'missing cache entry: '+page);for(const m of html.matchAll(/href="\.\/([^"#]+)"/g)){assert(fs.existsSync(path.join(root,m[1])),'missing local target: '+m[1])}}
const portal=read('portal.html');const core=portal.match(/<script id="portal-data">([\s\S]*?)<\/script>/)[1];const {labels,entries}=new Function(core+';return {labels,entries}')();
assert.equal(Object.keys(labels).length,4);assert.equal(entries.length,9);assert.equal(new Set(entries.map(x=>x[1])).size,9);
for(const [lang,t] of Object.entries(labels)){assert.equal(t.modules.length,9);assert.deepEqual(Object.keys(t).sort(),Object.keys(labels.en).sort());for(const k of Object.keys(t)){assert(t[k].length>0,lang+': '+k)}}
for(const [name,href] of entries){if(href.startsWith('./'))assert(fs.existsSync(path.join(root,href.slice(2))),name)}
const manifest=JSON.parse(read('manifest.webmanifest'));assert.equal(manifest.display,'standalone');assert.equal(manifest.start_url,'./portal.html');assert.equal(manifest.scope,'./');for(const icon of manifest.icons){assert(fs.existsSync(path.join(root,icon.src.slice(2))));assert(sw.includes("'"+icon.src.slice(2)+"'"))}
console.log('Portal checks passed: '+pages.length+' HTML pages, '+scripts+' inline scripts, 4 locale dictionaries, 9 modules, manifest, links and cache references. This is static validation, not browser execution.');

function repairSelection(html){
 const nodes=new Map();
 function element(){return {value:'',children:[],replaceChildren(){this.children=[];this.value=''},append(...children){for(const child of children){if(!this.children.length&&child.value)this.value=child.value;this.children.push(child)}}}}
 const get=id=>{if(!nodes.has(id))nodes.set(id,element());return nodes.get(id)};
 get('model').value='afridev';
 const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
 new vm.Script(script).runInNewContext({document:{getElementById:get,createElement:element}});
 const selected='Cylinder / seals';
 get('part').value=selected;get('q').value='noise';get('q').oninput();
 assert.equal(get('part').value,selected,'search must preserve selected component');
 get('model').value='unknown';get('model').onchange();
 assert.equal(get('export').disabled,true);assert.equal(get('part').value,'');
}
repairSelection(read('repair.html'));
