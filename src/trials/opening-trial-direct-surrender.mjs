import {scenarios} from './contract-scenarios-3phase.mjs';
import {dispatchMap,dispatchRoutes} from './contract-dispatch.mjs';
import {createTimedDispatchCertifier} from './trial-timed-dispatch-surrender-proof.mjs';
import {init,view,step,quoteTransfer,submit,restore,serialize,endReport} from './src/expedition-battle.mjs';
const ns='siderveil.first-eight.direct.v2';
const freeze=o=>{if(o&&typeof o==='object'){for(const v of Object.values(o))freeze(v);Object.freeze(o);}return o;};
const all=(id)=>structuredClone(scenarios.find(x=>x.map.id===id).map);
const counter=all('counterseal');
counter.id='counterseal-trial';
counter.nodes=counter.nodes.map(n=>n.id==='mill'?{...n,owner:null,units:9}:n);
const data=freeze({
 'counterseal-trial':{map:counter,seed:31,goal:'Capture the opposing Seat and the Seal, then hold them together. The Redoubt and the Mill are different approaches.'},
 'drowned-signal':{map:all('drowned-signal'),seed:21000,goal:'Reconnect your Drowned relay and earn signal from it before winning the Circuit. Reach it from the Shoal or the Bar.'},
 'market-pulse':{map:all('market-pulse'),seed:31,goal:'Cut the rival relay’s supply at least once and win the Circuit. Approach the Market via the Ledger or across the timing gate.'},
 'slipstream-dispatch':{map:structuredClone(dispatchMap),seed:31,goal:'Send a packet through either Fast Window into a relay. Its arrival must coincide with taking that relay, then earn signal from it and the Ledger before winning the Circuit.'},
});
const certifyDispatch=createTimedDispatchCertifier({map:dispatchMap,routes:dispatchRoutes,ledgerId:'ledger'});
const fail=reason=>({ok:false,reason});
const cfg=id=>Object.hasOwn(data,id)?data[id]:null;
const isValid=s=>s?.namespace===ns&&cfg(s.id)&&s.battle.config.seed===cfg(s.id).seed;
const terminalMemo=new WeakMap();
function calculateProof(s){
 const b=s.battle,r=endReport(b),player=b.map.player;
 if(r.result?.winner!==player||!r.conserved)return {pass:false,reason:'battle-not-qualified'};
 if(s.id==='slipstream-dispatch')return certifyDispatch(serialize(b));
 if(s.id==='counterseal-trial'){
  const cap=r.events.find(e=>e.kind==='capture'&&e.node==='seat'&&e.to===player);
  return {pass:r.result.reason==='hold'&&!!cap,seatCaptureTick:cap?.tick??null,held:r.objective.heldTicks[player]};
 }
 if(s.id==='drowned-signal'){
  const reconnect=r.events.find(e=>e.kind==='reconnected'&&e.node==='drowned'&&e.owner===player);
  const point=r.events.find(e=>e.kind==='circuit-point'&&e.node==='drowned'&&e.owner===player&&reconnect&&e.tick>=reconnect.tick);
  return {pass:r.result.reason==='circuit'&&!!point,reconnectTick:reconnect?.tick??null,pointTick:point?.tick??null};
 }
 if(s.id==='market-pulse'){
  const cut=r.events.find(e=>e.kind==='cut'&&e.node==='theirs'&&e.owner==='copper');
  return {pass:r.result.reason==='circuit'&&!!cut,cutTick:cut?.tick??null};
 }
 return {pass:false,reason:'unknown-trial'};
}
function proof(s){
 if(!s.battle.result)return null;
 if(!terminalMemo.has(s))terminalMemo.set(s,calculateProof(s));
 return terminalMemo.get(s);
}
export function initDirectTrial(id,tier='standard'){
 const d=cfg(id);if(!d)throw TypeError('unknown direct Trial');
 return {namespace:ns,id,battle:init(d.map,{difficulty:tier,seed:d.seed,allowEliminatedSurrender:true})};
}
export function directTrialView(s){
 if(!isValid(s))throw TypeError('invalid direct Trial');
 const front=view(s.battle),mastery=s.battle.result?proof(s):null;
 return {id:s.id,tier:front.difficulty,rankedSeed:cfg(s.id).seed,phase:front.result?(mastery.pass?'complete':front.result.winner===front.player?'missed-signature':'defeated'):'battle',frontIndex:0,frontCount:1,phaseGoal:cfg(s.id).goal,front,signatureReceipts:mastery?[mastery]:[]};
}
export function quoteDirectTransfer(s,owner,source,target,pct){
 if(!isValid(s)||s.battle.result)return fail('strict-front-not-active');
 if(owner!==s.battle.map.player)return fail('contract-player-order-only');
 return quoteTransfer(s.battle,owner,source,target,pct);
}
export function quoteDirectCommit(){return fail('trial-no-direct-commit-order');}
export function submitDirectOrder(s,c){
 if(!isValid(s)||s.battle.result)return fail('strict-front-not-active');
 if(c?.owner!==s.battle.map.player)return fail('contract-player-order-only');
 if(c.type!=='transfer'&&c.type!=='surrender')return fail('trial-no-direct-commit-order');
 return submit(s.battle,c);
}
export function stepDirectTrial(s,ticks=1){if(!isValid(s))throw TypeError('invalid direct Trial');step(s.battle,ticks);return s;}
export function serializeDirectTrial(s){if(!isValid(s))throw TypeError('invalid direct Trial');return JSON.stringify({namespace:ns,id:s.id,battle:serialize(s.battle)});}
export function restoreDirectTrial(raw){
 try{
  const a=typeof raw==='string'?JSON.parse(raw):raw;
  if(a.namespace!==ns||!cfg(a.id))return null;
  const b=restore(a.battle),d=cfg(a.id);
  if(!b||JSON.stringify(b.map)!==JSON.stringify(d.map)||b.config.seed!==d.seed)return null;
  const expected=initDirectTrial(a.id,b.config.difficulty).battle.config;
  if(JSON.stringify(expected)!==JSON.stringify(b.config)||b.commands.some(c=>c.origin==='player'&&c.owner!==b.map.player))return null;
  return {namespace:ns,id:a.id,battle:b};
 }catch{return null;}
}
export function directTrialCertificate(raw){
 const s=restoreDirectTrial(raw);
 if(!s)return {pass:false,reason:'invalid-direct-trial-save'};
 const grade=proof(s);
 return {...grade,tier:s.battle.config.difficulty,rankedSeed:cfg(s.id).seed,ticks:s.battle.result?.tick??null};
}


