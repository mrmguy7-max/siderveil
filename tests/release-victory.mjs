import {createRequire} from 'node:module';import {spawn} from 'node:child_process';import assert from 'node:assert/strict';import {mkdir} from 'node:fs/promises';import {resolve,join} from 'node:path';
const root=resolve(process.env.SIDERVEIL_RELEASE_ROOT||'.'),engine=process.argv[2]||'chromium';assert(['chromium','webkit'].includes(engine));const pw=createRequire(process.env.SIDERVEIL_PLAYWRIGHT_PACKAGE||join(root,'package.json'))('playwright');
const server=spawn(process.execPath,['tools/serve.mjs','dist','7320'],{cwd:root,stdio:'ignore',windowsHide:true});const url='http://127.0.0.1:7320/';let browser;
try{
 for(let k=0;k<50;k++){try{if((await fetch(url)).ok)break}catch{}await new Promise(r=>setTimeout(r,100));}
 browser=await pw[engine].launch({headless:true,...(engine==='chromium'&&process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),...(engine==='chromium'?{args:['--disable-dev-shm-usage']}:{} )});
 const c=await browser.newContext({viewport:{width:1366,height:768}}),p=await c.newPage();const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 const get=name=>p.getByRole('button',{name,exact:true}), click=async name=>get(name).click({timeout:3000}), visible=name=>get(name).isVisible(), n=id=>p.locator('.sv-node[data-node-id="'+id+'"]');
 const ranked=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('siderveil.v1.ranked'))), active=async()=>{const r=await ranked();return r?.active?JSON.parse(r.active.battle):null;};
 async function order(src,dest){
  if(await visible('Clear'))await click('Clear');
  if(!(await n(src).isVisible())||!(await n(src).getAttribute('aria-label')).includes('Teal'))return false;
  await n(src).click({timeout:1000});if(!await visible('100%'))return false;
  if(await get('100%').getAttribute('aria-pressed')!=='true')await click('100%');
  if(!await n(dest).isVisible())return false;await n(dest).click({timeout:1000});
  const send=get('Send');if(!await send.isVisible()||!await send.isEnabled())return false;
  await send.click({timeout:1000});return true;
 }
 await p.goto(url);await click('Settings');await click('Reduced motion');await click('Back');await click('New campaign');await click('Learning');assert.match(await p.locator('.sv-reward-plan').innerText(),/Preserve 35%/);await click('Begin operation');await n('a').waitFor();
 assert(await order('a','b'));await click('1×'); // actual simulation now advances twice wall-time
 await p.waitForFunction(()=>document.querySelector('.sv-node[data-node-id="b"]')?.getAttribute('aria-label')?.includes('Teal'),null,{timeout:7000});
 assert(await order('b','c'));
 const started=Date.now();
 for(let i=0;i<180;i++){
  if(await visible('Next operation'))break;
  if(await visible('Replay'))throw Error('Real goal not won: '+await p.locator('main').innerText());
  for(const [src,dest] of [['a','b'],['b','c']]){
   if(await visible('Next operation'))break;
   const s=await active();
   if(s?.nodes.some(x=>x.id===src&&x.owner==='teal'&&x.units>=2)){
    try{await order(src,dest);}catch(e){if(!await visible('Next operation'))console.log('Live target transition skipped: '+e.message.split('\n')[0]);}
   }
  }
  if(i%5===0){const s=await active();console.log('Tutorial elapsed '+(s?.tick??'complete')+' ticks');}
  await p.waitForTimeout(550);
 }
 await get('Next operation').waitFor({timeout:5000});const r=await ranked();assert(r.stars.tutorial.learning>=1);assert.equal(r.stars.tutorial.standard,undefined);assert.equal(r.active,null);assert(r.records.tutorial.learning.bestTicks>0);assert.equal(r.records.tutorial.learning.wins,1);assert.match(await p.locator('main').innerText(),/Forces deployed/);assert.equal(await p.locator('.sv-reward-met').count(),r.stars.tutorial.learning);assert.match(await p.locator('.sv-reward-results').innerText(),/First Light Relay/);const evidence=resolve(process.env.SIDERVEIL_EVIDENCE||join(root,'evidence/release-'+engine));await mkdir(evidence,{recursive:true});await p.screenshot({path:join(evidence,'final-actual-victory.png')});console.log('Real hold victory; Learning-only '+r.stars.tutorial.learning+' stars; '+Math.round((Date.now()-started)/1000)+' wall seconds after opening moves.');
 await click('Next operation');assert.equal((await active()).map.id,'twin-halos');await click('Pause');await click('Save & exit');
 const before=await ranked();await click('Skirmish');await click('The Fractured Prism');await click('The Triune');await click('Begin practice');await p.waitForFunction(()=>document.querySelectorAll('.sv-faction').length===3);await p.screenshot({path:join(evidence,'final-actual-triune.png')});await click('Pause');await click('Save & exit');assert.deepEqual(await ranked(),before);assert.equal(errors.length,0,errors.join('; '));console.log('Actual Twin Halos next; Triune unranked leaves ranked byte-equivalent; no page errors.');
 await c.close();
}finally{await browser?.close();server.kill();}
