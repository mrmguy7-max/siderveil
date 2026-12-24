import {archiveFailedAttempts,totalAttempts,validArchivedAttempts} from './failed-attempt-history.mjs';
import * as base from './expedition-battle.mjs';
import * as dual from './expedition-dual-battle.mjs';
import * as micro from './expedition-dual-micro-battle.mjs';
import {DOCTRINE_TREE} from './doctrines.mjs';
const clone=x=>JSON.parse(JSON.stringify(x)),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const freeze=x=>{if(x&&typeof x==='object'){for(const v of Object.values(x))freeze(v);Object.freeze(x)}return x};
const bad=reason=>({ok:false,reason}),assert=(ok,reason)=>{if(!ok)throw TypeError(reason)};
const tiers=['learning','standard','expert'],policies=['expansion','defensive','cut'],modes=['ranked','practice'];
const validSeed=n=>Number.isSafeInteger(n)&&n>=0&&n<=0xffffffff;
const idok=x=>typeof x==='string'&&/^[a-z][a-z0-9-]{0,59}$/.test(x);
const seedFor=(seed,id)=>{let h=seed>>>0;for(const c of id)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const fingerprint=data=>{let h=14695981039346656037n;for(const c of JSON.stringify(data))h=BigInt.asUintN(64,(h^BigInt(c.charCodeAt(0)))*1099511628211n);return h.toString(16).padStart(16,'0')};
const keys=(x,a)=>x&&typeof x==='object'&&!Array.isArray(x)&&same(Object.keys(x).sort(),[...a].sort());
const relevant=(id,m)=>{const d=DOCTRINE_TREE.find(d=>d.id===id);return !!d&&(!d.requiresRole||m.nodes.some(n=>n.type===d.requiresRole))};
function interpreter(m,rule){
 const split=m.objective.kind==='commit'&&m.objective.siteGoals;
 if(!split&&rule===base.RULES)return base;
 if(split&&rule===dual.RULES)return dual;
 if(split&&rule===micro.RULES)return micro;
 throw TypeError('unsupported authored interpreter');
}
const allFronts=r=>[r.opening,r.follow,r.capstones.signature,r.capstones.fallback];
const stateKeys=['schema','kind','id','revision','routeId','mode','tier','seed','doctrine','runPin','frontIndex','phase','capstoneVariant','frontPin','front','receipts','attempts','archivedAttemptCount','result'];
const receiptKeys=['runPin','frontId','frontIndex','frontPin','result','report','battle'];
export function createConclaveSeries({operations=[],maps=[],layouts={}}={}){
 const registry=freeze(clone(operations)),mapList=freeze(clone(maps)),allLayouts=freeze(clone(layouts));
 const get=id=>registry.find(e=>e.id===id),getMap=id=>mapList.find(m=>m.id===id),route=(id,r)=>get(id)?.routes.find(x=>x.id===r);
 assert(new Set(registry.map(e=>e.id)).size===registry.length&&new Set(mapList.map(m=>m.id)).size===mapList.length,'duplicate registry id');
 const pin=f=>({id:f.mapId,rules:f.rules,identity:fingerprint(getMap(f.mapId))});
 for(const e of registry){
  assert(idok(e.id)&&typeof e.title==='string'&&Number.isSafeInteger(e.revision)&&e.revision>=1&&validSeed(e.rankedSeed)&&Array.isArray(e.routes)&&e.routes.length===2&&new Set(e.routes.map(r=>r.id)).size===2,'invalid operation');
  for(const r of e.routes){
   assert(idok(r.id)&&typeof r.title==='string'&&typeof r.disclosedConsequence==='string'&&r.disclosedConsequence.length>0&&keys(r.capstones,['signature','fallback']),'invalid route');
   const fs=allFronts(r);assert(fs.every(f=>keys(f,['mapId','rules','rivals']))&&new Set(fs.map(f=>f.mapId)).size===4,'invalid route fronts');
   for(const f of fs){
    const m=getMap(f.mapId);assert(m&&m.player===getMap(r.opening.mapId)?.player,'invalid route map/player');
    const enemies=m.factions.filter(o=>o!==m.player);assert(keys(f.rivals,enemies)&&enemies.every(o=>keys(f.rivals[o],['doctrine','policy'])&&relevant(f.rivals[o].doctrine,m)&&policies.includes(f.rivals[o].policy)),'invalid rival');
    interpreter(m,f.rules).init(m,{ai:Object.fromEntries(m.factions.map(o=>[o,false]))});
   }
   assert(['circuit','commit','hold'].includes(r.signatureReason)&&getMap(r.opening.mapId).objective.kind===r.signatureReason,'invalid signature reason');
  }
 }
 const CONCLAVES=freeze(registry.map(e=>({...e,routes:e.routes.map(r=>({...r,frontPins:allFronts(r).map(pin)}))})));
 function availableRouteDoctrines(id,routeId){
  const r=route(id,routeId);if(!r)return [];
  return DOCTRINE_TREE.map(d=>{const missingFronts=allFronts(r).filter(f=>!relevant(d.id,getMap(f.mapId))).map(f=>f.mapId);return {...clone(d),available:!missingFronts.length,missingFronts}})
 }
 const runPin=s=>fingerprint({id:s.id,revision:s.revision,routeId:s.routeId,mode:s.mode,tier:s.tier,seed:s.seed,doctrine:s.doctrine});
 function descriptor(s,index=s.frontIndex,variant=s.capstoneVariant){
  const r=route(s.id,s.routeId);assert(r,'unknown route');
  if(index===0)return r.opening;if(index===1)return r.follow;
  assert(index===2&&['signature','fallback'].includes(variant),'unknown capstone');return r.capstones[variant]
 }
 function engine(s,index=s.frontIndex,variant=s.capstoneVariant){const f=descriptor(s,index,variant);return interpreter(getMap(f.mapId),f.rules)}
 function createFront(s,index=s.frontIndex,variant=s.capstoneVariant){
  const f=descriptor(s,index,variant),m=getMap(f.mapId),doctrines={[m.player]:s.doctrine},ai={};
  for(const [owner,r]of Object.entries(f.rivals)){doctrines[owner]=r.doctrine;ai[owner]={policy:r.policy}}
  return interpreter(m,f.rules).init(m,{difficulty:s.tier,seed:seedFor(s.seed,m.id),doctrines,ai,maxTicks:18000,allowEliminatedSurrender:true})
 }
 function initOperation(id,opts={}){
  const e=get(id);assert(e&&opts&&typeof opts==='object'&&!Array.isArray(opts)&&Object.keys(opts).every(k=>['routeId','tier','seed','doctrine','mode'].includes(k)),'invalid operation/options');
  const {routeId,tier='standard',seed=e.rankedSeed,doctrine='basic',mode='ranked'}=opts;
  assert(route(id,routeId)&&tiers.includes(tier)&&modes.includes(mode)&&validSeed(seed)&&(mode==='practice'||seed===e.rankedSeed)&&availableRouteDoctrines(id,routeId).find(d=>d.id===doctrine)?.available,'invalid route/options');
  const s={schema:1,kind:'conclave',id,revision:e.revision,routeId,mode,tier,seed,doctrine,runPin:null,frontIndex:0,phase:'battle',capstoneVariant:null,frontPin:null,front:null,receipts:[],attempts:[],result:null};
  s.runPin=runPin(s);s.frontPin=pin(descriptor(s));s.front=createFront(s);return s
 }
 const complete=s=>({winner:s.front.map.player,fronts:3,ticks:s.receipts.reduce((n,r)=>n+r.result.tick,0),routeId:s.routeId,signatureEarned:s.capstoneVariant==='signature',capstoneId:s.front.map.id,rankedEligible:s.mode==='ranked'});
 const variantFor=(s,result)=>result.reason===route(s.id,s.routeId).signatureReason?'signature':'fallback';
 function status(s){
  if(s.phase!=='battle'||!s.front.result)return;
  const b=engine(s),receipt={runPin:s.runPin,frontId:s.front.map.id,frontIndex:s.frontIndex,frontPin:clone(s.frontPin),result:clone(s.front.result),report:b.endReport(s.front),battle:b.serialize(s.front)};
  if(s.front.result.winner!==s.front.map.player){s.attempts.push(receipt);s.phase='defeated';return}
  s.receipts.push(receipt);if(s.frontIndex===0)s.capstoneVariant=variantFor(s,s.front.result);
  if(s.frontIndex===2){s.phase='complete';s.result=complete(s)}else s.phase='between'
 }
 function operationView(s){
  const e=get(s.id),r=route(s.id,s.routeId),b=engine(s);
  return {id:s.id,revision:s.revision,title:e.title,routeId:s.routeId,mode:s.mode,tier:s.tier,route:clone(r),routes:clone(e.routes),frontIndex:s.frontIndex,frontCount:3,front:{...b.view(s.front),doctrines:{...s.front.config.doctrines}},capstoneVariant:s.capstoneVariant,receipts:s.receipts.map(({battle,...x})=>clone(x)),attempts:totalAttempts(s),phase:s.phase,result:s.result?clone(s.result):null,carry:null}
 }
 const activeOwn=(s,o)=>s.phase==='battle'&&o===s.front.map.player;
 const quoteTransfer=(s,o,...args)=>activeOwn(s,o)?engine(s).quoteTransfer(s.front,o,...args):bad('front-or-owner');
 const quoteObjectiveOrder=(s,o,...args)=>activeOwn(s,o)?engine(s).quoteCommit(s.front,o,...args):bad('front-or-owner');
 const legalOrders=(s,o,...args)=>activeOwn(s,o)?engine(s).legalOrders(s.front,o,...args):[];
 const legalObjectiveOrders=(s,o,...args)=>activeOwn(s,o)?engine(s).legalObjectiveOrders(s.front,o,...args):[];
 function submit(s,c){if(!activeOwn(s,c?.owner))return bad('front-or-owner');const q=engine(s).submit(s.front,c);status(s);return q}
 function step(s,ticks=1){if(s.phase==='battle'){engine(s).step(s.front,ticks);status(s)}return s}
 function advanceFront(s){if(s.phase!=='between'||s.frontIndex>=2)return bad('front-not-completed');s.frontIndex++;s.frontPin=pin(descriptor(s));s.front=createFront(s);s.phase='battle';return {ok:true}}
 function retryFront(s){if(s.phase!=='defeated')return bad('front-not-defeated');archiveFailedAttempts(s);s.front=createFront(s);s.phase='battle';return {ok:true}}
 const serializeOperation=s=>JSON.stringify(s);
 function restoreOperation(input){
  try{
   const s=typeof input==='string'?JSON.parse(input):clone(input),e=get(s?.id);
   assert(keys(s,Object.hasOwn(s??{},'archivedAttemptCount')?stateKeys:stateKeys.filter(k=>k!=='archivedAttemptCount'))&&e&&s.kind==='conclave'&&s.schema===1&&s.revision===e.revision&&Number.isSafeInteger(s.frontIndex)&&s.frontIndex>=0&&s.frontIndex<=2&&Array.isArray(s.receipts)&&Array.isArray(s.attempts)&&validArchivedAttempts(s)&&['battle','between','complete','defeated'].includes(s.phase),'bad state');
   const fresh=initOperation(s.id,{routeId:s.routeId,tier:s.tier,seed:s.seed,doctrine:s.doctrine,mode:s.mode});
   assert(same(s.runPin,fresh.runPin),'run identity');
   const expected=['between','complete'].includes(s.phase)?s.frontIndex+1:s.frontIndex;assert(s.receipts.length===expected,'receipt count');
   function audit(r,i,winner){
    if(!keys(r,receiptKeys)||r.runPin!==fresh.runPin||r.frontIndex!==i)return false;
    const f=descriptor(fresh,i),initial=createFront(fresh,i),b=engine(fresh,i),restored=b.restore(r.battle);
    return r.frontId===f.mapId&&same(r.frontPin,pin(f))&&!!restored&&same(restored.map,initial.map)&&same(restored.config,initial.config)&&!!restored.result&&(restored.result.winner===restored.map.player)===winner&&restored.commands.filter(c=>c.origin==='player').every(c=>c.owner===restored.map.player)&&same(restored.result,r.result)&&same(b.endReport(restored),r.report)
   }
   for(let i=0;i<s.receipts.length;i++){assert(audit(s.receipts[i],i,true),'receipt invalid');if(i===0)fresh.capstoneVariant=variantFor(fresh,s.receipts[i].result)}
   assert(s.capstoneVariant===fresh.capstoneVariant,'capstone provenance');
   assert(s.attempts.every((r,i)=>Number.isSafeInteger(r.frontIndex)&&r.frontIndex>=0&&r.frontIndex<=s.frontIndex&&(!i||r.frontIndex>=s.attempts[i-1].frontIndex)&&audit(r,r.frontIndex,false)),'attempt invalid');
   const f=descriptor(fresh,s.frontIndex),initial=createFront(fresh,s.frontIndex),b=engine(fresh,s.frontIndex),current=b.restore(s.front);
   assert(same(s.frontPin,pin(f))&&current&&same(current.map,initial.map)&&same(current.config,initial.config)&&current.commands.filter(c=>c.origin==='player').every(c=>c.owner===current.map.player),'front custody');
   assert(s.phase!=='battle'||!current.result,'active terminal');
   assert(s.phase!=='defeated'||current.result&&current.result.winner!==current.map.player&&s.attempts.at(-1)?.battle===b.serialize(current),'defeat custody');
   assert(!['between','complete'].includes(s.phase)||s.receipts.at(-1)?.battle===b.serialize(current),'terminal custody');
   assert((s.phase==='complete')===(s.receipts.length===3)&&same(s.result,s.phase==='complete'?complete(s):null),'result custody');
   assert(s.phase!=='between'||s.frontIndex<2,'invalid between');return s
  }catch{return null}
 }
 return Object.freeze({CONCLAVES,layouts:allLayouts,availableRouteDoctrines,initOperation,operationView,quoteTransfer,quoteObjectiveOrder,legalOrders,legalObjectiveOrders,submit,step,advanceFront,retryFront,serializeOperation,restoreOperation})
}
