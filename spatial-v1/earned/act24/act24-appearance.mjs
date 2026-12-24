import {createAppearanceStore,COSMETIC_KEY,MATERIALS,previewMaterial} from '../../cosmetic-mastery.mjs';
import {authorityPlan} from './act24-authority.mjs';
const plan=authorityPlan(),slotOK=n=>[1,2,3].includes(n),key=n=>COSMETIC_KEY+'.act24.'+n;
const unavailable=()=>({authorityConnected:false,bestStars:null,selected:'default',materials:Object.entries(MATERIALS).map(([id,m])=>({id,title:m.title,stars:m.stars,unlocked:id==='default'}))});
export function createAct24Appearance({storage,currentSlot,readEntitlement}){
 const still=n=>slotOK(n)&&currentSlot()===n;
 async function bound(n){if(!still(n))return null;let e;try{e=await readEntitlement()}catch{return null;}if(!still(n)||!e||e.source!=='local-canonical-act24-candidate'||e.ranked!==false||e.planSha!==plan.sha||e.tier!==plan.tier||!Number.isSafeInteger(e.starsTotal)||e.starsTotal<0||e.starsTotal>72)return null;
 const namespace='spatial-act24-candidate:'+plan.sha+':'+n,scoped={getItem:k=>k===COSMETIC_KEY&&still(n)?storage.getItem(key(n)):null,setItem:(k,v)=>{if(k!==COSMETIC_KEY||!still(n))throw Error('Appearance slot changed');storage.setItem(key(n),v)}},store=createAppearanceStore(scoped,{namespace,readEntitlement:()=>still(n)?{namespace,bestStars:e.starsTotal,policy:'sum-best-map-difficulty'}:null});return store;}
 async function read(n){const s=await bound(n);return s&&still(n)?{...s.list(),selected:s.selected()}:unavailable();}
 async function select(n,id){const s=await bound(n);if(!s||!still(n))return {ok:false,reason:'mastery-authority-unavailable'};const r=s.select(id);return r.ok?{...r,view:{...s.list(),selected:s.selected()}}:r;}
 return Object.freeze({read,select,preview:previewMaterial});
}
