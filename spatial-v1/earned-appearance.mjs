import {COSMETIC_KEY,createAppearanceStore,MATERIALS,previewMaterial} from './cosmetic-mastery.mjs';
import {MASTERY_PLAN} from './earned/mastery-authority.mjs';
const slotOK=n=>[1,2,3].includes(n);
export const appearanceSlotKey=n=>{if(!slotOK(n))throw Error('Invalid appearance slot');return COSMETIC_KEY+'.mastery.'+n;};
const unavailable=()=>({authorityConnected:false,bestStars:null,selected:'default',materials:Object.entries(MATERIALS).map(([id,m])=>({id,title:m.title,stars:m.stars,unlocked:id==='default'}))});
export function createEarnedAppearance({storage,currentSlot,readEntitlement}){
 const still=n=>slotOK(n)&&currentSlot()===n;
 async function bound(n){if(!still(n))return null;let e;try{e=await readEntitlement()}catch{return null}if(!still(n)||!e||e.source!=='local-canonical-mastery'||e.ranked!==false||e.planSha!==MASTERY_PLAN.sha||e.tier!==MASTERY_PLAN.tier||!Number.isSafeInteger(e.starsTotal)||e.starsTotal<0||e.starsTotal>3*MASTERY_PLAN.maps.length)return null;
  const namespace='spatial-mastery-v1:'+MASTERY_PLAN.sha+':'+n,scoped={getItem:k=>{if(k!==COSMETIC_KEY||!still(n))return null;return storage.getItem(appearanceSlotKey(n))},setItem:(k,v)=>{if(k!==COSMETIC_KEY||!still(n))throw Error('Appearance slot changed');storage.setItem(appearanceSlotKey(n),v)}};
  const store=createAppearanceStore(scoped,{namespace,readEntitlement:()=>still(n)?{namespace,bestStars:e.starsTotal,policy:'sum-best-map-difficulty'}:null});return {store,n};
 }
 async function read(n){const b=await bound(n);if(!b||!still(n))return unavailable();return {...b.store.list(),selected:b.store.selected()};}
 async function select(n,id){const b=await bound(n);if(!b||!still(n))return {ok:false,reason:'mastery-authority-unavailable'};const r=b.store.select(id);return r.ok?{...r,view:{...b.store.list(),selected:b.store.selected()}}:r;}
 return Object.freeze({read,select,preview:previewMaterial});
}
