import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
export async function assertResultLayout(p,scope,label,{disclosure=false,engine='chromium'}={}){
 const original=p.viewportSize(),out='evidence/release-'+engine+'/result-actions',rows=[];await mkdir(out,{recursive:true});
 const keys=()=>p.evaluate(()=>Object.fromEntries(Object.keys(localStorage).filter(k=>k.startsWith('siderveil.')).sort().map(k=>[k,localStorage.getItem(k)]))),raw=await keys();
 if(disclosure)assert.equal(await p.locator('.sv-battle-report').evaluate(e=>e.open),false,'Battle Report closed by default');
 for(const [w,h] of [[320,568],[390,844],[568,320],[844,390],[1280,800]]){
  await p.setViewportSize({width:w,height:h});await p.evaluate(()=>{window.scrollTo(0,0);document.querySelector('.sv-menu')?.scrollTo(0,0);});await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  const g=await p.evaluate(scope=>{const b=[...document.querySelectorAll(scope+' button')].filter(e=>e.getClientRects().length&&!e.disabled),r=e=>e.getBoundingClientRect();return{scrollY,viewport:[innerWidth,innerHeight],width:document.documentElement.scrollWidth,menuScroll:document.querySelector('.sv-menu')?.scrollTop??0,actions:b.map(e=>{const x=r(e);return{label:e.textContent.trim(),x:x.left,y:x.top,w:x.width,h:x.height,bottom:x.bottom,right:x.right,hit:e.contains(document.elementFromPoint(x.left+x.width/2,x.top+x.height/2))}})}},scope);
  assert(g.actions.length>0,JSON.stringify(g));assert.equal(g.width,w);assert.equal(g.scrollY,0);assert.equal(g.menuScroll,0);
  assert(g.actions.every(x=>x.x>=-.5&&x.y>=-.5&&x.right<=w+.5&&x.bottom<=h+.5&&x.w>=43.9&&x.h>=43.9&&x.hit),JSON.stringify(g));
  if(disclosure){const x=await p.locator('.sv-battle-report>summary').boundingBox();assert(x&&x.height>=44&&x.y>=0&&x.y+x.height<=h+.5,JSON.stringify({w,h,x}));}
  rows.push({w,h,...g});await p.screenshot({path:out+'/'+label+'-'+w+'x'+h+'.png'});
 }
 await p.setViewportSize(original);await p.evaluate(()=>window.scrollTo(0,0));
 if(disclosure){const toggle=p.locator('.sv-battle-report>summary');await toggle.click();assert(await p.locator('.sv-battle-report').evaluate(e=>e.open));assert(await p.locator('.sv-report-details').isVisible());await toggle.click();assert.equal(await p.locator('.sv-battle-report').evaluate(e=>e.open),false);}
 assert.deepEqual(await keys(),raw,'Result layout/disclosure never changes saved bytes');
 await writeFile(out+'/'+label+'.json',JSON.stringify(rows,null,2));console.log(label, rows.length,'result layouts/actions visible PASS');
}
