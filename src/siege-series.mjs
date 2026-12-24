import {archiveFailedAttempts,totalAttempts,validArchivedAttempts} from './failed-attempt-history.mjs';
import * as engine from './expedition-siege-battle.mjs';
import {DOCTRINE_TREE} from './doctrines.mjs';
const clone=x=>JSON.parse(JSON.stringify(x)),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const freeze=x=>{if(x&&typeof x==='object'){for(const v of Object.values(x))freeze(v);Object.freeze(x)}return x};
const assert=(ok,msg)=>{if(!ok)throw TypeError(msg)},bad=reason=>({ok:false,reason});
const tiers=['learning','standard','expert'],policies=['expansion','defensive','cut'];
const idok=x=>typeof x==='string'&&/^[a-z][a-z0-9-]{0,59}$/.test(x),validSeed=x=>Number.isSafeInteger(x)&&x>=0&&x<=0xffffffff;
const keys=(x,a)=>x&&typeof x==='object'&&!Array.isArray(x)&&same(Object.keys(x).sort(),[...a].sort());
const relevant=(id,m)=>{const d=DOCTRINE_TREE.find(x=>x.id===id);return !!d&&(!d.requiresRole||m.nodes.some(n=>n.type===d.requiresRole))};
const fingerprint=data=>{let h=14695981039346656037n;for(const c of JSON.stringify(data))h=BigInt.asUintN(64,(h^BigInt(c.charCodeAt(0)))*1099511628211n);return h.toString(16).padStart(16,'0')};
const stateKeys=['schema','kind','id','revision','mode','tier','seed','doctrine','runPin','mapPin','battle','phase','receipt','attempts','archivedAttemptCount','result'],receiptKeys=['runPin','mapPin','result','report','battle'];
export function createSiegeCatalog({entries=[],maps=[],layouts={}}={}){
 const registry=freeze(clone(entries)),mapList=freeze(clone(maps)),allLayouts=freeze(clone(layouts)),get=id=>registry.find(e=>e.id===id),getMap=id=>mapList.find(m=>m.id===id);
 assert(new Set(registry.map(e=>e.id)).size===registry.length&&new Set(mapList.map(m=>m.id)).size===mapList.length,'duplicate siege entry/map');
 const pin=e=>({id:e.mapId,rules:e.rules,identity:fingerprint(getMap(e.mapId))});
 for(const e of registry){
  assert(idok(e.id)&&typeof e.title==='string'&&Number.isSafeInteger(e.revision)&&e.revision>=1&&validSeed(e.rankedSeed)&&e.rules===engine.RULES&&typeof e.objective==='string'&&typeof e.mastery==='string','invalid siege entry');
  const m=getMap(e.mapId);assert(m&&m.gateMode==='earned'&&m.objective.kind==='relief','invalid siege map');
  const enemies=m.factions.filter(o=>o!==m.player);assert(keys(e.rivals,enemies)&&enemies.every(o=>keys(e.rivals[o],['doctrine','policy'])&&relevant(e.rivals[o].doctrine,m)&&policies.includes(e.rivals[o].policy)),'invalid siege rivals');
  engine.init(m,{ai:Object.fromEntries(m.factions.map(o=>[o,false]))});
 }
 const SIEGES=freeze(registry.map(e=>({...e,mapPin:pin(e)})));
 function availableSiegeDoctrines(id){const m=getMap(get(id)?.mapId);return m?DOCTRINE_TREE.map(d=>({...clone(d),available:relevant(d.id,m)})):[]}
 const runPin=s=>fingerprint({id:s.id,revision:s.revision,mode:s.mode,tier:s.tier,seed:s.seed,doctrine:s.doctrine});
 function createBattle(s){
  const e=get(s.id),m=getMap(e.mapId),doctrines={[m.player]:s.doctrine},ai={};for(const [o,r] of Object.entries(e.rivals)){doctrines[o]=r.doctrine;ai[o]={policy:r.policy}}
  return engine.init(m,{difficulty:s.tier,seed:s.seed,doctrines,ai,maxTicks:18000,allowEliminatedSurrender:true})
 }
 function initSiege(id,opts={}){
  const e=get(id);assert(e&&opts&&typeof opts==='object'&&!Array.isArray(opts)&&Object.keys(opts).every(k=>['mode','tier','seed','doctrine'].includes(k)),'invalid siege options');
  const {mode='ranked',tier='standard',seed=e.rankedSeed,doctrine='basic'}=opts;assert(['ranked','practice'].includes(mode)&&tiers.includes(tier)&&validSeed(seed)&&(mode==='practice'||seed===e.rankedSeed)&&availableSiegeDoctrines(id).find(d=>d.id===doctrine)?.available,'invalid siege selection');
  const s={schema:1,kind:'siege',id,revision:e.revision,mode,tier,seed,doctrine,runPin:null,mapPin:pin(e),battle:null,phase:'battle',receipt:null,attempts:[],result:null};s.runPin=runPin(s);s.battle=createBattle(s);return s
 }
 function derive(s,b){
  const r=b.result,ordinaryClear=r.winner===b.map.player;
  return {...clone(r),ordinaryClear,signatureEarned:ordinaryClear&&r.reason==='relief-roots'&&b.reliefOwner===b.map.player,rankedEligible:ordinaryClear&&s.mode==='ranked'}
 }
 const receiptFor=(s,b)=>({runPin:s.runPin,mapPin:clone(s.mapPin),result:derive(s,b),report:engine.endReport(b),battle:engine.serialize(b)});
 function status(s){
  if(s.phase!=='battle'||!s.battle.result)return;
  const r=receiptFor(s,s.battle);s.receipt=r;s.result=clone(r.result);
  if(r.result.ordinaryClear)s.phase='won';else{s.phase='defeated';s.attempts.push(r)}
 }
 function siegeView(s){const e=get(s.id);let receipt=null;if(s.receipt){const {battle,...r}=s.receipt;receipt=clone(r)}
  return {id:s.id,revision:s.revision,title:e.title,mode:s.mode,tier:s.tier,doctrine:s.doctrine,phase:s.phase,battle:{...engine.view(s.battle),doctrines:{...s.battle.config.doctrines}},result:s.result?clone(s.result):null,receipt,attempts:totalAttempts(s),objective:e.objective,mastery:e.mastery}
 }
 const active=(s,o)=>s.phase==='battle'&&o===s.battle.map.player;
 const quoteTransfer=(s,o,...args)=>active(s,o)?engine.quoteTransfer(s.battle,o,...args):bad('battle-or-owner');
 const legalOrders=(s,o,...args)=>active(s,o)?engine.legalOrders(s.battle,o,...args):[];
 function submit(s,c){if(!active(s,c?.owner))return bad('battle-or-owner');const q=engine.submit(s.battle,c);status(s);return q}
 function step(s,ticks=1){if(s.phase==='battle'){engine.step(s.battle,ticks);status(s)}return s}
 function retrySiege(s){if(s.phase!=='defeated')return bad('battle-not-defeated');archiveFailedAttempts(s);s.battle=createBattle(s);s.phase='battle';s.receipt=null;s.result=null;return {ok:true}}
 const serializeSiege=s=>JSON.stringify(s);
 function restoreSiege(input){
  try{
   const s=typeof input==='string'?JSON.parse(input):clone(input),e=get(s?.id);
   assert(keys(s,Object.hasOwn(s??{},'archivedAttemptCount')?stateKeys:stateKeys.filter(k=>k!=='archivedAttemptCount'))&&e&&s.kind==='siege'&&s.schema===1&&s.revision===e.revision&&['battle','won','defeated'].includes(s.phase)&&Array.isArray(s.attempts)&&validArchivedAttempts(s),'bad siege state');
   const fresh=initSiege(s.id,{mode:s.mode,tier:s.tier,seed:s.seed,doctrine:s.doctrine});assert(s.runPin===fresh.runPin&&same(s.mapPin,fresh.mapPin),'siege identity');
   const validBattle=b=>b&&same(b.map,fresh.battle.map)&&same(b.config,fresh.battle.config)&&b.commands.filter(c=>c.origin==='player').every(c=>c.owner===b.map.player);
   const audit=(r,win)=>{
    if(!keys(r,receiptKeys)||r.runPin!==fresh.runPin||!same(r.mapPin,fresh.mapPin))return false;
    const b=engine.restore(r.battle);return validBattle(b)&&b.result&&(b.result.winner===b.map.player)===win&&same(receiptFor(fresh,b),r)
   };
   assert(s.attempts.every(r=>audit(r,false)),'failed attempt custody');
   const current=engine.restore(s.battle);assert(validBattle(current),'battle custody');
   if(s.phase==='battle')assert(!current.result&&s.receipt===null&&s.result===null,'active terminal mismatch');
   else{const win=s.phase==='won';assert(audit(s.receipt,win)&&s.receipt.battle===engine.serialize(current)&&same(s.result,s.receipt.result),'terminal receipt custody');if(!win)assert(same(s.attempts.at(-1),s.receipt),'defeat attempt custody')}
   return s
  }catch{return null}
 }
 return Object.freeze({SIEGES,layouts:allLayouts,availableSiegeDoctrines,initSiege,siegeView,quoteTransfer,legalOrders,submit,step,retrySiege,serializeSiege,restoreSiege})
}
