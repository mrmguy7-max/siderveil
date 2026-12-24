import {DOCTRINE_TREE} from './doctrines.mjs';
const ids=DOCTRINE_TREE.map(d=>d.id),overlaps=[['echo-root','logistics'],['logistics','open-crucible']];
const sorted=x=>[...x].sort();
export function normalizeLoadout(loadout,map){
 let normalized;
 if(typeof loadout==='string'&&ids.includes(loadout))normalized=loadout;
 else if(Array.isArray(loadout)&&loadout.length===2&&loadout.every(d=>ids.includes(d)&&d!=='basic')&&new Set(loadout).size===2){
  normalized=sorted(loadout);if(overlaps.some(pair=>JSON.stringify(pair)===JSON.stringify(normalized)))throw TypeError('overlapping doctrine domains')
 }else throw TypeError('invalid doctrine loadout');
 if(map&&[normalized].flat().some(id=>{const role=DOCTRINE_TREE.find(d=>d.id===id).requiresRole;return role&&!map.nodes.some(n=>n.type===role)}))throw TypeError('unavailable doctrine role');
 return normalized
}
const effectsCache=new Map();
export function loadoutEffects(loadout){
 const key=typeof loadout==='string'&&ids.includes(loadout)?loadout:Array.isArray(loadout)&&loadout.length===2&&loadout.every(id=>typeof id==='string'&&ids.includes(id))?loadout.join('|'):null;if(key!==null&&effectsCache.has(key))return effectsCache.get(key);
 const d=normalizeLoadout(loadout),list=[d].flat(),weight=Array.isArray(d)?50:100;
 // Signed nearest integer, ties away from zero. All other deltas are integers.
 const half=n=>Math.sign(n)*Math.floor((Math.abs(n)*weight+50)/100),effect=(id,n)=>list.includes(id)?half(n):0;
 const result=Object.freeze({graceTicks:100+effect('logistics',60),isolatedBonus:effect('echo-root',10),connectedForgeRateDelta:effect('logistics',-135)+effect('open-crucible',150),coreCapDelta:effect('expansion',-10),forgeCapDelta:effect('open-crucible',-10),bastionRateDelta:effect('fortification',-150),bastionDefenseDelta:effect('fortification',150),vaultDefenseDelta:effect('deep-anchor',100),relayEtaPercent:85+effect('echo-root',10),vaultEtaPercent:100+effect('deep-anchor',10),neutralDefensePercent:100+effect('expansion',-10)});effectsCache.set(key,result);return result
}
export function availableLoadouts(map){
 const out=[];for(const id of ids)try{out.push(normalizeLoadout(id,map))}catch{}
 for(let i=1;i<ids.length;i++)for(let j=i+1;j<ids.length;j++)try{out.push(normalizeLoadout([ids[i],ids[j]],map))}catch{}
 return out
}
export function neutralCoefficient(s,owner,defense){return Math.round(defense*loadoutEffects(s.config.doctrines[owner]??'basic').neutralDefensePercent/100)}
