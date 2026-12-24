import {archiveFailedAttempts,totalAttempts,validArchivedAttempts} from './failed-attempt-history.mjs';
import * as pilot from './expedition.mjs';
import * as base from './expedition-battle.mjs';
import * as dual from './expedition-dual-battle.mjs';
import * as micro from './expedition-dual-micro-battle.mjs';
import {DOCTRINE_TREE} from './doctrines.mjs';
const clone=x=>JSON.parse(JSON.stringify(x)),freeze=x=>{if(x&&typeof x==='object'){for(const v of Object.values(x))freeze(v);Object.freeze(x)}return x};
const tiers=['learning','standard','expert'],policies=['expansion','defensive','cut'];
const seedFor=(seed,id)=>{let n=seed>>>0;for(const c of id)n=Math.imul(n^c.charCodeAt(0),16777619);return n>>>0};
const validSeed=n=>Number.isSafeInteger(n)&&n>=0&&n<=0xffffffff;
const bad=reason=>({ok:false,reason});
// Only the actual human faction may issue operation orders; AI replay remains internal.
const playerOrders=battle=>battle.commands.every(c=>c.origin!=='player'||c.owner===battle.map.player);
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const relevant=(id,m)=>{const d=DOCTRINE_TREE.find(d=>d.id===id);return !!d&&!!m&&(!d.requiresRole||m.nodes.some(n=>n.type===d.requiresRole))};
const interp=(m,rule)=>{const split=m.objective.kind==='commit'&&m.objective.siteGoals;const original=split?dual:base;if(rule===undefined||rule===original.RULES)return original;if(split&&rule===micro.RULES)return micro;throw TypeError('unsupported explicit front interpreter')};
// Non-security identity fingerprint; restore also compares exact full authored map/config.
const mapPin=(m,rule)=>{let h=14695981039346656037n;for(const c of JSON.stringify(m)){h=BigInt.asUintN(64,(h^BigInt(c.charCodeAt(0)))*1099511628211n)}return {id:m.id,rules:interp(m,rule).RULES,identity:h.toString(16).padStart(16,'0')}};
export function createExpeditionSeries({operations=[],maps=[],layouts={}}={}){
 const registry=freeze(clone(operations)),mapList=freeze(clone(maps)),get=id=>registry.find(e=>e.id===id),getMap=id=>mapList.find(m=>m.id===id),isPilot=id=>pilot.EXPEDITIONS.some(e=>e.id===id);
 if(new Set(registry.map(e=>e.id)).size!==registry.length||new Set(mapList.map(m=>m.id)).size!==mapList.length)throw TypeError('duplicate expedition registry id');
 for(const e of registry){
  if(isPilot(e.id)||typeof e.id!=='string'||!Number.isSafeInteger(e.revision)||e.revision<1||e.rankedSeed!==undefined&&!validSeed(e.rankedSeed)||!Array.isArray(e.fronts)||e.fronts.length<2||new Set(e.fronts).size!==e.fronts.length||!e.fronts.every(id=>getMap(id))||!Array.isArray(e.rivals)||e.rivals.length!==e.fronts.length||e.frontRules!==undefined&&(!Array.isArray(e.frontRules)||e.frontRules.length!==e.fronts.length||e.frontRules.some(r=>typeof r!=='string')))throw TypeError('invalid expedition registry');
  for(const [i,id] of e.fronts.entries()){
   const m=getMap(id),r=e.rivals[i],enemies=m.factions.filter(o=>o!==m.player).sort();
   if(!r||!same(Object.keys(r).sort(),enemies)||!enemies.every(o=>relevant(r[o].doctrine,m)&&policies.includes(r[o].policy)))throw TypeError('unavailable or invalid authored rival');
   interp(m,e.frontRules?.[i]).init(m,{ai:Object.fromEntries(m.factions.map(o=>[o,false]))}); // validate actual map rules
  }
 }
 const EXPEDITIONS=freeze([...pilot.EXPEDITIONS,...registry.map(e=>({...e,frontPins:e.fronts.map((id,i)=>mapPin(getMap(id),e.frontRules?.[i]))}))]);
 const allLayouts=freeze({...pilot.layouts,...clone(layouts)});
 function availableOperationDoctrines(id=pilot.EXPEDITIONS[0].id){
  if(isPilot(id))return pilot.availableOperationDoctrines(id);const e=get(id);if(!e)return [];
  return DOCTRINE_TREE.map(d=>{const missingFronts=e.fronts.filter(id=>!relevant(d.id,getMap(id)));return {...d,available:!missingFronts.length,missingFronts}})
 }
 function engine(s){const e=get(s.id),m=getMap(e?.fronts[s.frontIndex]);if(!m)throw TypeError('unknown expedition front');return interp(m,e.frontRules?.[s.frontIndex])}
 function createFront(s,index){
  const e=get(s.id),m=getMap(e.fronts[index]),player=m.player,r=e.rivals[index],doctrines={[player]:s.doctrine},ai={};
  for(const [owner,p]of Object.entries(r)){doctrines[owner]=p.doctrine;ai[owner]={policy:s.rivalPolicy??p.policy}}
  if(s.playerPolicy)ai[player]={policy:s.playerPolicy};
  return interp(m,e.frontRules?.[index]).init(m,{difficulty:s.tier,seed:seedFor(s.seed,m.id),doctrines,ai,maxTicks:18000,allowEliminatedSurrender:s.playerPolicy===null});
 }
 function initOperation(id=pilot.EXPEDITIONS[0].id,opts={}){
  if(isPilot(id))return pilot.initOperation(id,opts);const e=get(id);if(!e)throw TypeError('unknown expedition');
  const {tier='standard',seed=e.rankedSeed??1,doctrine='basic',rivalPolicy=null,playerPolicy=null}=opts;
  if(!tiers.includes(tier)||!validSeed(seed)||!availableOperationDoctrines(id).find(d=>d.id===doctrine)?.available||rivalPolicy!==null&&!policies.includes(rivalPolicy)||playerPolicy!==null&&!policies.includes(playerPolicy))throw TypeError('invalid expedition options');
  const s={schema:1,kind:'expedition',id,revision:e.revision,tier,seed,doctrine,rivalPolicy,playerPolicy,frontIndex:0,phase:'battle',frontPin:mapPin(getMap(e.fronts[0]),e.frontRules?.[0]),front:null,receipts:[],attempts:[],result:null};
  s.front=createFront(s,0);return s;
 }
 function status(s){
  if(s.phase!=='battle'||!s.front.result)return;const b=engine(s),win=s.front.result.winner===s.front.map.player;
  const receipt={frontId:s.front.map.id,frontIndex:s.frontIndex,frontPin:clone(s.frontPin),result:clone(s.front.result),report:b.endReport(s.front),battle:b.serialize(s.front)};
  if(!win){s.attempts.push(receipt);s.phase='defeated';return}
  s.receipts.push(receipt);
  if(s.frontIndex+1===get(s.id).fronts.length){s.phase='complete';s.result={winner:s.front.map.player,fronts:s.receipts.length,ticks:s.receipts.reduce((n,r)=>n+r.result.tick,0)}}else s.phase='between';
 }
 function operationView(s){
  if(isPilot(s.id))return pilot.operationView(s);
  const e=get(s.id),b=engine(s);return {id:s.id,revision:s.revision,title:e.title,tier:s.tier,frontIndex:s.frontIndex,frontCount:e.fronts.length,front:{...b.view(s.front),doctrines:{...s.front.config.doctrines}},receipts:s.receipts.map(({battle,...r})=>clone(r)),attempts:totalAttempts(s),result:s.result?clone(s.result):null,phase:s.phase,carry:null};
 }
 const quoteTransfer=(s,...args)=>isPilot(s.id)?pilot.quoteTransfer(s,...args):s.phase==='battle'&&args[0]===s.front.map.player?engine(s).quoteTransfer(s.front,...args):bad(s.phase==='battle'?'front-or-owner':'front-not-active');
 const quoteObjectiveOrder=(s,...args)=>isPilot(s.id)?pilot.quoteObjectiveOrder(s,...args):s.phase==='battle'&&args[0]===s.front.map.player?engine(s).quoteCommit(s.front,...args):bad(s.phase==='battle'?'front-or-owner':'front-not-active');
 const legalOrders=(s,...args)=>isPilot(s.id)?pilot.legalOrders(s,...args):s.phase==='battle'&&args[0]===s.front.map.player?engine(s).legalOrders(s.front,...args):[];
 const legalObjectiveOrders=(s,...args)=>isPilot(s.id)?pilot.legalObjectiveOrders(s,...args):s.phase==='battle'&&args[0]===s.front.map.player?engine(s).legalObjectiveOrders(s.front,...args):[];
 function submit(s,c){if(isPilot(s.id))return pilot.submit(s,c);if(s.phase!=='battle')return bad('front-not-active');if(c?.owner!==s.front.map.player)return bad('front-or-owner');const q=engine(s).submit(s.front,c);status(s);return q}
 function step(s,ticks=1){if(isPilot(s.id))return pilot.step(s,ticks);if(s.phase==='battle'){engine(s).step(s.front,ticks);status(s)}return s}
 function advanceFront(s){if(isPilot(s.id))return pilot.advanceFront(s);if(s.phase!=='between')return bad('front-not-completed');s.frontIndex++;s.frontPin=mapPin(getMap(get(s.id).fronts[s.frontIndex]),get(s.id).frontRules?.[s.frontIndex]);s.front=createFront(s,s.frontIndex);s.phase='battle';return {ok:true}}
 function retryFront(s){if(isPilot(s.id))return pilot.retryFront(s);if(s.phase!=='defeated')return bad('front-not-defeated');archiveFailedAttempts(s);s.front=createFront(s,s.frontIndex);s.phase='battle';return {ok:true}}
 const serializeOperation=s=>isPilot(s.id)?pilot.serializeOperation(s):JSON.stringify(s);
 function restoreOperation(input){
  try{
   const s=typeof input==='string'?JSON.parse(input):clone(input);if(isPilot(s.id))return pilot.restoreOperation(input);
   const e=get(s.id);if(!e||s.kind!=='expedition'||s.schema!==1||s.revision!==e.revision||!Number.isSafeInteger(s.frontIndex)||s.frontIndex<0||s.frontIndex>=e.fronts.length||!Array.isArray(s.receipts)||!Array.isArray(s.attempts)||!validArchivedAttempts(s)||!['battle','between','complete','defeated'].includes(s.phase))return null;
   const fresh=initOperation(s.id,s),expected=['between','complete'].includes(s.phase)?s.frontIndex+1:s.frontIndex;if(s.receipts.length!==expected)return null;
   const audit=(r,i,winner)=>{if(r.frontIndex!==i||r.frontId!==e.fronts[i]||!same(r.frontPin,mapPin(getMap(e.fronts[i]),e.frontRules?.[i])))return false;const initial=createFront(fresh,i),b=interp(initial.map,e.frontRules?.[i]),restored=b.restore(r.battle);
    return !!restored&&playerOrders(restored)&&same(restored.map,initial.map)&&same(restored.config,initial.config)&&!!restored.result&&(restored.result.winner===restored.map.player)===winner&&same(restored.result,r.result)&&same(b.endReport(restored),r.report)};
   if(!s.receipts.every((r,i)=>audit(r,i,true))||!s.attempts.every((r,i)=>Number.isSafeInteger(r.frontIndex)&&r.frontIndex>=0&&r.frontIndex<=s.frontIndex&&(!i||r.frontIndex>=s.attempts[i-1].frontIndex)&&audit(r,r.frontIndex,false)))return null;
   const origin=createFront(fresh,s.frontIndex),b=interp(origin.map,e.frontRules?.[s.frontIndex]),current=b.restore(s.front);if(!same(s.frontPin,mapPin(origin.map,e.frontRules?.[s.frontIndex])))return null;if(!current||!playerOrders(current)||!same(current.map,origin.map)||!same(current.config,origin.config))return null;
   if(s.phase==='battle'&&current.result)return null;
   if(s.phase==='defeated'&&(!current.result||current.result.winner===current.map.player||s.attempts.at(-1)?.battle!==b.serialize(current)))return null;
   if(['between','complete'].includes(s.phase)&&s.receipts.at(-1).battle!==b.serialize(current))return null;
   const terminal=s.phase==='complete'?{winner:current.map.player,fronts:e.fronts.length,ticks:s.receipts.reduce((n,r)=>n+r.result.tick,0)}:null;
   if(!same(s.result,terminal)||(s.phase==='complete')!==(s.receipts.length===e.fronts.length))return null;return s
  }catch{return null}
 }
 return Object.freeze({EXPEDITIONS,layouts:allLayouts,initOperation,operationView,availableOperationDoctrines,quoteTransfer,quoteObjectiveOrder,legalOrders,legalObjectiveOrders,submit,step,advanceFront,retryFront,serializeOperation,restoreOperation});
}
