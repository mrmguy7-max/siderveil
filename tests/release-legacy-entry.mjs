import assert from 'node:assert/strict';
// Enter only through the actual child Home > Practice > Legacy Archive control.
const matchRoot=value=>{try{const u=new URL(value);return /^https?:$/.test(u.protocol)&&!u.search&&(u.pathname.endsWith('/')||u.pathname.endsWith('/index.html'))}catch{return false}};
export async function enterLegacyArchive(page){
 if(!matchRoot(page.url()))return false;
 const frame=page.locator('iframe[title="Siderveil rehearsal or activity"]'),shell=page.locator('#app .sv-shell');
 await page.waitForFunction(()=>{const f=document.querySelector('iframe[title="Siderveil rehearsal or activity"]'),a=document.querySelector('#app .sv-shell');return !!f||!!(a&&a.getClientRects().length)},null,{timeout:45000});
 if(!await frame.isVisible()){await shell.waitFor({state:'visible'});return false}
 const child=page.frameLocator('iframe[title="Siderveil rehearsal or activity"]');
 const practice=child.locator('#home-practice'),archive=child.locator('#spatial-primary-archive');
 const touch=await page.evaluate(()=>navigator.maxTouchPoints>0),act=l=>touch?l.tap():l.click();
 if(!await archive.isVisible()){await practice.waitFor();await act(practice)}
 await archive.waitFor();await act(archive);
 await page.getByRole('button',{name:'Return to Practice',exact:true}).waitFor();
 assert(await shell.isVisible(),'Legacy Archive did not reveal actual old shell');
 assert(!await frame.isVisible(),'Spatial Home remained visible after Legacy Archive');
 return true;
}
export async function gotoLegacyArchive(page,...args){const r=await page.goto(...args);await enterLegacyArchive(page);return r}
export async function reloadLegacyArchive(page,...args){const r=await page.reload(...args);await enterLegacyArchive(page);return r}

export async function waitLegacyArchiveHome(page,root){const expected=new URL(root),base=new URL('./',expected);await page.waitForURL(u=>u.origin===base.origin&&!u.search&&(u.pathname===base.pathname||u.pathname===new URL('index.html',base).pathname));return enterLegacyArchive(page)}
