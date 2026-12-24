import {linkedRegistry} from './linked-fronts.mjs';import {createZenithRegistry} from './spatial-zenith-chapter.mjs';
import {capstoneRegistry} from './spatial-capstone-fronts.mjs';
const cp=x=>JSON.parse(JSON.stringify(x));
export const TIER_FAMILIES=Object.freeze(['baseline','learning40','learning60','expert15','expertReserve','learningBase','learningWeak','expertStrong']);
export const LATER=[...linkedRegistry.catalogue.filter(m=>m.number>=7),...capstoneRegistry.catalogue.filter(m=>m.id.endsWith('-anchor')||m.id.endsWith('-passage'))];
export function tierSpec(base,family){
 const orig=LATER.find(m=>m.id===base);if(!orig||!TIER_FAMILIES.includes(family))throw Error('unknown-tier-probe');
 if(family==='baseline')return cp(orig);
 const s=cp(orig),prefix={learning40:'l40',learning60:'l60',expert15:'e15',expertReserve:'er6',learningBase:'lb',learningWeak:'lw8',expertStrong:'er12'}[family];
 s.id=prefix+'-'+base.replace('spatial-','');s.map.id=s.id;s.revision=1;
 // No changes to the player, combat values, geometry, supply or actual objective. Rival reserve is an authored starting condition.
 if(family==='learning40')s.rivalPolicy.cadence=40;
 if(family==='learning60')s.rivalPolicy.cadence=60;
 if(family==='expert15')s.rivalPolicy.cadence=15;
 if(['expertReserve','learningWeak','expertStrong'].includes(family)){s.rivalPolicy.cadence=20;const delta=family==='learningWeak'?-8:family==='expertStrong'?12:6;for(const n of s.map.sites)if(n.owner&&n.owner!==s.player&&n.type==='core')n.units+=delta;}
 s.tierCandidate={source:base,sourceRevision:orig.revision,tier:family.startsWith('learning')?'learning':'expert',variant:family,cadence:s.rivalPolicy.cadence,rivalCoreReserve:family==='expertReserve'?6:family==='expertStrong'?12:family==='learningWeak'?-8:0};
 return s;
}
export function tierRegistry(families=TIER_FAMILIES){return createZenithRegistry(LATER.flatMap(m=>families.map(f=>tierSpec(m.id,f))));}
