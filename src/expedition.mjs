import {archiveFailedAttempts,totalAttempts,validArchivedAttempts} from './failed-attempt-history.mjs';
import * as b from './expedition-battle.mjs';
import {maps,layouts} from './expedition-prototype.mjs';
import {DOCTRINE_TREE} from './doctrines.mjs';
export const EXPEDITIONS=Object.freeze([Object.freeze({id:'astral-foundry-proto',revision:4,title:'Astral Foundry: The Meridian Trial',fronts:Object.freeze(maps.map(m=>m.id)),rivals:Object.freeze(['echo-root','deep-anchor','expansion'])})]);
export {layouts};
const clone=x=>JSON.parse(JSON.stringify(x)),tiers=['learning','standard','expert'],policies=['expansion','defensive','cut'];
const byId=id=>EXPEDITIONS.find(o=>o.id===id);
const getMap=id=>maps.find(m=>m.id===id);
const relevant=(d,m)=>!!d&&!!m&&(!d.requiresRole||m.nodes.some(n=>n.type===d.requiresRole));
for(const e of EXPEDITIONS){if(e.fronts.length!==e.rivals.length||!e.fronts.every((id,i)=>relevant(DOCTRINE_TREE.find(d=>d.id===e.rivals[i]),getMap(id))))throw TypeError('rival doctrine unavailable for front')}
export function availableOperationDoctrines(id='astral-foundry-proto'){const e=byId(id);if(!e)return [];return DOCTRINE_TREE.map(d=>{const missingFronts=e.fronts.filter(id=>!relevant(d,getMap(id)));return {...d,available:!missingFronts.length,missingFronts}})}
const seedFor=(seed,id)=>{let n=seed>>>0;for(const c of id)n=Math.imul(n^c.charCodeAt(0),16777619);return n>>>0};
const validSeed=n=>Number.isSafeInteger(n)&&n>=0&&n<=0xffffffff;
function createFront(s,index){
 const exp=byId(s.id),map=getMap(exp.fronts[index]),rival=exp.rivals[index],player=map.player,enemy=map.factions[1];
 const options={difficulty:s.tier,seed:seedFor(s.seed,map.id),doctrines:{[player]:s.doctrine,[enemy]:rival},ai:{[enemy]:{policy:s.rivalPolicy}},maxTicks:18000,allowEliminatedSurrender:s.playerPolicy===null};
 if(s.playerPolicy)options.ai[player]={policy:s.playerPolicy};
 return b.init(map,options);
}
export function initOperation(id='astral-foundry-proto',opts={}){
 const exp=byId(id);if(!exp)throw TypeError('unknown expedition');
 const tier=opts.tier??'standard',seed=opts.seed??1,doctrine=opts.doctrine??'basic',rivalPolicy=opts.rivalPolicy??'expansion',playerPolicy=opts.playerPolicy??null;
 if(!tiers.includes(tier)||!validSeed(seed)||!b.doctrineNames.includes(doctrine)||!policies.includes(rivalPolicy)||playerPolicy!==null&&!policies.includes(playerPolicy))throw TypeError('invalid expedition options');
 if(!availableOperationDoctrines(id).find(d=>d.id===doctrine)?.available)throw TypeError('doctrine unavailable for front');
 const s={schema:1,kind:'expedition',id,revision:exp.revision,tier,seed,doctrine,rivalPolicy,playerPolicy,frontIndex:0,phase:'battle',front:null,receipts:[],attempts:[],result:null};
 s.front=createFront(s,0);return s;
}
function status(s){
 if(s.phase!=='battle'||!s.front.result)return;
 const win=s.front.result.winner===s.front.map.player;
 const receipt={frontId:s.front.map.id,frontIndex:s.frontIndex,result:clone(s.front.result),report:b.endReport(s.front),battle:b.serialize(s.front)};
 if(!win){s.attempts.push(receipt);s.phase='defeated';return}
 s.receipts.push(receipt);
 if(s.frontIndex+1===byId(s.id).fronts.length){s.phase='complete';s.result={winner:s.front.map.player,fronts:s.receipts.length,ticks:s.receipts.reduce((n,r)=>n+r.result.tick,0)}}
 else s.phase='between';
}
export function operationView(s){
 return {id:s.id,revision:s.revision,title:byId(s.id).title,tier:s.tier,frontIndex:s.frontIndex,frontCount:byId(s.id).fronts.length,front:{...b.view(s.front),doctrines:{...s.front.config.doctrines}},receipts:s.receipts.map(({battle,...r})=>clone(r)),attempts:totalAttempts(s),result:s.result?clone(s.result):null,phase:s.phase,carry:null};
}
const bad=reason=>({ok:false,reason});
// The raw battle simulator permits either faction for fixtures; operation orders and receipts are human-only.
const playerOrders=battle=>battle.commands.every(c=>c.origin!=='player'||c.owner===battle.map.player);
export function quoteTransfer(s,owner,source,target,pct){return s.phase==='battle'&&owner===s.front.map.player?b.quoteTransfer(s.front,owner,source,target,pct):bad(s.phase==='battle'?'front-or-owner':'front-not-active')}
export function quoteObjectiveOrder(s,owner,site,pct){return s.phase==='battle'&&owner===s.front.map.player?b.quoteCommit(s.front,owner,site,pct):bad(s.phase==='battle'?'front-or-owner':'front-not-active')}
export function legalOrders(s,owner){return s.phase==='battle'&&owner===s.front.map.player?b.legalOrders(s.front,owner):[]}
export function legalObjectiveOrders(s,owner){return s.phase==='battle'&&owner===s.front.map.player?b.legalObjectiveOrders(s.front,owner):[]}
export function submit(s,c){if(s.phase!=='battle')return bad('front-not-active');if(c?.owner!==s.front.map.player)return bad('front-or-owner');const q=b.submit(s.front,c);status(s);return q}
export function step(s,ticks=1){if(s.phase==='battle'){b.step(s.front,ticks);status(s)}return s}
export function advanceFront(s){if(s.phase!=='between')return bad('front-not-completed');s.frontIndex++;s.front=createFront(s,s.frontIndex);s.phase='battle';return {ok:true}}
export function retryFront(s){if(s.phase!=='defeated')return bad('front-not-defeated');archiveFailedAttempts(s);s.front=createFront(s,s.frontIndex);s.phase='battle';return {ok:true}}
export const serializeOperation=s=>JSON.stringify(s);
export function restoreOperation(input){
 try{
  const s=typeof input==='string'?JSON.parse(input):clone(input),exp=byId(s.id);
  if(!exp||s.kind!=='expedition'||s.schema!==1||s.revision!==exp.revision||!Number.isSafeInteger(s.frontIndex)||s.frontIndex<0||s.frontIndex>=exp.fronts.length||!Array.isArray(s.receipts)||!Array.isArray(s.attempts)||!validArchivedAttempts(s))return null;
  const fresh=initOperation(s.id,s);
  if(!['battle','between','complete','defeated'].includes(s.phase))return null;
  const expected=phase=>phase==='between'||phase==='complete'?s.frontIndex+1:s.frontIndex;
  if(s.receipts.length!==expected(s.phase))return null;
  const audit=(r,index,winner)=>{
   if(r.frontIndex!==index||r.frontId!==exp.fronts[index])return false;
   const restored=b.restore(r.battle),initial=createFront(fresh,index);if(!restored||!playerOrders(restored)||JSON.stringify(restored.map)!==JSON.stringify(initial.map)||JSON.stringify(restored.config)!==JSON.stringify(initial.config)||!restored.result)return false;
   return (restored.result.winner===restored.map.player)===winner&&JSON.stringify(restored.result)===JSON.stringify(r.result)&&JSON.stringify(b.endReport(restored))===JSON.stringify(r.report)
  };
  if(!s.receipts.every((r,i)=>audit(r,i,true))||!s.attempts.every((r,i)=>Number.isSafeInteger(r.frontIndex)&&r.frontIndex>=0&&r.frontIndex<=s.frontIndex&&(!i||r.frontIndex>=s.attempts[i-1].frontIndex)&&audit(r,r.frontIndex,false)))return null;
  const current=b.restore(s.front),origin=createFront(fresh,s.frontIndex);if(!current||!playerOrders(current)||JSON.stringify(current.map)!==JSON.stringify(origin.map)||JSON.stringify(current.config)!==JSON.stringify(origin.config))return null;
  if(s.phase==='battle'&&current.result)return null;
  if(s.phase==='defeated'&&(!current.result||current.result.winner===current.map.player||s.attempts.at(-1)?.battle!==b.serialize(current)))return null;
  if((s.phase==='between'||s.phase==='complete')&&s.receipts.at(-1).battle!==b.serialize(current))return null;
  const terminal=s.phase==='complete'?{winner:current.map.player,fronts:exp.fronts.length,ticks:s.receipts.reduce((n,r)=>n+r.result.tick,0)}:null;
  if(JSON.stringify(s.result)!==JSON.stringify(terminal)||(s.phase==='complete')!==(s.receipts.length===exp.fronts.length))return null;
  return s
 }catch{return null}
}
