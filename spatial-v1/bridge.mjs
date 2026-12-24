import {makeAudio} from '../src/audio.mjs';
import {returnToAudioParent,primaryParentAction} from '../src/persistent-route.mjs';
// Private nested preview only. Same parent application scope/manifest; no second worker/cache.
const link=document.querySelector('#return-siderveil'),status=document.querySelector('#private-offline-status');
const primary=primaryParentAction('info');if(primary){
 document.documentElement.dataset.spatialPrimary='yes';link.hidden=true;
 const row=document.createElement('div');row.className='spatial-primary-secondary';row.setAttribute('aria-label','App preferences');
 for(const [kind,label] of [['settings','Settings'],['install','Download / install']]){const b=document.createElement('button');b.id='spatial-primary-'+kind;b.textContent=label;if(kind==='install'&&primary.installed){b.textContent='Installed';b.disabled=true}b.addEventListener('click',()=>primaryParentAction(kind));row.append(b)}
 document.querySelector('#home-main').append(row);
 const syncInstallation=()=>{const current=primaryParentAction('info'),button=document.querySelector('#spatial-primary-install');if(current&&button){button.textContent=current.installed?'Installed':'Download / install';button.disabled=!!current.installed;}};
 window.addEventListener('siderveil-primary-installation-change',syncInstallation);window.addEventListener('pageshow',syncInstallation);
 const archive=document.createElement('button');archive.id='spatial-primary-archive';archive.className='secondary-route';archive.textContent='Legacy Archive';archive.addEventListener('click',()=>primaryParentAction('archive'));document.querySelector('#home-practice-page .practice-secondary').append(archive);
 const audio=makeAudio(),trusted=e=>{if(e.isTrusted&&(e.type!=='pointerdown'||e.pointerType!=='touch'))audio.unlock()};for(const ev of ['pointerdown','pointerup','click','keydown'])document.addEventListener(ev,trusted,{capture:true,passive:true});
}
link?.addEventListener('click',e=>{const resumable=document.querySelector('#home-resume-current');if(resumable&&!resumable.hidden&&!window.confirm('Return to SIDERVEIL home? Unsaved rehearsal progress will not be retained. Save your rehearsal first if needed.')){e.preventDefault();return}if(returnToAudioParent())e.preventDefault();});
if('serviceWorker' in navigator){try{const reg=await navigator.serviceWorker.register('../sw.js',{scope:'../'});const note=()=>{status.textContent=reg.waiting?'Update ready. Close and reopen SIDERVEIL to apply.':reg.active?.state==='activated'?'Offline ready':reg.installing?'Preparing offline play. Keep this tab online.':'Offline setup unavailable.';};const track=worker=>worker?.addEventListener('statechange',note);track(reg.installing);track(reg.waiting);track(reg.active);reg.addEventListener('updatefound',()=>{track(reg.installing);note()});navigator.serviceWorker.addEventListener('controllerchange',note);note();}catch{status.textContent='Offline setup unavailable. Online preview still works.';}}else status.textContent='Offline install unavailable in this browser.';
