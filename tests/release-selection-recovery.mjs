import {gotoLegacyArchive,reloadLegacyArchive} from './release-legacy-entry.mjs';
import {createRequire} from 'node:module';
import {resolve,join} from 'node:path';
import {spawn} from 'node:child_process';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
const root=resolve(process.env.SIDERVEIL_RELEASE_ROOT||'.'),engine=process.argv[2]||'chromium';assert(['chromium','webkit'].includes(engine));const pw=createRequire(process.env.SIDERVEIL_PLAYWRIGHT_PACKAGE||join(root,'package.json'))('playwright');
const server=spawn(process.execPath,['tools/serve.mjs','dist','7331'],{cwd:root,stdio:'ignore',windowsHide:true}),url='http://127.0.0.1:7331/';let browser;
function controlledClock(){const original=window.requestAnimationFrame.bind(window);let next=null,now=0;window.requestAnimationFrame=function(f){if(f.name==='loop'&&new Error().stack.includes('/src/controller.mjs')){next=f;return -1;}return original(f);};function frame(delta=0){if(!next)throw Error('Controller frame callback missing');const f=next;next=null;now+=delta;f(now);}window.reviewFrame=frame;window.reviewAdvance=ticks=>{frame();for(let left=ticks;left>0;){const n=Math.min(5,left);frame(n*50);left-=n;}};}
// Read-only keyboard trace distinguishes a missing activation, wrong focus, duplicate
// activation or a genuinely illegal quote without changing the controlled clock or assertions.
function observeKeyboard(){
 const trace=[];window.selectionRecoveryTrace=trace;
 const identity=e=>e?.dataset?.nodeId??e?.dataset?.action??e?.tagName??null;
 for(const type of ['focusin','focusout','keydown','keyup','click','pointerdown','pointerup'])document.addEventListener(type,e=>{
  const b=e.target.closest?.('button'),active=document.activeElement;
  trace.push({type,key:e.key??null,detail:e.detail??null,repeat:e.repeat??false,trusted:e.isTrusted,target:identity(b??e.target),active:identity(active),selected:document.querySelector('.sv-node[aria-pressed=true]')?.dataset.nodeId??null,destination:document.querySelector('.sv-node[data-target=true]')?.dataset.nodeId??null,send:document.querySelector('button[data-action=send]')?.disabled===false});
  if(trace.length>32)trace.shift();
 },true);
}
async function keyboardDiagnostic(p,label){
 try{const snapshot=await p.evaluate(()=>{const r=JSON.parse(localStorage.getItem('siderveil.v1.ranked'))?.active,b=r?JSON.parse(r.battle):null;
  return {tick:b?.tick??null,selected:r?.selected??null,target:r?.target??null,focus:document.activeElement?.dataset.nodeId??document.activeElement?.dataset.action??document.activeElement?.tagName,nodes:[...document.querySelectorAll('.sv-node')].map(n=>({id:n.dataset.nodeId,owner:b?.nodes.find(x=>x.id===n.dataset.nodeId)?.owner,units:b?.nodes.find(x=>x.id===n.dataset.nodeId)?.units,pressed:n.getAttribute('aria-pressed'),target:n.dataset.target})),send:[...document.querySelectorAll('button[data-action=send]')].map(n=>({enabled:!n.disabled,visible:!!n.offsetHeight})),paid:b?.commands.filter(x=>x.origin==='player').map(({tick,source,target,pct})=>({tick,source,target,pct})),events:window.selectionRecoveryTrace};});console.log('keyboard recovery '+label+': '+JSON.stringify(snapshot));}catch(error){console.log('keyboard recovery diagnostic unavailable: '+String(error));}
}
try{
 for(let k=0;k<50;k++){try{if((await fetch(url)).ok)break}catch{}await new Promise(r=>setTimeout(r,100));}
 browser=await pw[engine].launch({headless:true,...(engine==='chromium'&&process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),...(engine==='chromium'?{args:['--disable-dev-shm-usage']}:{} )});
 const evidence=join(root,'evidence','release-'+engine);await mkdir(evidence,{recursive:true});
 for(const profile of [{width:1366,height:768,kind:'mouse'},{width:390,height:844,kind:'touch'},{width:844,height:390,kind:'keyboard'},{width:320,height:568,kind:'clock'}]){
 const c=await browser.newContext({viewport:{width:profile.width,height:profile.height},hasTouch:profile.kind==='touch',isMobile:profile.kind==='touch'});await c.addInitScript(controlledClock);if(profile.kind==='keyboard')await c.addInitScript(observeKeyboard);const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
 const btn=name=>p.getByRole('button',{name,exact:true}),node=id=>p.locator('.sv-node[data-node-id="'+id+'"]');const frame=()=>p.evaluate(()=>window.reviewFrame()),advance=n=>p.evaluate(n=>window.reviewAdvance(n),n);
 const click=async name=>{await (profile.kind==='touch'?btn(name).tap():btn(name).click());await frame();};
 const tap=async id=>{const b=node(id);if(profile.kind==='keyboard'){await b.focus();await p.keyboard.press('Enter');}else if(profile.kind==='touch')await b.tap();else await b.click();await frame();};
 const active=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('siderveil.v1.ranked')).active), state=async()=>JSON.parse((await active()).battle);
 async function order(a,b,pct){await tap(a);await click(pct+'%');await tap(b);const diagnose=profile.kind==='keyboard'&&a==='b'&&b==='c';try{assert(await btn('Send').isEnabled());}catch(error){if(diagnose)await keyboardDiagnostic(p,'second order assertion failed');throw error;}await click('Send');if(diagnose)await keyboardDiagnostic(p,'second order paid');}
 await gotoLegacyArchive(p,url);await click('New campaign');await click('Expert');await click('Begin operation');await p.getByRole('button',{name:'Pause',exact:true}).waitFor();await p.evaluate(()=>window.reviewFrame());await node('a').waitFor();await order('a','b',100);await click('Clear');await advance(60);await order('b','c',100);assert.equal(await node('b').getAttribute('aria-pressed'),'true');assert.equal((await state()).tick,60);
 if(profile.kind==='mouse'){const a=await node('b').boundingBox(),b=await node('a').boundingBox();await p.mouse.move(a.x+a.width/2,a.y+a.height/2);await p.mouse.down();await p.mouse.move(b.x+b.width/2,b.y+b.height/2);}
 await advance(260);if(profile.kind==='mouse'){await p.mouse.up();await frame();}await click('Pause');assert.equal((await state()).tick,320);assert.equal((await state()).nodes.find(n=>n.id==='b').owner,'copper');assert.equal((await state()).commands.filter(x=>x.origin==='player').length,2,'Captured source gesture must not dispatch');assert.equal(await node('b').getAttribute('aria-pressed'),'false');assert.equal((await active()).selected,null);assert.equal((await active()).target,null);assert.match(await p.locator('.sv-ai').innerText(),/Copper 7\/20s/);
 if(profile.kind==='clock'){
  await click('Resume');await advance(243);assert.match(await p.locator('.sv-ai').innerText(),/Copper 19(?:\.[01])?\/20s/);await p.screenshot({path:join(evidence,'rival-hold-320.png')});await advance(17);assert.match(await p.locator('.sv-result-cause').innerText(),/Copper won by holding First Light Relay continuously for 20 seconds/);assert.equal((await active()),null);await p.screenshot({path:join(evidence,'rival-hold-loss.png'),fullPage:true});
 }else{
  await click('Save & exit');const prior=await active();assert.equal(prior.selected,null);
  // Simulate the legacy stale UI selection only, using the exact real saved battle bytes unchanged.
  await p.evaluate(()=>{const key='siderveil.v1.ranked',r=JSON.parse(localStorage.getItem(key));r.active.selected='b';r.active.target='a';localStorage.setItem(key,JSON.stringify(r));});
  await reloadLegacyArchive(p);await click('Continue');await btn('Resume').waitFor();await frame();const normalized=await active();assert.equal(normalized.battle,prior.battle);assert.equal(normalized.selected,null);assert.equal(normalized.target,null);await click('Resume');await tap('a');assert.equal(await node('a').getAttribute('aria-pressed'),'true');await click('25%');await tap('b');assert(await btn('Send').isEnabled());await click('Send');const real=await state();assert.equal(real.commands.filter(x=>x.origin==='player').at(-1).source,'a');assert.equal(real.commands.filter(x=>x.origin==='player').at(-1).target,'b');assert(real.packets.some(x=>x.owner==='teal'&&x.source==='a'&&x.target==='b'&&x.departTick===320));
 }
 assert.deepEqual(errors,[]);console.log(profile.kind+' '+profile.width+'x'+profile.height+': production Expert capture invalidation, '+(profile.kind==='clock'?'rival hold/actual loss report':'legacy selection restore and paid recovery')+' passed');await c.close();
 }
}finally{await browser?.close();server.kill();}

