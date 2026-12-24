import {gotoLegacyArchive} from './release-legacy-entry.mjs';
import {createRequire} from 'node:module';import {resolve,join} from 'node:path';import {pathToFileURL} from 'node:url';import {spawn} from 'node:child_process';import assert from 'node:assert/strict';
const root=resolve(process.env.SIDERVEIL_RELEASE_ROOT||'.');const {campaignPath,authoredMaps,SECTOR_NAMES,objectiveText}=await import(pathToFileURL(join(root,'src/progression.mjs')));
const engine=process.argv[2]||'chromium';assert(['chromium','webkit'].includes(engine));const pw=createRequire(process.env.SIDERVEIL_PLAYWRIGHT_PACKAGE||join(root,'package.json'))('playwright');
const server=spawn(process.execPath,['tools/serve.mjs','dist','7323'],{cwd:root,stdio:'ignore',windowsHide:true});const url='http://127.0.0.1:7323/';let browser;
try{
 for(let k=0;k<50;k++){try{if((await fetch(url)).ok)break}catch{}await new Promise(r=>setTimeout(r,100));}
 browser=await pw[engine].launch({headless:true,...(engine==='chromium'&&process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),...(engine==='chromium'?{args:['--disable-dev-shm-usage']}:{} )});
 for(const vp of [{width:1366,height:768,dpr:1,touch:false,rows:campaignPath},{width:390,height:844,dpr:3,touch:true,rows:[campaignPath[0],campaignPath.find(x=>x.mapId==='three-seals'),campaignPath.at(-1)]},{width:844,height:390,dpr:2,touch:true,rows:[campaignPath.find(x=>x.mapId==='three-seals'),campaignPath.at(-1)]}]){
  const c=await browser.newContext({viewport:{width:vp.width,height:vp.height},deviceScaleFactor:vp.dpr,hasTouch:vp.touch,isMobile:vp.touch}),p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
  const btn=name=>p.getByRole('button',{name,exact:true}),click=async name=>vp.touch?btn(name).tap():btn(name).click();
  await gotoLegacyArchive(p,url);await click('New campaign');
  await click('Expert');assert.equal(await btn(authoredMaps[campaignPath[1].mapId].title).isDisabled(),true);
  await click('Doctrine Studio');await click('Long Thread');assert(await btn('Equip Long Thread').isDisabled());await click('Back to setup');await click('Back');
  await click('Field guide');assert.match(await p.locator('main').innerText(),/units\/sec/);await click('Back');
  const rankedBefore=await p.evaluate(()=>localStorage.getItem('siderveil.v1.ranked'));
  for(let i=0;i<vp.rows.length;i++){
   const row=vp.rows[i],m=authoredMaps[row.mapId],sector=SECTOR_NAMES.find(s=>s.id===row.sector);
   await click('Skirmish');await click(sector.title);assert(await btn(m.title).isEnabled());await click(m.title);
   assert.match(await p.locator('.sv-objective').last().innerText(),new RegExp(objectiveText(m).replace(/[.*+?^$(){}|[\]\\]/g,'\\$&')));
   if(i===0){
     await click('Expert');await click('50%');await click('Cut supply');await click('Fresh seed');await click('Doctrine Studio');await click('Deep Anchor');assert.equal(await btn('Equip Deep Anchor').isDisabled(),!m.nodes.some(n=>n.type==='vault'));await click('Stone Ward');assert.equal(await btn('Equip Stone Ward').isDisabled(),!m.nodes.some(n=>n.type==='bastion'));await click('Long Thread');assert(await btn('Equip Long Thread').isEnabled());await click('Equip Long Thread');await click('Back to setup');
     assert.match(await p.locator('.sv-objective').last().innerText(),/Long Thread/);
   }
   await click('Begin practice');if(i>0){await p.getByRole('dialog').getByRole('button',{name:'Replace',exact:true}).click();}await p.locator('.sv-node').first().waitFor();await p.waitForTimeout(300);await click('Pause');await p.waitForTimeout(180);
   const record=await p.evaluate(()=>JSON.parse(JSON.parse(localStorage.getItem('siderveil.v1.practice')).active.battle));
   assert.deepEqual(record.map,m);assert.equal(record.config.supplyPercent,50);assert.equal(record.config.difficulty,'expert');assert.equal(record.config.doctrines[m.player],'logistics');assert.equal(record.config.ai[m.factions[1]].policy,'cut');assert.equal(await p.locator('.sv-node').count(),m.nodes.length);assert.equal(await p.locator('.sv-faction').count(),m.factions.length);if(m.objective?.kind==='hold'){const hud=await p.locator('.sv-ai').innerText();if(m.objective.nodes.length===3)assert.match(hud,/all 3 marked sites/);else if(m.objective.nodes.length===2)assert.match(hud,/both marked nodes/);else assert(!/both|all 3/.test(hud));}
   const g=await p.evaluate(()=>{const s=document.querySelector('.sv-surface').getBoundingClientRect(),nodes=[...document.querySelectorAll('.sv-node')].map(e=>e.getBoundingClientRect());return {surface:s.toJSON(),bad:nodes.filter(n=>!(n.width>=43.9&&n.height>=43.9&&n.left>=s.left-.6&&n.right<=s.right+.6&&n.top>=s.top-.6&&n.bottom<=s.bottom+.6)).map(n=>n.toJSON())};});assert.equal(g.bad.length,0,m.id+' board bounds '+JSON.stringify(g));
   await click('Save & exit');assert.equal(await p.evaluate(()=>localStorage.getItem('siderveil.v1.ranked')),rankedBefore);
   console.log(vp.width+'x'+vp.height+' practice '+m.id+' actual '+m.nodes.length+' nodes, '+m.factions.length+' factions, config + ranked isolation passed');
  }
  assert.equal(errors.length,0,errors.join('; '));await c.close();
 }
}finally{await browser?.close();server.kill();}
