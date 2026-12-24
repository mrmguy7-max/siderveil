import assert from 'node:assert/strict';
import {readdir,readFile,lstat} from 'node:fs/promises';
import {resolve,join,relative,sep,basename} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
const sha=b=>createHash('sha256').update(b).digest('hex');
const same=(a,b,msg)=>assert.deepEqual([...a].sort(),[...b].sort(),msg);
import {inspectPublicText,compareAscii,trialRuntimePins,spatialRuntimePins} from './public-text-policy.mjs';
const provenanceManifests=new Set(['assets/art-manifest.json','assets/audio-manifest.json','assets/vault-manifest.json','assets/sector-manifest.json','assets/expedition-art-manifest.json','assets/expedition-seal-manifest.json']);
const vendorPins={
 'vendor/phaser.min.js':'6b0258dbe3caae278134e43b08d69820a9723ab1ae82c4ac365d9b839ad3131c',
 'vendor/PHASER-LICENSE.md':'c3a9ba7e38d4ef33dccf5fdd1046655c63df06714f84776118fe406f43db5cf2',
 'vendor/EVENTEMITTER3-LICENSE.md':'3aecc12b1cb28832b5f65ab64291de96568c3f236a74d646281b4491f7bcadbf'
};
const icons={
 'assets/icon-192.png':'5c8f7553534359dfa3204c64e57c81f32fecb7ff791669de91643f13e8fd647d',
 'assets/icon-512.png':'3f08fe6c53c39a30f9ed809fc48f47e7d3745132da68a667b54fab1c4c8869a7'
};
function fail(s){throw Error(s)}
function checkPath(name){
 if(!/^[A-Za-z0-9_./-]+$/.test(name)||name.split('/').some(p=>!p||p.startsWith('.')||p==='..')||/(?:^|[\/_-])(?:secret|credentials|private|backup|evidence|journal|holdout|ledger|test-results|node_modules)(?:[\/_\.-]|$)/i.test(name))fail('Disallowed publish path: '+name);
 const ok=['index.html','expeditions.html','trials.html','custom.html','conclave.html','siege.html','ascendant.html','fracture.html','chronicle.html','tutorial.html','manifest.webmanifest'].includes(name)||/^src\/[a-z0-9_-]+\.(?:mjs|css)$/.test(name)||/^assets\/(?:[a-z0-9_-]+\.(?:png|webp|svg|json)|audio\/[a-z0-9_-]+\.mp3)$/.test(name)||Object.hasOwn(vendorPins,name)||Object.hasOwn(trialRuntimePins,name)||Object.hasOwn(spatialRuntimePins,name);
 if(!ok||name.startsWith('assets/')&&name.endsWith('.json')&&!provenanceManifests.has(name))fail('Unexpected runtime extension/path: '+name)
}
async function walk(root,dir=root,{generated=false}={}){
 const result=[];
 for(const d of await readdir(dir,{withFileTypes:true})){const p=join(dir,d.name),n=relative(root,p).split(sep).join('/');
  if(d.isSymbolicLink()||(!d.isDirectory()&&!d.isFile()))fail('Unexpected symlink/special file '+n);
  if(d.name.startsWith('.')&&!(generated&&n==='.nojekyll'))fail('Unexpected hidden file '+n);
  if(d.isDirectory())result.push(...await walk(root,p,{generated}));else result.push(n);
 }return result
}
async function json(root,name){return JSON.parse(await readFile(join(root,name),'utf8'))}
export async function verifyRelease(root){
 root=resolve(root);const dist=join(root,'dist'),m=await json(root,'release-manifest.json');
 assert(Array.isArray(m.files)&&m.files.length,'Empty release');
 const expected=new Set(m.files.map(f=>f.name));assert.equal(expected.size,m.files.length,'Duplicate manifest entry');
 const sourceNames=['index.html','expeditions.html','trials.html','custom.html','conclave.html','siege.html','ascendant.html','fracture.html','chronicle.html','tutorial.html','manifest.webmanifest'];for(const d of ['src','assets','vendor','spatial-v1'])for(const n of await walk(join(root,d)))sourceNames.push(d+'/'+n);same(expected,sourceNames,'Source/manifest file set mismatch');
 const actual=await walk(dist,dist,{generated:true});same(actual,[...expected,'sw.js','.nojekyll'],'Dist/manifest file set mismatch');
 let bytes=0;const actualHashes={};
 for(const f of m.files){checkPath(f.name);assert(Number.isSafeInteger(f.size)&&f.size>0,'Invalid manifest size');assert(/^[a-f0-9]{64}$/.test(f.sha256),'Invalid manifest hash');
  const a=await readFile(join(root,f.name)),b=await readFile(join(dist,f.name));assert.equal(a.length,f.size,'Source size '+f.name);assert.equal(b.length,f.size,'Dist size '+f.name);assert.equal(sha(a),f.sha256,'Source SHA '+f.name);assert.equal(sha(b),f.sha256,'Dist SHA '+f.name);inspectPublicText(f.name,b);bytes+=b.length;actualHashes[f.name]=f.sha256
 }
 assert.equal(bytes,m.totalBytes,'Manifest total mismatch');assert.equal(sha(JSON.stringify(m.files)).slice(0,16),m.version,'Version derivation mismatch');assert.deepEqual(m.files.map(f=>f.name),m.files.map(f=>f.name).sort((a,b)=>compareAscii(a,b)),'Manifest order');
 const sw=await readFile(join(dist,'sw.js')),s=sw.toString('utf8');inspectPublicText('sw.js',sw);assert.equal(sha(sw),m.sw,'SW SHA mismatch');assert(!s.includes('skipWaiting('),'New worker must wait for current clients');
 assert(s.includes(m.version),'SW version mismatch');let urls;const match=/\bURLS\s*=\s*(\[[^\n;]+\])/.exec(s);assert(match,'SW static cache list absent');urls=JSON.parse(match[1]);assert.equal(new Set(urls).size,urls.length,'Duplicate cache URL');same(urls,['./',...m.files.map(f=>'./'+f.name)],'SW cache exact file list mismatch');assert(s.includes('self.registration.scope')&&s.includes('u.origin!==base.origin'),'Missing SW scope/origin guard');
 assert.equal((await lstat(join(dist,'.nojekyll'))).size,0);
 for(const [name,hash] of Object.entries({...vendorPins,...icons,...trialRuntimePins,...spatialRuntimePins}))assert.equal(actualHashes[name],hash,'Approved source pin '+name);
 const license=await readFile(join(dist,'vendor/PHASER-LICENSE.md'),'utf8');assert(/MIT License/.test(license)&&/Richard Davey/.test(license)&&/Permission is hereby granted/.test(license),'MIT notice/copyright incomplete');
 const art=await json(root,'assets/art-manifest.json'),audio=await json(root,'assets/audio-manifest.json'),covered=new Set(Object.keys(icons));
 assert(typeof art.provenance==='string'&&art.provenance.length>20,'Original art provenance absent');assert(typeof audio.originalAudio==='string'&&audio.originalAudio.length>20,'Original audio provenance absent');
 for(const file of art.files){const name='assets/'+basename(file.path);assert.equal(actualHashes[name],file.sha256,'Art pin '+name);assert.equal(m.files.find(x=>x.name===name)?.size,file.size,'Art size '+name);covered.add(name)}
 for(const file of audio.assets){const name='assets/audio/'+basename(file.runtime);assert.equal(actualHashes[name],file.sha256,'Audio pin '+name);assert.equal(m.files.find(x=>x.name===name)?.size,file.bytes,'Audio size '+name);covered.add(name)}
 for(const provenance of ['assets/vault-manifest.json','assets/sector-manifest.json','assets/expedition-art-manifest.json','assets/expedition-seal-manifest.json'])if(expected.has(provenance)){const vault=await json(root,provenance);assert(typeof vault.provenance==='string'&&vault.provenance.length>20);for(const file of vault.files){const name='assets/'+basename(file.path);assert.equal(actualHashes[name],file.sha256,'Vault pin '+name);assert.equal(m.files.find(x=>x.name===name)?.size,file.size);covered.add(name)}}
 same([...expected].filter(n=>n.startsWith('assets/')&&!n.endsWith('.json')),covered,'Missing/extra provenance pin');
 for(const n of ['index','expeditions','trials','custom','conclave','siege','ascendant','fracture','chronicle','tutorial']){const html=await readFile(join(root,n+'.html'),'utf8');assert(html.includes('<link rel="manifest" href="./manifest.webmanifest">')&&html.includes('<link rel="icon" type="image/png" href="./assets/icon-192.png">')&&html.includes('<link rel="apple-touch-icon" href="./assets/icon-192.png">'),'Missing consistent app branding in '+n);}
 const spatialHtml=await readFile(join(root,'spatial-v1/index.html'),'utf8');assert(spatialHtml.includes('<link rel="manifest" href="../manifest.webmanifest">')&&spatialHtml.includes('<link rel="icon" type="image/png" href="../assets/icon-192.png">'),'Spatial route must retain parent PWA identity');
 const install=await json(root,'manifest.webmanifest');assert(install.start_url==='./'&&install.scope==='./','PWA relative scope/start');assert.equal(install.id,'/siderveil/','Unique production app identity (do not use origin root)');assert(install.icons.some(x=>x.src==='./assets/icon-192.png')&&install.icons.some(x=>x.src==='./assets/icon-512.png'),'Required icon links missing');
 const scopeAwareNamespace=s.includes("encodeURIComponent(self.registration.scope)")&&s.includes('belongs(k,SCOPE_CACHE)')&&s.includes('staticURLs.has(u.href)');const integrityCheck=/\bCACHE_HASHES\s*=\s*(\{[^\n;]+\})/.exec(s);if(integrityCheck){const h=JSON.parse(integrityCheck[1]);assert.deepEqual(h,Object.fromEntries([['./',m.files.find(f=>f.name==='index.html').sha256],...m.files.map(f=>['./'+f.name,f.sha256])]),'SW per-response hash pins mismatch');assert(s.includes('crypto.subtle.digest')&&s.includes('response.clone().arrayBuffer()'),'SW integrity verification missing')}if(process.env.SIDERVEIL_REQUIRE_INTEGRITY==='1')assert(scopeAwareNamespace&&integrityCheck,'Scoped cache integrity worker required');
 return {version:m.version,files:m.files.length,cacheUrls:urls.length,provenanceAssets:covered.size,totalBytes:bytes,artifactBytes:bytes+sw.length,sw:m.sw,scopeAwareNamespace,integrityPinned:!!integrityCheck}
}
const here=fileURLToPath(import.meta.url);
if(process.argv[1]&&resolve(process.argv[1])===resolve(here)){try{console.log(JSON.stringify(await verifyRelease(process.argv[2]??'.'),null,2))}catch(e){console.error('Release gate failed: '+e.message);process.exitCode=1}}
