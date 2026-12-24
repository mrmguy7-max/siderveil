import {gotoLegacyArchive} from './release-legacy-entry.mjs';
import {createRequire} from 'node:module';import {spawn} from 'node:child_process';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';
import {resolve,join} from 'node:path';
const root=resolve(process.env.SIDERVEIL_RELEASE_ROOT||'.'),engine=process.argv[2]||'chromium';assert(['chromium','webkit'].includes(engine));const pw=createRequire(process.env.SIDERVEIL_PLAYWRIGHT_PACKAGE||join(root,'package.json'))('playwright');
const server=spawn(process.execPath,['tools/serve.mjs','dist','7326'],{cwd:root,stdio:'ignore',windowsHide:true});const url='http://127.0.0.1:7326/';let browser;
const digest=b=>createHash('sha256').update(b).digest('hex');
try{
 for(let k=0;k<50;k++){try{if((await fetch(url)).ok)break}catch{}await new Promise(r=>setTimeout(r,100));}
 for(const fallback of engine==='chromium'?[false,true]:[false]){
  browser=await pw[engine].launch({headless:true,...(engine==='chromium'&&process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),...(engine==='chromium'?{args:['--disable-dev-shm-usage',...(fallback?['--disable-webgl']:[])]}:{} )});
  for(const mode of fallback?['normal','reduced']:['normal','reduced','contrast','os-reduced']){
   const c=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true,reducedMotion:mode==='os-reduced'?'reduce':'no-preference'}),p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
   const click=async name=>p.getByRole('button',{name,exact:true}).tap();
   await gotoLegacyArchive(p,url);await click('Settings');await click('Start paused');if(mode==='reduced')await click('Reduced motion');if(mode==='contrast')await click('High contrast');await click('Back');await click('New campaign');await click('Begin operation');await p.getByRole('button',{name:'Resume',exact:true}).waitFor();await p.locator('.sv-node').first().waitFor();await p.waitForTimeout(750);
   const a=await p.locator('.sv-surface').screenshot();await p.waitForTimeout(500);const b=await p.locator('.sv-surface').screenshot();
   const equal=digest(a)===digest(b);assert.equal(equal,mode!=='normal',mode+' actual paused nebula frame difference');
   const saved=await p.evaluate(()=>JSON.parse(JSON.parse(localStorage.getItem('siderveil.v1.ranked')).active.battle));assert.equal(saved.tick,0);assert.equal(errors.length,0,errors.join('; '));
   console.log((fallback?'Canvas fallback':'normal browser')+' '+mode+': '+(equal?'identical paused frames':'motion while core frozen at tick0')+', no page errors');await c.close();
  }
  await browser.close();browser=null;
 }
}finally{await browser?.close();server.kill();}
