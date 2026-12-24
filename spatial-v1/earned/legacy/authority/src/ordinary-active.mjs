// Read-only active battle validation shared by controller and any custody UI.
import {init,restore,LEGACY_RULES,GLASS_RULES,adaptiveBattle} from './ordinary-battle-engine.mjs';
import {rebuildRewardTrace} from './reward-trace.mjs';
import {knownOrdinaryMap} from './ordinary-map-variants.mjs';
import {authoredMaps as campaignMaps,MAP_IDS as ids,TIERS as tiers,DOCTRINES as doctrines,isUnlocked,doctrineAvailable} from './progression.mjs';
export const seedFor=(map,diff,doc)=>Array.from(map+'|'+diff+'|'+doc).reduce((x,c)=>Math.imul(x^c.charCodeAt(0),16777619)>>>0,2166136261);
export const rankedOptions=(map,level,doc)=>({difficulty:level,seed:seedFor(map,level,doc),doctrines:{[campaignMaps[map].player]:doc},supplyPercent:70,allowEliminatedSurrender:true});
export function rankedAllowed(b,r){try{return b.rules===LEGACY_RULES&&knownOrdinaryMap(b.map,b.config.difficulty)&&isUnlocked(r,b.map.id,b.config.difficulty)&&doctrineAvailable(r,b.config.doctrines[b.map.player],false,b.map.id)&&JSON.stringify(b.config)===JSON.stringify(init(b.map,rankedOptions(b.map.id,b.config.difficulty,b.config.doctrines[b.map.player])).config)}catch{return false}}
function activeShape(a,kind,r){try{
 const b=restore(a.battle);if(!b||a.kind!==kind||!['ranked','practice'].includes(kind))return null;
 if(!(ids.includes(a.mapId)&&tiers.includes(a.difficulty)&&doctrines.some(d=>d.id===a.doctrine)&&b.map.id===a.mapId&&knownOrdinaryMap(b.map,b.config.difficulty)&&!b.result&&b.config.allowEliminatedSurrender===true&&b.config.difficulty===a.difficulty&&b.config.doctrines[b.map.player]===a.doctrine&&a.seed===b.config.seed&&typeof a.paused==='boolean'&&[1,2].includes(a.speed)))return null;
 if(b.rules===GLASS_RULES&&!(kind==='practice'&&a.practicePolicy==='adaptive-expansion'&&adaptiveBattle(b)))return null;
 if(b.rules===LEGACY_RULES&&a.practicePolicy==='adaptive-expansion')return null;
 if(kind==='ranked'&&!rankedAllowed(b,r))return null;
 return b;
 }catch{return null}}
export const validateActiveShape=(a,kind,r)=>!!activeShape(a,kind,r);
export function canonicalActiveBattle(a,kind,r){const battle=activeShape(a,kind,r);if(!battle)return null;try{return {battle,rewardTrace:rebuildRewardTrace(battle)}}catch{return null}}
