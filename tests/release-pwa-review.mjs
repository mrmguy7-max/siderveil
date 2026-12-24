import {createRequire} from 'node:module';import {spawnSync} from 'node:child_process';import http from 'node:http';
import {cp,mkdtemp,readFile,writeFile,rm,mkdir} from 'node:fs/promises';import {tmpdir} from 'node:os';import {resolve,join,extname,sep} from 'node:path';import assert from 'node:assert/strict';
const root=resolve(process.env.SIDERVEIL_RELEASE_ROOT||'.'),engine=process.argv[2]||'chromium';
assert(['chromium','webkit'].includes(engine));
const require=createRequire(process.env.SIDERVEIL_PLAYWRIGHT_PACKAGE||join(root,'package.json')),pw=require('playwright');
const browser=await pw[engine].launch({headless:true,...(engine==='chromium'&&process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})});
const tmp=await mkdtemp(join(tmpdir(),'siderveil-pwa-review-')),evidence=resolve(process.env.SIDERVEIL_EVIDENCE||join(root,'evidence/release-'+engine));
await mkdir(evidence,{recursive:true});
const versions=[join(root,'dist')],manifests=[JSON.parse(await readFile(join(root,'release-manifest.json'),'utf8'))];
const types={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.json':'application/json','.webmanifest':'application/manifest+json','.mp3':'audio/mpeg','.md':'text/plain'};
let server,version=0,fault='',hits=0,firstRequests=0;
const results={engine,wrongMimeRejected:false,varyCanonicalBoot:false,nestedIsolation:false,firstFailureVisible:false,queryNotAlias:false,rollback:false};
const pause=ms=>new Promise(r=>setTimeout(r,ms));
async function poll(page,fn,arg,label){for(let i=0;i<500;i++){if(await page.evaluate(fn,arg))return;await pause(100)}throw Error('Timed out '+label)}
async function active(page,version){await poll(page,async v=>{const r=await navigator.serviceWorker.getRegistration(location.href);return !!navigator.serviceWorker.controller&&r?.active?.state==='activated'&&!r.waiting&&(await caches.keys()).some(k=>k.endsWith(v))},version,'worker '+version)}
const home=p=>p.getByRole('button',{name:'New campaign',exact:true}).waitFor({timeout:45000});
async function open(context,url){const p=await context.newPage();await p.goto(url);await home(p);return p}
async function waitSettled(page){await poll(page,async()=>{const r=await navigator.serviceWorker.getRegistration(location.href);return !r?.installing&&!r?.waiting},null,'rejected install')}
async function update(page){await page.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration(location.href);await r.update().catch(()=>{})})}
async function reopen(page,c,base,url,v){await page.close();page=await c.newPage();await page.goto(base+'/unscoped');await poll(page,async ({url,v})=>{const r=await navigator.serviceWorker.getRegistration(url);return r?.active?.state==='activated'&&!r.waiting&&!r.installing&&(await caches.keys()).some(k=>k.endsWith(v))},{url,v},'activation after close');await page.goto(url);await home(page);await active(page,v);return page}
try{
 const d=join(tmp,'update');await mkdir(d);
 for(const f of ['index.html','expeditions.html','trials.html','custom.html','conclave.html','siege.html','ascendant.html','fracture.html','chronicle.html','tutorial.html','manifest.webmanifest','src','assets','vendor','tools'])await cp(join(root,f),join(d,f),{recursive:true});
 const ip=join(d,'index.html');await writeFile(ip,(await readFile(ip,'utf8'))+'\n<!-- isolated update fixture -->\n');
 const b=spawnSync(process.execPath,['tools/build.mjs'],{cwd:d,encoding:'utf8'});assert.equal(b.status,0,b.stderr);
 versions.push(join(d,'dist'));manifests.push(JSON.parse(await readFile(join(d,'release-manifest.json'),'utf8')));
 server=http.createServer(async(req,res)=>{try{
  const u=new URL(req.url,'http://127.0.0.1'),nested=u.pathname.startsWith('/game/-beta/'),prefix=nested?'/game/-beta/':'/game/';
  if(u.pathname==='/unscoped')return res.writeHead(200,{'Content-Type':'text/html'}).end('<!doctype html><title>Unscoped</title>');
  if(!u.pathname.startsWith(prefix)||u.search)return res.writeHead(404).end();
  const rel=decodeURIComponent(u.pathname.slice(prefix.length))||'index.html',selected=nested?1:version,p=resolve(versions[selected],rel);
  if(!p.startsWith(versions[selected]+sep))return res.writeHead(403).end();
  const body=await readFile(p),headers={'Content-Type':types[extname(p)]||'application/octet-stream','Cache-Control':'no-store'};
  if(!nested&&rel==='src/ai.mjs'&&fault==='mime'&&selected===1){hits++;headers['Content-Type']='text/plain'}
  if(!nested&&rel==='src/app.mjs'&&fault==='vary'){hits++;headers.Vary='Accept'}
  if(!nested&&rel==='src/ai.mjs'&&fault==='first'&&++firstRequests>1){hits++;return res.writeHead(200,headers).end(Buffer.concat([body,Buffer.from('\n// altered installation only')]))}
  res.writeHead(200,headers).end(body);
 }catch{res.writeHead(404).end()}});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port,url=base+'/game/';
 {const c=await browser.newContext();let p=await open(c,url);await active(p,manifests[0].version);version=1;fault='mime';hits=0;await update(p);for(let i=0;i<100&&!hits;i++)await pause(100);assert(hits>0);await waitSettled(p);
  const keys=await p.evaluate(()=>caches.keys());assert(keys.some(k=>k.endsWith(manifests[0].version)));assert(!keys.some(k=>k.endsWith(manifests[1].version)));
  await c.setOffline(true);await p.reload();await home(p);results.wrongMimeRejected=true;await c.setOffline(false);
  fault='vary';hits=0;await update(p);await poll(p,async()=>{const r=await navigator.serviceWorker.getRegistration(location.href);return r?.waiting?.state==='installed'},null,'valid Vary waiting worker');assert(hits>0);
  p=await reopen(p,c,base,url,manifests[1].version);await c.setOffline(true);await p.reload();await home(p);assert(await p.evaluate(async()=>{const r=await fetch('./src/app.mjs');return r.ok&&!r.headers.has('Vary')&&r.headers.get('Content-Type').includes('javascript')}));results.varyCanonicalBoot=true;
  assert(await p.evaluate(async()=>{try{await fetch('./src/app.mjs?not-a-release-entry=1');return false}catch{return true}}));results.queryNotAlias=true;
  await c.setOffline(false);version=0;fault='';await update(p);await poll(p,async()=>{const r=await navigator.serviceWorker.getRegistration(location.href);return r?.waiting?.state==='installed'},null,'rollback waiting');p=await reopen(p,c,base,url,manifests[0].version);await c.setOffline(true);await p.reload();await home(p);results.rollback=true;await c.close();}
 {const c=await browser.newContext();const child=await open(c,base+'/game/-beta/');await active(child,manifests[1].version);const parent=await open(c,url);await active(parent,manifests[0].version);const keys=await child.evaluate(()=>caches.keys());assert(keys.some(k=>k.endsWith(manifests[1].version))&&keys.some(k=>k.endsWith(manifests[0].version)));await c.setOffline(true);await child.reload();await home(child);await parent.reload();await home(parent);results.nestedIsolation=true;await c.close();}
 {const c=await browser.newContext();fault='first';hits=0;firstRequests=0;const p=await open(c,url);await p.getByText('Offline unavailable. Online play still works. Retry offline setup.',{exact:true}).waitFor({timeout:45000});assert(hits>0);results.firstFailureVisible=true;await p.screenshot({path:join(evidence,'pwa-first-failed.png')});fault='';
  const retry=p.getByRole('button',{name:'Retry offline setup',exact:true});
  if(await retry.count()){await retry.click();results.actualRetryButton=true}
  else{assert.equal(process.env.SIDERVEIL_ISOLATED_PWA_HOOK,'1','Composed actual Retry offline setup must be present');await p.evaluate(async()=>{const {installOffline}=await import('./src/pwa.mjs');await installOffline()});results.actualRetryButton=false}
  await active(p,manifests[0].version);await c.setOffline(true);await p.reload();await home(p);results.firstRetryOffline=true;await c.close();}
 console.log(JSON.stringify(results,null,2));
}finally{await writeFile(join(evidence,'pwa-review-receipt.json'),JSON.stringify(results,null,2));await browser.close();if(server)await new Promise(r=>server.close(r));await rm(tmp,{recursive:true,force:true})}
