import {createRequire} from 'node:module';import {spawn} from 'node:child_process';import assert from 'node:assert/strict';import {mkdir} from 'node:fs/promises';
import {resolve,join} from 'node:path';
const root=resolve(process.env.SIDERVEIL_RELEASE_ROOT||'.'),engine=process.argv[2]||'chromium';assert(['chromium','webkit'].includes(engine));const pw=createRequire(process.env.SIDERVEIL_PLAYWRIGHT_PACKAGE||join(root,'package.json'))('playwright');
const server=spawn(process.execPath,['tools/serve.mjs','dist','7326'],{cwd:root,stdio:'ignore',windowsHide:true});const url='http://127.0.0.1:7326/';let browser;
try{
 for(let k=0;k<50;k++){try{if((await fetch(url)).ok)break}catch{}await new Promise(r=>setTimeout(r,100));}
 browser=await pw[engine].launch({headless:true,...(engine==='chromium'&&process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),...(engine==='chromium'?{args:['--disable-dev-shm-usage']}:{} )});
 const c=await browser.newContext({viewport:{width:1366,height:768},hasTouch:true}),p=await c.newPage();const errors=[];p.on('pageerror',e=>errors.push(String(e)));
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
 await p.goto(url);await click('Skirmish');await click('Begin practice');await n('a').waitFor();await click('Pause');await click('Save & exit');await click('New campaign');await click('Learning');assert.match(await p.locator('.sv-reward-plan').innerText(),/Preserve 35%/);await click('Begin operation');await n('a').waitFor();
 assert(await order('a','b'));await click('1×'); // actual simulation now advances twice wall-time
 await p.waitForFunction(()=>document.querySelector('.sv-node[data-node-id="b"]')?.getAttribute('aria-label')?.includes('Teal'),null,{timeout:7000});
 assert(await order('b','c'));
 const started=Date.now();
 for(let i=0;i<100;i++){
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
  await p.waitForTimeout(900);
 }
 await get('Next operation').waitFor({timeout:5000});const r=await ranked();assert(r.stars.tutorial.learning>=1);assert.equal(r.stars.tutorial.standard,undefined);assert.equal(r.active,null);assert(r.records.tutorial.learning.bestTicks>0);assert.equal(r.records.tutorial.learning.wins,1);assert.match(await p.locator('main').innerText(),/Forces deployed/);assert.equal(await p.locator('.sv-reward-met').count(),r.stars.tutorial.learning);assert.match(await p.locator('.sv-reward-results').innerText(),/First Light Relay/);await mkdir(join(root,'evidence','release-'+engine),{recursive:true});await p.screenshot({path:join(root,'evidence','release-'+engine,'final-actual-victory.png')});console.log('Real hold victory; Learning-only '+r.stars.tutorial.learning+' stars; '+Math.round((Date.now()-started)/1000)+' wall seconds after opening moves.');
 const bytes=()=>p.evaluate(()=>Object.fromEntries(['siderveil.v1.ranked','siderveil.v1.practice','siderveil.v1.settings'].map(k=>[k,localStorage.getItem(k)])));
 const echoBytes=()=>p.evaluate(()=>localStorage.getItem('siderveil.echo.lab.v1'));
 const baseline=await bytes();assert(baseline['siderveil.v1.practice']);assert.equal(await echoBytes(),null);
 await click('Keep recording');await p.getByRole('dialog').getByRole('button',{name:'Keep recording',exact:true}).click();await get('Open Echo Lab').waitFor();const original=await echoBytes();assert(original&&original.length>1000);assert.deepEqual(await bytes(),baseline);const recording=JSON.parse(original),originalBattle=JSON.parse(recording.battle);assert(originalBattle.result);assert(originalBattle.commands.length>=2);
 await click('Open Echo Lab');await click('Inspect recording');await n('a').waitFor();assert.match(await p.locator('.sv-status').innerText(),/Review:/);assert.equal(await visible('Send'),false);await n('a').tap();await n('b').tap();assert.equal(await visible('Send'),false);assert.deepEqual(await bytes(),baseline);
 await click('Decision');await p.getByRole('button',{name:'Next checkpoint',exact:true}).click();assert.match(await p.locator('.sv-echo-position').innerText(),/Before decision 2/);const decision=originalBattle.commands.filter(c=>c.origin==='player')[1];assert(decision);assert.match(await p.locator('.sv-echo-position').innerText(),new RegExp(decision.pct+'%'));
 for(const size of [[320,568],[390,844],[844,390],[768,1024],[1366,768]]){await p.setViewportSize({width:size[0],height:size[1]});await p.waitForTimeout(250);const m=await p.evaluate(()=>{const surface=document.querySelector('.sv-surface').getBoundingClientRect();return {width:innerWidth,height:innerHeight,scroll:document.documentElement.scrollWidth,controls:[...document.querySelectorAll('.sv-echo-controls button')].map(b=>{const r=b.getBoundingClientRect();return {w:r.width,h:r.height,x:r.x,right:r.right,y:r.y,bottom:r.bottom}}),surface:{h:surface.height,w:surface.width}};});assert(m.scroll<=m.width+1&&m.surface.h>100&&m.controls.every(b=>b.w>=43.9&&b.h>=43.9&&b.x>=0&&b.right<=m.width+1&&b.bottom<=m.height+1),JSON.stringify(m));console.log('Actual Echo review geometry '+size.join('x'));if(size[0]===390)await p.screenshot({path:join(root,'evidence','release-'+engine,'echo-review-390.png')});}
 await p.setViewportSize({width:390,height:844});await click('Fork here');assert(await visible('Resume'));assert.match(await p.locator('.sv-status').innerText(),/Echo:/);await click('Resume');await n(decision.source).tap();await get('25%').tap();await n(decision.target).tap();assert.match(await p.locator('.sv-dispatch').innerText(),/units/);await get('Send').tap();await p.waitForTimeout(200);assert.match(await p.locator('.sv-hint,.sv-order-summary,.sv-dispatch').first().innerText(),/units|Dispatched/);await click('1×');
 await p.getByRole('heading',{name:'Alternate outcome',exact:true}).waitFor({timeout:90000});assert.match(await p.locator('.sv-echo-compare').innerText(),/Recorded.*Alternative/s);assert.match(await p.locator('main').innerText(),/Original recording unchanged/);assert.equal(await echoBytes(),original);assert.deepEqual(await bytes(),baseline);await p.screenshot({path:join(root,'evidence','release-'+engine,'echo-compare-390.png'),fullPage:true});console.log('Actual paid alternate completed: '+(await p.locator('.sv-echo-compare').innerText()).replace(/\n/g,' / '));
 await click('Back to Echo Lab');await p.waitForFunction(()=>!!navigator.serviceWorker.controller);await c.setOffline(true);await p.reload();await click('Echo Lab');assert(await visible('Inspect recording'));assert.equal(await echoBytes(),original);await click('Inspect recording');await get('Fork here').waitFor();await click('Fork here');assert(await visible('Resume'));await click('Leave alternative');await p.getByRole('dialog').getByRole('button',{name:'Keep playing',exact:true}).click();assert(await visible('Resume'));await click('Leave alternative');await p.getByRole('dialog').getByRole('button',{name:'Leave alternative',exact:true}).click();assert(await visible('Inspect recording'));assert.deepEqual(await bytes(),baseline);await c.setOffline(false);console.log('Actual offline cold reload and fork, abandon/cancel isolated.');
 await click('Back');await click('Skirmish');await click('Continue practice');await click('Resume');await click('1×');
 await get('Replay').waitFor({timeout:90000});await get('Replace kept recording').waitFor();const afterPractice=await bytes();assert.equal(afterPractice['siderveil.v1.ranked'],baseline['siderveil.v1.ranked']);assert.equal(await echoBytes(),original);await click('Replace kept recording');await p.getByRole('dialog').getByRole('button',{name:'Cancel',exact:true}).click();assert.equal(await echoBytes(),original);await click('Replace kept recording');await p.getByRole('dialog').getByRole('button',{name:'Replace recording',exact:true}).click();await get('Open Echo Lab').waitFor();const replaced=await echoBytes();assert.notEqual(replaced,original);assert.deepEqual(await bytes(),afterPractice);await click('Open Echo Lab');
 // Test a corrupt slot in the disposable native profile, not any real user record.
 const corrupt=JSON.stringify({...JSON.parse(replaced),schema:99});for(const bad of [JSON.stringify({...JSON.parse(replaced),sourceBuild:{invalid:true}}),replaced+' '.repeat(1024*1024),corrupt]){await p.evaluate(x=>localStorage.setItem('siderveil.echo.lab.v1',x),bad);await p.reload();await click('Echo Lab');assert.match(await p.locator('main').innerText(),/Recording unavailable/);assert.equal(await echoBytes(),bad);assert.deepEqual(await bytes(),afterPractice);}
 await click('Delete recording');await p.getByRole('dialog').getByRole('button',{name:'Cancel',exact:true}).click();assert.equal(await echoBytes(),corrupt);await click('Delete recording');await p.getByRole('dialog').getByRole('button',{name:'Delete recording',exact:true}).click();assert.equal(await echoBytes(),null);assert.deepEqual(await bytes(),afterPractice);assert.equal(errors.length,0,errors.join('; '));console.log('Actual native cold reload, explicit delete/cancel; ordinary active and ranked/settings bytes unchanged.');
 await c.close();
}finally{await browser?.close();server.kill();}
