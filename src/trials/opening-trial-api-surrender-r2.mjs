import * as bond from './contract-inlet-bonds-surrender-r3.mjs';
import * as harbor from './contract-harbor-relief-surrender.mjs';
import * as direct from './opening-trial-direct-surrender.mjs';
import * as series from './opening-trial-strict-series-surrender.mjs';
import {quoteTransfer as quoteHarborTransfer} from './src/expedition-battle.mjs';

const namespace='siderveil.opening-trials-active.v2';
const freeze=o=>{if(o&&typeof o==='object'){for(const v of Object.values(o))freeze(v);Object.freeze(o);}return o;};
export const OPENING_TRIALS=freeze([
 {id:'inlet-bonds',title:'Inlet Bonds',unlockOperation:'astral-foundry-proto',rankedSeed:31,frontCount:1,mode:'bond'},
 {id:'counterseal-trial',title:'Counterseal',unlockOperation:'astral-foundry-proto',rankedSeed:31,frontCount:1,mode:'direct'},
 {id:'harbor-relief',title:'Harbor Relief',unlockOperation:'foundry-dawn',rankedSeed:31,frontCount:1,mode:'harbor'},
 {id:'toll-and-writ',title:'The Toll and the Writ',unlockOperation:'foundry-dawn',rankedSeed:21000,frontCount:2,mode:'series'},
 {id:'slipstream-dispatch',title:'Slipstream Dispatch',unlockOperation:'null-meridian-proto',rankedSeed:31,frontCount:1,mode:'direct'},
 {id:'market-pulse',title:'Market Pulse',unlockOperation:'null-meridian-proto',rankedSeed:31,frontCount:1,mode:'direct'},
 {id:'drowned-signal',title:'The Drowned Signal',unlockOperation:'null-dead-relay',rankedSeed:21000,frontCount:1,mode:'direct'},
 {id:'the-second-signal',title:'The Second Signal',unlockOperation:'null-dead-relay',rankedSeed:21000,frontCount:3,mode:'series'},
]);
const tierList=['learning','standard','expert'];
const definition=id=>OPENING_TRIALS.find(x=>x.id===id);
const fail=reason=>({ok:false,reason});
const ownModeView=(s,d,front,mastery,goal)=>({id:d.id,tier:front.difficulty,rankedSeed:d.rankedSeed,phase:front.result?(mastery.pass?'complete':front.result.winner===front.player?'missed-signature':'defeated'):'battle',frontIndex:0,frontCount:1,phaseGoal:goal,front,signatureReceipts:mastery?[mastery]:[]});
const terminalMemo=new WeakMap();
const terminalGrade=(s,fn)=>{
 if(!terminalMemo.has(s))terminalMemo.set(s,fn());
 return terminalMemo.get(s);
};
const adapters={
 bond:{
  init:(id,tier,seed)=>bond.initBond({difficulty:tier,seed}),
  serialize:bond.serializeBond,restore:bond.restoreBond,certificate:bond.bondCertificate,
  view:(s,d)=>{const f=bond.bondView(s);return ownModeView(s,d,f,f.result?terminalGrade(s,()=>bond.bondCertificate(bond.serializeBond(s))):null,'Your first deposit chooses which Vault to finish first. Move crews on either flank freely. Rival payments are unrestricted.');},
  transfer:bond.bondQuoteTransfer,pay:bond.bondQuoteCommit,submit:bond.bondSubmit,step:bond.bondStep,
 },
 harbor:{
  init:(id,tier,seed)=>harbor.initRelief({difficulty:tier,seed}),
  serialize:harbor.serializeRelief,restore:harbor.restoreRelief,certificate:harbor.reliefCertificate,
  view:(s,d)=>{const f=harbor.reliefView(s);return ownModeView(s,d,f,f.result?terminalGrade(s,()=>harbor.reliefCertificate(harbor.serializeRelief(s))):null,'Deliver 12 from the exposed Ridge and 18 from the Wharf while the Project stays owned and connected through the arriving tick. Then pay actual project reserves.');},
  transfer:(s,owner,...args)=>owner===s.battle.map.player?quoteHarborTransfer(s.battle,owner,...args):fail('contract-player-order-only'),
  pay:harbor.reliefQuote,submit:harbor.reliefSubmit,step:harbor.reliefStep,
 },
 direct:{
  init:direct.initDirectTrial,serialize:direct.serializeDirectTrial,restore:direct.restoreDirectTrial,certificate:direct.directTrialCertificate,
  view:direct.directTrialView,transfer:direct.quoteDirectTransfer,pay:direct.quoteDirectCommit,submit:direct.submitDirectOrder,step:direct.stepDirectTrial,
 },
 series:{
  init:series.initStrictSeries,serialize:series.serializeStrictSeries,restore:series.restoreStrictSeries,certificate:series.strictSeriesCertificate,
  view:series.strictSeriesView,transfer:series.quoteStrictTransfer,pay:series.quoteStrictCommit,submit:series.submitStrictOrder,step:series.stepStrictSeries,
  advance:series.advanceStrictSeries,retry:series.retryStrictSeries,
 },
};
function at(s){
 const d=s?.namespace===namespace?definition(s.id):null;
 if(!d||!tierList.includes(s.tier))throw TypeError('invalid opening Trial');
 return {d,x:adapters[d.mode]};
}
export function initOpeningTrial(id,tier='standard'){
 const s={namespace,id,tier};const {d,x}=at(s);
 return {...s,inner:x.init(id,tier,d.rankedSeed)};
}
export function openingTrialView(s){
 const {d,x}=at(s),v=x.view(s.inner,d);
 const noForces=v.phase==='battle'&&!v.front.nodes.some(n=>n.owner===v.front.player)&&!v.front.packets.some(p=>p.owner===v.front.player); return {...v,title:d.title,unlockOperation:d.unlockOperation,phaseCount:d.frontCount,canSurrender:noForces,canSpectate:noForces};
}
export function openingQuoteTransfer(s,...args){return at(s).x.transfer(s.inner,...args);}
export function openingQuoteCommit(s,...args){return at(s).x.pay(s.inner,...args);}
export function openingSubmit(s,order){return at(s).x.submit(s.inner,order);}
export function openingStep(s,ticks=1){at(s).x.step(s.inner,ticks);return s;}
export function openingAdvance(s){return at(s).x.advance?.(s.inner)??fail('no-next-trial-phase');}
export function openingRetryDefeat(s){return at(s).x.retry?.(s.inner)??fail('restart-trial');}
export function openingRestart(s){at(s);return initOpeningTrial(s.id,s.tier);}
export function serializeOpeningTrial(s){return JSON.stringify({namespace,id:s.id,tier:s.tier,inner:at(s).x.serialize(s.inner)});}
export function restoreOpeningTrial(raw){
 try{
  const bare=typeof raw==='string'?JSON.parse(raw):raw;
  const {d,x}=at(bare),inner=x.restore(bare.inner);
  if(!inner)return null;
  const frontView=x.view(inner,d),seed=inner.battle?.config.seed??frontView.rankedSeed;
  if(frontView.id!==d.id||frontView.tier!==bare.tier||seed!==d.rankedSeed||frontView.frontCount!==d.frontCount)return null;
  return {namespace,id:bare.id,tier:bare.tier,inner};
 }catch{return null;}
}
export function openingCertificate(raw){
 const s=restoreOpeningTrial(raw);
 if(!s)return {pass:false,reason:'invalid-opening-trial-save'};
 const {d,x}=at(s),grade=x.certificate(x.serialize(s.inner));
 return {...grade,id:d.id,tier:s.tier,rankedSeed:d.rankedSeed,unlockOperation:d.unlockOperation};
}


export function openingSurrender(s){
 const v=openingTrialView(s);
 if(!v.canSurrender)return fail('surrender-unavailable');
 return openingSubmit(s,{type:'surrender',owner:v.front.player});
}
