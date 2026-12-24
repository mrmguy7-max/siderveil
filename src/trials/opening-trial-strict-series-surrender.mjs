import {model,recipes,receiptMastery,quoteContractCommit,submitContract} from './contract-recipes-3phase-surrender.mjs';
import {model as pairedModel,recipes as pairedRecipes,receiptMastery as pairedMastery} from './contract-recipes-surrender.mjs';
const namespace='siderveil.first-eight.strict-series.v2';
const seed=21000,ids=new Set(['toll-and-writ','the-second-signal']);
const cfg=id=>id==='toll-and-writ'?{model:pairedModel,defs:pairedRecipes,proof:pairedMastery}:{model,defs:recipes,proof:receiptMastery};
const bad=reason=>({ok:false,reason});
const sourceValid=s=>s?.namespace===namespace&&ids.has(s.id)&&s.inner?.id===s.id&&s.inner.seed===seed&&s.inner.doctrine==='basic'&&s.inner.playerPolicy===null&&s.inner.rivalPolicy===null;
export function initStrictSeries(id,tier='standard'){
 if(!ids.has(id))throw TypeError('unknown strict series Trial');
 return {namespace,id,inner:cfg(id).model.initOperation(id,{tier,seed})};
}
function status(s){
 const ordinary=s.inner.phase;
 if(ordinary==='between'||ordinary==='complete'){
  if(!cfg(s.id).proof(s.inner.receipts.at(-1)).pass)return 'missed-signature';
  return ordinary==='between'?'phase-cleared':'complete';
 }
 return ordinary;
}
export function strictSeriesView(s){
 if(!sourceValid(s))throw TypeError('invalid strict series');
 const {model,defs,proof}=cfg(s.id),v=model.operationView(s.inner),recipe=defs.find(x=>x.id===s.id);
 return {...v,phase:status(s),rankedSeed:seed,contractOnly:true,phaseGoal:recipe.phases[v.frontIndex].goal,signatureReceipts:s.inner.receipts.map(r=>proof(r))};
}
function owns(s,owner){return owner===s.inner.front.map.player;}
export function quoteStrictTransfer(s,owner,source,target,pct){
 if(!sourceValid(s)||status(s)!=='battle')return bad('strict-front-not-active');
 if(!owns(s,owner))return bad('contract-player-order-only');
 return cfg(s.id).model.quoteTransfer(s.inner,owner,source,target,pct);
}
export function quoteStrictCommit(s,owner,site,pct){
 if(!sourceValid(s)||status(s)!=='battle')return bad('strict-front-not-active');
 if(!owns(s,owner))return bad('contract-player-order-only');
 return s.id==='the-second-signal'?quoteContractCommit(s.inner,owner,site,pct):cfg(s.id).model.quoteObjectiveOrder(s.inner,owner,site,pct);
}
export function submitStrictOrder(s,c){
 if(!sourceValid(s)||status(s)!=='battle')return bad('strict-front-not-active');
 if(!owns(s,c?.owner))return bad('contract-player-order-only');
 return s.id==='the-second-signal'?submitContract(s.inner,c):cfg(s.id).model.submit(s.inner,c);
}
export function stepStrictSeries(s,ticks=1){
 if(!sourceValid(s))throw TypeError('invalid strict series');
 if(status(s)==='battle')cfg(s.id).model.step(s.inner,ticks);
 return s;
}
export function advanceStrictSeries(s){
 if(!sourceValid(s)||status(s)!=='phase-cleared')return bad('strict-phase-signature-required');
 return cfg(s.id).model.advanceFront(s.inner);
}
export function retryStrictSeries(s){
 if(!sourceValid(s))return bad('invalid-strict-series');
 if(status(s)==='missed-signature')return bad('restart-trial-to-try-signature-again');
 if(status(s)!=='defeated')return bad('strict-front-not-defeated');
 return cfg(s.id).model.retryFront(s.inner);
}
export function serializeStrictSeries(s){
 if(!sourceValid(s))throw TypeError('invalid strict series');
 return JSON.stringify({namespace,id:s.id,inner:cfg(s.id).model.serializeOperation(s.inner)});
}
export function restoreStrictSeries(input){
 try{
  const raw=typeof input==='string'?JSON.parse(input):input;
  if(raw?.namespace!==namespace||!ids.has(raw.id))return null;
  const {model,proof}=cfg(raw.id),inner=model.restoreOperation(raw.inner);
  const s={namespace,id:raw.id,inner};
  if(!sourceValid(s))return null;
  // Completed earlier fronts were actually qualified. A terminal current
  // ordinary victory may lack its signature and is restored as a failure;
  // it may never be used as a receipt for a subsequent front.
  if(inner.receipts.some(r=>r.frontIndex<inner.frontIndex&&!proof(r).pass))return null;
  const escrowMixed=(part)=>{
   const battle=typeof part==='string'?JSON.parse(part):part;
   if(battle.map.id!=='commons-escrow')return false;
   return new Set(battle.events.filter(e=>e.kind==='commit'&&e.owner===battle.map.player).map(e=>e.node)).size>1;
  };
  if(escrowMixed(inner.front)||[...inner.receipts,...inner.attempts].some(r=>escrowMixed(r.battle)))return null;
  return s;
 }catch{return null;}
}
export function strictSeriesCertificate(input){
 const s=restoreStrictSeries(input);
 if(!s)return {pass:false,reason:'invalid-strict-series-save'};
 const v=strictSeriesView(s),signature=v.signatureReceipts;
 return {pass:v.phase==='complete'&&signature.length===v.frontCount&&signature.every(r=>r.pass),tier:v.tier,rankedSeed:v.rankedSeed,ticks:v.result?.ticks??null,signature};
}


