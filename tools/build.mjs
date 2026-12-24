import {mkdir,readdir,readFile,writeFile,stat,cp,rm} from 'node:fs/promises';
import {join,resolve,relative,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {compareAscii,spatialRuntimePins} from './public-text-policy.mjs';
import {MAP_IDS,TIERS} from '../src/progression.mjs';
import {TIERED_DOCUMENTS} from '../src/tier-navigation.mjs';
const root=resolve(fileURLToPath(new URL('..',import.meta.url))), out=join(root,'dist');
const sha=data=>createHash('sha256').update(data).digest('hex');
async function walk(dir){const list=[];for(const d of await readdir(dir,{withFileTypes:true})){if(d.name.startsWith('.')||d.isSymbolicLink())throw Error('Unexpected hidden/symlink in release: '+d.name);const p=join(dir,d.name);if(d.isDirectory())list.push(...await walk(p));else if(d.isFile())list.push(p);else throw Error('Unsupported entry '+p);}return list;}
const sources=[join(root,'index.html'),join(root,'expeditions.html'),join(root,'trials.html'),join(root,'custom.html'),join(root,'conclave.html'),join(root,'siege.html'),join(root,'ascendant.html'),join(root,'fracture.html'),join(root,'chronicle.html'),join(root,'tutorial.html'),join(root,'manifest.webmanifest'),...await walk(join(root,'src')),...await walk(join(root,'assets')),...await walk(join(root,'vendor')),...await walk(join(root,'spatial-v1'))];
assert.deepEqual(sources.map(f=>relative(root,f).split(sep).join('/')).filter(n=>n.startsWith('spatial-v1/')).sort(),Object.keys(spatialRuntimePins).sort(),'Exact approved spatial runtime paths');
const manifest=[];
for(const f of sources){const name=relative(root,f).split(sep).join('/');if(!/^[a-zA-Z0-9_./-]+$/.test(name)||/\.(pem|key|env|ps1|bak|zip|map)$/i.test(name))throw Error('Unexpected release file '+name);
 const bytes=await readFile(f);if(name.startsWith('spatial-v1/'))assert.equal(sha(bytes),spatialRuntimePins[name],'Approved spatial source pin '+name);if(/^(src\/|(?:index|expeditions|trials|custom|conclave|siege|ascendant|fracture|chronicle|tutorial)\.html|manifest\.)/.test(name)&&/(-----BEGIN [A-Z ]*PRIVATE KEY-----|ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|sk-[A-Za-z0-9_-]{30,})/.test(bytes.toString()))throw Error('Secret pattern in '+name);
 manifest.push({name,size:bytes.length,sha256:sha(bytes)});
}
for(const must of ['src/app.mjs','assets/icon-192.png','assets/icon-512.png'])if(!manifest.some(f=>f.name===must))throw Error('Missing '+must);
manifest.sort((a,b)=>compareAscii(a.name,b.name));
const version=sha(JSON.stringify(manifest)).slice(0,16);
if(out!==join(root,'dist'))throw Error('Invalid output root');
await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
for(const f of manifest){const target=join(out,f.name);await mkdir(resolve(target,'..'),{recursive:true});await cp(join(root,f.name),target);}
const list=['./','./index.html',...manifest.filter(f=>f.name!=='index.html').map(f=>'./'+f.name)];
const hashes=Object.fromEntries([['./',manifest.find(f=>f.name==='index.html').sha256],...manifest.map(f=>['./'+f.name,f.sha256])]);
const sw=`const SCOPE_CACHE='siderveil-'+encodeURIComponent(self.registration.scope)+'|', LEGACY_CACHE='siderveil-'+encodeURIComponent(self.registration.scope)+'-', CACHE=SCOPE_CACHE+'${version}', URLS=${JSON.stringify(list)}, CACHE_HASHES=${JSON.stringify(hashes)};
const digest=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join('');
const staticURLs=new Set(URLS.map(path=>new URL(path,self.registration.scope).href));
function canonicalType(path,header){
 const ext=path==='./'?'html':path.split('.').pop(), mime=(header||'').split(';')[0].trim().toLowerCase();
 const types={html:['text/html'],js:['text/javascript','application/javascript','application/ecmascript','text/ecmascript'],mjs:['text/javascript','application/javascript','application/ecmascript','text/ecmascript'],css:['text/css'],png:['image/png'],webp:['image/webp'],svg:['image/svg+xml'],json:['application/json'],webmanifest:['application/manifest+json','application/json'],mp3:['audio/mpeg','audio/mp3'],md:['text/plain','text/markdown','application/octet-stream']};
 if(!types[ext]?.includes(mime))throw Error('Siderveil release MIME failure: '+path);
 return types[ext][0]+(['html','js','mjs','css','svg','json','webmanifest','md'].includes(ext)?'; charset=utf-8':'');
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const entries=await Promise.all(URLS.map(async path=>{
  const req=new Request(new URL(path,self.registration.scope),{cache:'reload',credentials:'same-origin',redirect:'error'});
  const response=await fetch(req);
  if(!response.ok||await digest(await response.clone().arrayBuffer())!==CACHE_HASHES[path])throw Error('Siderveil release integrity failure: '+path);
  const type=canonicalType(path,response.headers.get('Content-Type'));
  // Known exact static bytes: strip negotiation and unrelated response headers
  // so module destination/Accept differences cannot miss the offline object.
  return [req,new Response(await response.arrayBuffer(),{status:200,headers:{'Content-Type':type}})];
 }));
 const c=await caches.open(CACHE);await Promise.all(entries.map(([req,response])=>c.put(req,response)));
})()));
const belongs=(key,prefix)=>key.startsWith(prefix)&&/^[a-f0-9]{16}$/.test(key.slice(prefix.length));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE&&(belongs(k,SCOPE_CACHE)||belongs(k,LEGACY_CACHE))).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// Only recognized same-app document navigations may select the pinned canonical HTML.
// Keep the original navigation URL: the controller consumes its query locally.
const ROUTE_MAPS=${JSON.stringify(MAP_IDS)},ROUTE_TIERS=${JSON.stringify(TIERS)},TIERED_DOCUMENTS=${JSON.stringify(TIERED_DOCUMENTS)};
function appDocument(u,base,request){
 if(request.mode!=='navigate'||!u.search)return null;
 const doc=new URL(u.href);doc.search='';doc.hash='';
 if(!staticURLs.has(doc.href))return null;
 const q=u.searchParams,keys=[...q.keys()];if(new Set(keys).size!==keys.length)return null;
 const tier=q.get('tier');
 if(doc.href===new URL('index.html',base).href){
  const view=q.get('view');
  if((view==='doctrine'||view==='echo')&&keys.length===1)return doc.href;
  if(view==='campaign'&&keys.every(k=>['view','tier','map'].includes(k))&&(!q.has('tier')||ROUTE_TIERS.includes(tier))&&(!q.has('map')||ROUTE_MAPS.includes(q.get('map'))))return doc.href;
 }
 if(doc.href===new URL('fracture.html',base).href&&keys.length===1&&q.get('from')==='home')return doc.href;
 if(TIERED_DOCUMENTS.some(name=>doc.href===new URL(name,base).href)&&keys.length===1&&ROUTE_TIERS.includes(tier))return doc.href;
  if(doc.href===new URL('spatial-v1/index.html',base).href&&keys.every(k=>['scenario','skin','pace','maneuver','support'].includes(k))&&(!q.has('scenario')||['tutorial','fork','fair-crosswind','first-light','crosswind','shattered-crown','spatial-first-light','spatial-crosswind','spatial-shattered-crown','skill-sandbox','skill-practice','advanced-sandbox','skill-tree-sandbox','goal-support-preview','appearance-preview','emberlight','ember-loom','glass-reservoir','broken-sigil','three-arches','double-lens','triune-accord-a','triune-accord-b','triune-accord','spatial-triune-accord','tides-of-glass','pale-circuit','prismatic-crossing','quiet-eclipse','orbitfall','choirs-heart-a','choirs-heart-b','darkwater-mirror','three-seals','lattice-riven','veilstorm','lonely-star','crown-stars-a','crown-stars-b','crown-stars-c','spatial-darkwater-mirror','spatial-three-seals','spatial-lattice-riven','spatial-veilstorm','spatial-lonely-star','spatial-crown-stars-a','spatial-crown-stars-b','spatial-crown-stars-c','choirs-heart','crown-stars','spatial-choirs-heart','spatial-crown-stars','spatial-tides-of-glass','spatial-pale-circuit','spatial-prismatic-crossing','spatial-quiet-eclipse','spatial-orbitfall','spatial-choirs-heart-a','spatial-choirs-heart-b','spatial-ember-loom','spatial-glass-reservoir','spatial-broken-sigil','spatial-three-arches','spatial-double-lens','spatial-triune-accord-a','spatial-triune-accord-b','cinder-fork','ashen-anchor','crosswind-basin','null-inscription','crown-of-ashes','spatial-emberlight','spatial-cinder-fork','spatial-ashen-anchor','spatial-crosswind-basin','spatial-null-inscription','spatial-crown-of-ashes','afterimage-cinder-tribute-n','afterimage-cinder-tribute-nr','afterimage-cinder-tribute-wr','afterimage-cinder-tribute-br','afterimage-cinder-tribute-ar','afterimage-thread-return-n','afterimage-thread-return-nr','afterimage-thread-return-wr','afterimage-thread-return-br','afterimage-thread-return-ar','afterimage-fourfold-rift-n','afterimage-fourfold-rift-nr','afterimage-fourfold-rift-wr','afterimage-fourfold-rift-br','afterimage-fourfold-rift-ar','afterimage-twins-night-n','afterimage-twins-night-nr','afterimage-twins-night-wr','afterimage-twins-night-br','afterimage-twins-night-ar','afterimage-braided-refrain-n','afterimage-braided-refrain-nr','afterimage-braided-refrain-wr','afterimage-braided-refrain-br','afterimage-braided-refrain-ar','afterimage-crucible-intent-n','afterimage-crucible-intent-nr','afterimage-crucible-intent-wr','afterimage-crucible-intent-br','afterimage-crucible-intent-ar'].includes(q.get('scenario')))&&(!q.has('skin')||['default','glacial-pearl','prismatic-thread'].includes(q.get('skin')))&&(!q.has('pace')||['2','4'].includes(q.get('pace')))&&(!q.has('maneuver')||q.get('scenario')==='skill-practice'&&['relay-surge','accelerate','ward'].includes(q.get('maneuver')))&&(!q.has('support')||q.get('scenario')==='goal-support-preview'&&['weave','aegis'].includes(q.get('support'))))return doc.href;
  if((doc.href===base.href||doc.href===new URL('index.html',base).href)&&keys.length===1&&(q.get('spatial-preview')==='1'||q.get('spatial-primary')==='1'))return doc.href;
 return null;
}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),base=new URL(self.registration.scope);if(e.request.method!=='GET'||u.origin!==base.origin||!u.href.startsWith(base.href))return;
const key=staticURLs.has(u.href)?e.request:appDocument(u,base,e.request);if(!key)return;
e.respondWith(caches.open(CACHE).then(async c=>await c.match(key)||fetch(e.request)));});`;
await writeFile(join(out,'sw.js'),sw);await writeFile(join(out,'.nojekyll'),'');
await writeFile(join(root,'release-manifest.json'),JSON.stringify({version,files:manifest,sw:sha(sw),totalBytes:manifest.reduce((n,f)=>n+f.size,0)},null,2));
console.log('Release '+version+': '+manifest.length+' files, '+manifest.reduce((n,f)=>n+f.size,0)+' bytes');