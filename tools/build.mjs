import {mkdir,readdir,readFile,writeFile,stat,cp,rm} from 'node:fs/promises';
import {join,resolve,relative,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {compareAscii} from './public-text-policy.mjs';
import {MAP_IDS,TIERS} from '../src/progression.mjs';
import {TIERED_DOCUMENTS} from '../src/tier-navigation.mjs';
const root=resolve(fileURLToPath(new URL('..',import.meta.url))), out=join(root,'dist');
const sha=data=>createHash('sha256').update(data).digest('hex');
async function walk(dir){const list=[];for(const d of await readdir(dir,{withFileTypes:true})){if(d.name.startsWith('.')||d.isSymbolicLink())throw Error('Unexpected hidden/symlink in release: '+d.name);const p=join(dir,d.name);if(d.isDirectory())list.push(...await walk(p));else if(d.isFile())list.push(p);else throw Error('Unsupported entry '+p);}return list;}
const sources=[join(root,'index.html'),join(root,'expeditions.html'),join(root,'trials.html'),join(root,'custom.html'),join(root,'conclave.html'),join(root,'siege.html'),join(root,'ascendant.html'),join(root,'fracture.html'),join(root,'chronicle.html'),join(root,'tutorial.html'),join(root,'manifest.webmanifest'),...await walk(join(root,'src')),...await walk(join(root,'assets')),...await walk(join(root,'vendor'))];
const manifest=[];
for(const f of sources){const name=relative(root,f).split(sep).join('/');if(!/^[a-zA-Z0-9_./-]+$/.test(name)||/\.(pem|key|env|ps1|bak|zip|map)$/i.test(name))throw Error('Unexpected release file '+name);
 const bytes=await readFile(f);if(/^(src\/|(?:index|expeditions|trials|custom|conclave|siege|ascendant|fracture|chronicle|tutorial)\.html|manifest\.)/.test(name)&&/(-----BEGIN [A-Z ]*PRIVATE KEY-----|ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|sk-[A-Za-z0-9_-]{30,})/.test(bytes.toString()))throw Error('Secret pattern in '+name);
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
 return null;
}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),base=new URL(self.registration.scope);if(e.request.method!=='GET'||u.origin!==base.origin||!u.href.startsWith(base.href))return;
const key=staticURLs.has(u.href)?e.request:appDocument(u,base,e.request);if(!key)return;
e.respondWith(caches.open(CACHE).then(async c=>await c.match(key)||fetch(e.request)));});`;
await writeFile(join(out,'sw.js'),sw);await writeFile(join(out,'.nojekyll'),'');
await writeFile(join(root,'release-manifest.json'),JSON.stringify({version,files:manifest,sw:sha(sw),totalBytes:manifest.reduce((n,f)=>n+f.size,0)},null,2));
console.log('Release '+version+': '+manifest.length+' files, '+manifest.reduce((n,f)=>n+f.size,0)+' bytes');