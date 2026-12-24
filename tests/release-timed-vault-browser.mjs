import {gotoLegacyArchive} from './release-legacy-entry.mjs';
import {createRequire} from 'node:module';import {resolve,join} from 'node:path';import {pathToFileURL} from 'node:url';import {spawn} from 'node:child_process';import assert from 'node:assert/strict';import {mkdir} from 'node:fs/promises';
const root=resolve(process.env.SIDERVEIL_RELEASE_ROOT||'.');const {authoredMaps,nodeLabel}=await import(pathToFileURL(join(root,'src/progression.mjs')));
const engine=process.argv[2]||'chromium';assert(['chromium','webkit'].includes(engine));const pw=createRequire(process.env.SIDERVEIL_PLAYWRIGHT_PACKAGE||join(root,'package.json'))('playwright');
const server=spawn(process.execPath,['tools/serve.mjs','dist','7325'],{cwd:root,stdio:'ignore',windowsHide:true});const url='http://127.0.0.1:7325/';let browser;
// Keep actual trusted input and production game ticks, but suspend wall-clock drift during UI input.
function controlled(){const raf=window.requestAnimationFrame.bind(window);let next=null,now=0;window.requestAnimationFrame=function(f){if(f.name==='loop'&&new Error().stack.includes('/src/controller.mjs')){next=f;return -1;}return raf(f);};window.frame=()=>{if(next){const f=next;next=null;f(now);}};window.advance=n=>{window.frame();while(n>0){const d=Math.min(n,5);now+=d*50;n-=d;window.frame();}};}
try{
 for(let k=0;k<50;k++){try{if((await fetch(url)).ok)break}catch{}await new Promise(r=>setTimeout(r,100));}
 browser=await pw[engine].launch({headless:true,...(engine==='chromium'&&process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),...(engine==='chromium'?{args:['--disable-dev-shm-usage']}:{} )});
 for(const vp of [{width:1366,height:768,touch:false,dpr:1},{width:390,height:844,touch:true,dpr:2}]){
  const c=await browser.newContext({viewport:{width:vp.width,height:vp.height},deviceScaleFactor:vp.dpr,hasTouch:vp.touch,isMobile:vp.touch});await c.addInitScript(controlled);const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
  const m=authoredMaps.veilstorm,frame=()=>p.evaluate(()=>window.frame()),advance=n=>p.evaluate(n=>window.advance(n),n),snapshot=()=>p.evaluate(()=>JSON.parse(JSON.parse(localStorage.getItem('siderveil.v1.practice')).active.battle)),btn=name=>p.getByRole('button',{name,exact:true}),click=async name=>{await (vp.touch?btn(name).tap():btn(name).click());await frame();},n=id=>p.locator('.sv-node[data-node-id="'+id+'"]'),tap=async id=>{await (vp.touch?n(id).tap():n(id).click());await frame();};
  const order=async(a,b)=>{if(await btn('Clear').isVisible())await click('Clear');await tap(a);await click('100%');await tap(b);await click('Send');};
  const owned=id=>p.waitForFunction(id=>document.querySelector('.sv-node[data-node-id="'+id+'"]')?.getAttribute('aria-label')?.includes('Teal'),id,{timeout:10000});
  await gotoLegacyArchive(p,url);await click('Skirmish');await click('The Sable Zenith');await click(m.title);await click('Doctrine Studio');
  await click('Deep Anchor');assert(await btn('Equip Deep Anchor').isEnabled());await click('Plain');await click('Back to setup');await click('Begin practice');await btn('Pause').waitFor();await frame();await n('home-l').waitFor();
  assert.equal(await p.locator('.sv-timed-route').count(),0);assert.match(await n('reserve-l').getAttribute('aria-label'),/Vault/);
  for(const [a,b] of [['home-l','storm-l'],['storm-l','north-l']]){await order(a,b);const state=await snapshot(),packet=state.packets.find(x=>x.source===a&&x.target===b&&x.owner===m.player);assert(packet,'actual paid opening packet '+a+'→'+b);await advance(packet.arrivalTick-state.tick);await owned(b);}
  if(await btn('Clear').isVisible())await click('Clear');await tap('north-l');await click('100%');await tap('gust');
  const cue=p.locator('.sv-timed-route');await cue.waitFor();assert.match(await cue.innerText(),/(Fast|Normal) window.*changes in.*next ETA/);
  assert.match(await p.locator('.sv-order-summary').innerText(),new RegExp(nodeLabel(m.id,m.nodes.find(x=>x.id==='north-l'))));
  await click('Send');await click('Pause');const saved=await snapshot();
  assert.equal(saved.config.doctrines[m.player],'basic');const packet=saved.packets.find(x=>x.source==='north-l'&&x.target==='gust');assert(packet,'Timed packet actual committed and in transit');const edge=m.edges.find(e=>e.id===packet.edgeId),w=edge.window,phase=(packet.departTick+w.offset)%w.period;const expected=Math.ceil((phase<w.fastDuration?w.fastTicks:edge.ticks)*.85);
  assert.equal(packet.arrivalTick-packet.departTick,expected);assert.match(await cue.innerText(),new RegExp('Last dispatch '+packet.count+' units / '+(expected/20)+'s'));
  const evidence=resolve(process.env.SIDERVEIL_EVIDENCE||join(root,'evidence/release-'+engine));await mkdir(evidence,{recursive:true});await p.screenshot({path:join(evidence,'timed-vault-'+vp.width+'.png')});assert.equal(errors.length,0,errors.join('; '));console.log(vp.width+'x'+vp.height+' real timed route committed '+packet.count+' units, exact depart '+packet.departTick+', ETA '+expected/20+'s, actual Vault/role label and Deep Anchor eligibility; zero page errors');
  await c.close();
 }
}finally{await browser?.close();server.kill();}
