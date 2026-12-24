import {waitLegacyArchiveHome,gotoLegacyArchive} from './release-legacy-entry.mjs';
import {createRequire} from 'node:module';import {spawn} from 'node:child_process';import assert from 'node:assert/strict';import {mkdir} from 'node:fs/promises';import {resolve,join} from 'node:path';
const root=resolve(process.env.SIDERVEIL_RELEASE_ROOT||'.'),engine=process.argv[2]||'chromium';assert(['chromium','webkit'].includes(engine));const pw=createRequire(process.env.SIDERVEIL_PLAYWRIGHT_PACKAGE||join(root,'package.json'))('playwright');
const server=spawn(process.execPath,['tools/serve.mjs','dist','7359'],{cwd:root,stdio:'ignore',windowsHide:true});const url='http://127.0.0.1:7359/';let browser;
// Advance only the production controller RAF in deterministic 20Hz increments.
// Actual Playwright pointer clicks still exercise the real renderer, DOM, dispatch and storage.
function controlled(){const raf=window.requestAnimationFrame.bind(window);let next=null,now=0;window.requestAnimationFrame=function(f){if(f.name==='loop'&&new Error().stack.includes('/src/controller.mjs')){next=f;return -1;}return raf(f);};window.frame=()=>{if(next){const f=next;next=null;f(now);}};window.advance=n=>{window.frame();while(n>0){const d=Math.min(n,5);now+=d*50;n-=d;window.frame();}};}
try{
 for(let k=0;k<50;k++){try{if((await fetch(url)).ok)break}catch{}await new Promise(r=>setTimeout(r,100));}
 browser=await pw[engine].launch({headless:true,...(engine==='chromium'&&process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),...(engine==='chromium'?{args:['--disable-dev-shm-usage']}:{} )});
 const c=await browser.newContext({viewport:{width:1366,height:768},serviceWorkers:'block'});await c.addInitScript(controlled);const p=await c.newPage();const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 const frame=()=>p.evaluate(()=>window.frame()),advance=n=>p.evaluate(n=>window.advance(n),n);const get=name=>p.getByRole('button',{name,exact:true}), click=async name=>{await get(name).click({timeout:10000});await frame();}, visible=name=>get(name).isVisible(), n=id=>p.locator('.sv-node[data-node-id="'+id+'"]');
 const ranked=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('siderveil.v1.ranked'))), active=async()=>{const r=await ranked();return r?.active?JSON.parse(r.active.battle):null;};
 async function order(src,dest){
  if(await visible('Clear'))await click('Clear');
  if(!(await n(src).isVisible())||!(await n(src).getAttribute('aria-label')).includes('Teal'))return false;
  await n(src).click({timeout:10000});await frame();if(!await visible('100%'))return false;
  if(await get('100%').getAttribute('aria-pressed')!=='true')await click('100%');
  if(!await n(dest).isVisible())return false;await n(dest).click({timeout:10000});await frame();
  const send=get('Send');if(!await send.isVisible()||!await send.isEnabled())return false;
  await send.click({timeout:10000});await frame();return true;
 }
 await gotoLegacyArchive(p,url);await click('Veil Chronicle');await p.getByRole('heading',{name:'Veil Chronicle',exact:true}).waitFor();assert.equal(await get('Learning').getAttribute('aria-pressed'),'true');assert.match(await p.locator('.next').innerText(),/First Light/);assert.match(await p.locator('.next a').getAttribute('href'),/tier=learning/);await get('Standard').click();assert.equal(await get('Standard').getAttribute('aria-pressed'),'true');assert.match(await p.locator('.next a').getAttribute('href'),/tier=standard/);await p.getByRole('link',{name:'Home',exact:true}).click();await waitLegacyArchiveHome(p,url);await click('Settings');await click('Reduced motion');await click('Back');await click('New campaign');await click('Learning');assert.match(await p.locator('.sv-reward-plan').innerText(),/Preserve 35%/);await click('Begin operation');await get('Pause').waitFor();await frame();await n('a').waitFor();
 assert(await order('a','b'));
 const initial=await active();assert(initial.commands.some(x=>x.origin==='player'&&x.source==='a'&&x.target==='b'&&x.pct===100&&x.tick===0));
 await advance(56);
 assert((await n('b').getAttribute('aria-label')).includes('Teal'));
 assert(await order('b','c'));
 const started=Date.now();let paid=2;
 for(let i=0;i<35&&!await visible('Next operation');i++){
  await advance(40);
  if(await visible('Next operation')||await visible('Replay'))break;
  for(const [src,dest] of [['a','b'],['b','c']]){
   if(await visible('Next operation'))break;
   const label=await n(src).getAttribute('aria-label');
   if(label.includes('Teal')&&await order(src,dest))paid++;
  }
 }
 if(await visible('Replay')&&!await visible('Next operation'))throw Error('Real goal not won: '+await p.locator('main').innerText());
 assert(paid>=3,'must execute actual paid reinforcements');
 await get('Next operation').waitFor({timeout:5000});const r=await ranked();assert(r.stars.tutorial.learning>=1);assert.equal(r.stars.tutorial.standard,undefined);assert.equal(r.active,null);assert(r.records.tutorial.learning.bestTicks>0);assert.equal(r.records.tutorial.learning.wins,1);await p.locator('.sv-battle-report>summary').click();assert.match(await p.locator('main').innerText(),/Forces deployed/);assert.equal(await p.locator('.sv-reward-met').count(),r.stars.tutorial.learning);assert.match(await p.locator('.sv-reward-results').innerText(),/First Light Relay/);const evidence=resolve(process.env.SIDERVEIL_EVIDENCE||join(root,'evidence/release-'+engine,'chronicle'));await mkdir(evidence,{recursive:true});await p.screenshot({path:join(evidence,'final-actual-victory.png')});console.log('Real hold victory; Learning-only '+r.stars.tutorial.learning+' stars; '+Math.round((Date.now()-started)/1000)+' wall seconds after opening moves.');
 const before=await p.evaluate(()=>localStorage.getItem('siderveil.v1.ranked'));const results=[];
 await gotoLegacyArchive(p,url);await p.getByRole('button',{name:'Veil Chronicle',exact:true}).click();await p.getByRole('heading',{name:'Veil Chronicle',exact:true}).waitFor();assert.equal(await get('Learning').getAttribute('aria-pressed'),'true');
 for(const [w,h] of [[390,844],[320,568],[568,320],[1440,900]]){
   await p.setViewportSize({width:w,height:h});const campaign=p.locator('[data-chronicle-group=campaign]');assert.match(await campaign.innerText(),/1 \/ 24/);assert.match(await campaign.innerText(),/Twin Halos/);
   await campaign.getByRole('button',{name:'View records'}).click();assert.match(await campaign.locator('.records').innerText(),/First Light/);assert.match(await campaign.locator('.records').innerText(),/★/);
   // Real Chronicle controls must remain inside their cards when font metrics differ.
   // Keep original normal-size check below and exercise actual visible text, not clipping.
   const stress=[];
   for(const scale of [100,125,150]){
    await p.evaluate(scale=>document.documentElement.style.fontSize=scale+'%',scale);
    const geometry=await p.evaluate(()=>{const viewport=innerWidth,box=e=>e.getBoundingClientRect(),hero=box(document.querySelector('.hero')),tier=[...document.querySelectorAll('.tier button')],controls=[...document.querySelectorAll('main button,main a')].filter(x=>x.getClientRects().length);return {viewport,scroll:document.documentElement.scrollWidth,tier:tier.map(e=>{const b=box(e);return {label:e.textContent,left:b.left,right:b.right,width:b.width,height:b.height}}),bad:controls.filter(e=>{const b=box(e),range=document.createRange();range.selectNodeContents(e);const text=range.getBoundingClientRect();return b.left<-.5||b.right>viewport+.5||b.width<43.9||b.height<43.9||text.left<b.left-.5||text.right>b.right+.5}).map(e=>e.textContent),heroLeft:hero.left,heroRight:hero.right};});
    assert.equal(geometry.scroll,geometry.viewport,`Chronicle overflow at ${w}px / ${scale}%`);assert.deepEqual(geometry.bad,[],`Chronicle control/text bounds at ${w}px / ${scale}%`);assert.deepEqual(geometry.tier.map(x=>x.label),['Learning','Standard','Expert']);assert(geometry.tier.every(x=>x.left>=geometry.heroLeft&&x.right<=geometry.heroRight));stress.push({scale,...geometry});if(w===320&&scale!==100)await p.screenshot({path:join(evidence,'chronicle-320-font-'+scale+'.png'),fullPage:true});
   }
   await p.evaluate(()=>document.documentElement.style.removeProperty('font-size'));await campaign.getByRole('button',{name:'Hide records'}).click();
   const g=await p.evaluate(()=>({scroll:document.documentElement.scrollWidth,viewport:innerWidth,small:[...document.querySelectorAll('button,a')].filter(e=>e.getClientRects().length&&(e.getBoundingClientRect().height<43.9||e.getBoundingClientRect().width<43.9)).map(e=>e.innerText)}));assert.equal(g.scroll,g.viewport);assert.deepEqual(g.small,[]);await p.screenshot({path:join(evidence,'chronicle-'+w+'.png'),fullPage:true});results.push({w,h,g,stress});
 }
 await p.getByRole('button',{name:'Standard',exact:true}).click();assert.match(await p.locator('[data-chronicle-group=campaign]').innerText(),/0 \/ 24/);assert.equal(await p.evaluate(()=>localStorage.getItem('siderveil.v1.ranked')),before);await p.getByRole('button',{name:'Learning',exact:true}).click();await p.getByRole('link',{name:'Review operation',exact:true}).click();await p.getByRole('button',{name:'Begin operation',exact:true}).waitFor();assert.match(await p.locator('.sv-selected-brief').innerText(),/Twin Halos/);assert.equal(await p.evaluate(()=>localStorage.getItem('siderveil.v1.ranked')),before);await p.goto(url+'chronicle.html');await p.getByRole('link',{name:'Open Echo Lab',exact:true}).click();await p.getByRole('heading',{name:'Echo Lab',exact:true}).waitFor();assert.equal(await p.evaluate(()=>localStorage.getItem('siderveil.v1.ranked')),before);assert.equal(errors.length,0,errors.join('; '));console.log(JSON.stringify({actualLearningStars:r.stars.tutorial.learning,readOnly:true,standardUnearned:true,directReview:true,directEcho:true,results}));
 await c.close();
}finally{await browser?.close();server.kill();}
