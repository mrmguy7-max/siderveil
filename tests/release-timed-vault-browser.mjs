import {createRequire} from 'node:module';import {resolve,join} from 'node:path';import {pathToFileURL} from 'node:url';import {spawn} from 'node:child_process';import assert from 'node:assert/strict';import {mkdir} from 'node:fs/promises';
const root=resolve(process.env.SIDERVEIL_RELEASE_ROOT||'.');const {authoredMaps,nodeLabel}=await import(pathToFileURL(join(root,'src/progression.mjs')));
const engine=process.argv[2]||'chromium';assert(['chromium','webkit'].includes(engine));const pw=createRequire(process.env.SIDERVEIL_PLAYWRIGHT_PACKAGE||join(root,'package.json'))('playwright');
const server=spawn(process.execPath,['tools/serve.mjs','dist','7325'],{cwd:root,stdio:'ignore',windowsHide:true});const url='http://127.0.0.1:7325/';let browser;
try{
 for(let k=0;k<50;k++){try{if((await fetch(url)).ok)break}catch{}await new Promise(r=>setTimeout(r,100));}
 browser=await pw[engine].launch({headless:true,...(engine==='chromium'&&process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),...(engine==='chromium'?{args:['--disable-dev-shm-usage']}:{} )});
 for(const vp of [{width:1366,height:768,touch:false,dpr:1},{width:390,height:844,touch:true,dpr:2}]){
  const c=await browser.newContext({viewport:{width:vp.width,height:vp.height},deviceScaleFactor:vp.dpr,hasTouch:vp.touch,isMobile:vp.touch}),p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
  const m=authoredMaps.veilstorm, btn=name=>p.getByRole('button',{name,exact:true}),click=async name=>vp.touch?btn(name).tap():btn(name).click(),n=id=>p.locator('.sv-node[data-node-id="'+id+'"]'),tap=async id=>vp.touch?n(id).tap():n(id).click();
  const order=async(a,b)=>{if(await btn('Clear').isVisible())await click('Clear');await tap(a);await click('100%');await tap(b);await click('Send');};
  const owned=id=>p.waitForFunction(id=>document.querySelector('.sv-node[data-node-id="'+id+'"]')?.getAttribute('aria-label')?.includes('Teal'),id,{timeout:10000});
  await p.goto(url);await click('Skirmish');await click('The Sable Zenith');await click(m.title);await click('Doctrine Studio');
  await click('Deep Anchor');assert(await btn('Equip Deep Anchor').isEnabled());await click('Plain');await click('Back to setup');await click('Begin practice');await n('home-l').waitFor();
  assert.equal(await p.locator('.sv-timed-route').count(),0);assert.match(await n('reserve-l').getAttribute('aria-label'),/Vault/);
  await order('home-l','storm-l');await owned('storm-l');await order('storm-l','north-l');await owned('north-l');
  if(await btn('Clear').isVisible())await click('Clear');await tap('north-l');await click('100%');await tap('gust');
  const cue=p.locator('.sv-timed-route');await cue.waitFor();assert.match(await cue.innerText(),/(Fast|Normal) window.*changes in.*next ETA/);
  assert.match(await p.locator('.sv-order-summary').innerText(),new RegExp(nodeLabel(m.id,m.nodes.find(x=>x.id==='north-l'))));
  await click('Send');await click('Pause');const saved=await p.evaluate(()=>JSON.parse(JSON.parse(localStorage.getItem('siderveil.v1.practice')).active.battle));
  assert.equal(saved.config.doctrines[m.player],'basic');const packet=saved.packets.find(x=>x.source==='north-l'&&x.target==='gust');assert(packet,'Timed packet actual committed and in transit');const edge=m.edges.find(e=>e.id===packet.edgeId),w=edge.window,phase=(packet.departTick+w.offset)%w.period;const expected=Math.ceil((phase<w.fastDuration?w.fastTicks:edge.ticks)*.85);
  assert.equal(packet.arrivalTick-packet.departTick,expected);assert.match(await cue.innerText(),new RegExp('Last dispatch '+packet.count+' units / '+(expected/20)+'s'));
  const evidence=resolve(process.env.SIDERVEIL_EVIDENCE||join(root,'evidence/release-'+engine));await mkdir(evidence,{recursive:true});await p.screenshot({path:join(evidence,'timed-vault-'+vp.width+'.png')});assert.equal(errors.length,0,errors.join('; '));console.log(vp.width+'x'+vp.height+' real timed route committed '+packet.count+' units, exact depart '+packet.departTick+', ETA '+expected/20+'s, actual Vault/role label and Deep Anchor eligibility; zero page errors');
  await c.close();
 }
}finally{await browser?.close();server.kill();}
