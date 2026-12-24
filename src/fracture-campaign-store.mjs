import {FRACTURE_TIERS,fractureRankedUnlocked} from './fracture-campaign-catalog.mjs';
import {encodeEnvelope,decodeEnvelope} from './expansion-save-codec.mjs';
import {expansionStorageFailure} from './expansion-storage-access.mjs';
export const FRACTURE_KEYS=Object.freeze({ranked:'siderveil.fracture.v1.ranked',practice:'siderveil.fracture.v1.practice'});
const modeOK=k=>Object.hasOwn(FRACTURE_KEYS,k),object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),keys=(x,ks)=>object(x)&&Object.keys(x).length===ks.length&&ks.every(k=>Object.hasOwn(x,k)),int=x=>Number.isSafeInteger(x)&&x>=0,token=x=>typeof x==='string'&&/^[A-Za-z0-9._:-]{1,120}$/.test(x);
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),copy=x=>structuredClone(x),bytes=x=>new TextEncoder().encode(x).length;
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
const empty=kind=>({schema:1,kind,revision:0,active:null,...(kind==='ranked'?{records:{}}:{})});
/** Mode-isolated bounded storage. The caller owns the real origin Web Lock.
 * No UI may write snapshots/receipts directly; all actions flow through model.apply.
 * Compact durable receipt records are canonical local achievements, not cryptographic anti-cheat.
 */
export function fractureCampaignStore(storage,{model,readConclave=()=>null,canWrite=()=>false,maxBytes=1024*1024}={}){
 assert(model&&['init','initAlternate','restore','serialize','completion','apply'].every(k=>typeof model[k]==='function'),'Trusted Accord model required');
 assert(int(maxBytes)&&maxBytes>0&&maxBytes<=1024*1024,'Invalid Accord storage bound');
 const observed=new Map(),blocked=new Set();
 function completed(rec,tier,path){
  assert(keys(rec,['runId','payload'])&&token(rec.runId)&&typeof rec.payload==='string','Invalid earned Accord record');
  const s=model.restore(rec.payload);assert(s?.context.kind==='ranked'&&s.context.tier===tier&&s.context.path===path,'Invalid earned Accord configuration');
  const c=model.completion(s);assert(c.kind==='ranked'&&c.path===path&&c.tier===tier&&['anchor','passage'].includes(c.branch)&&c.frontCount===(path==='main'?7:2),'Invalid earned Accord receipt');
  return {s,c};
 }
 function parse(raw,kind){
  assert(modeOK(kind),'Unknown Accord mode');if(raw===null)return empty(kind);
  assert(typeof raw==='string'&&bytes(raw)<=maxBytes,'Accord save exceeds storage limit');
  const r=decodeEnvelope(raw);assert(keys(r,kind==='ranked'?['schema','kind','revision','active','records']:['schema','kind','revision','active'])&&r.schema===1&&r.kind===kind&&int(r.revision),'Unsupported Accord save');
  const used=new Set();
  if(kind==='ranked'){
   assert(object(r.records),'Invalid Accord records');
   for(const [tier,row] of Object.entries(r.records)){
    assert(FRACTURE_TIERS.includes(tier)&&keys(row,['main','alternate']),'Invalid Accord tier record');
    const m=completed(row.main,tier,'main');assert(!used.has(row.main.runId),'Duplicate Accord run');used.add(row.main.runId);
    if(row.alternate!==null){
     const a=completed(row.alternate,tier,'alternate');
     assert(a.c.branch!==m.c.branch&&same(a.s.context.origin,{...m.c.checkpoint,branch:m.c.branch})&&!used.has(row.alternate.runId),'Alternate Accord checkpoint changed');
     used.add(row.alternate.runId);
    }
   }
  }
  if(r.active!==null){
   assert(keys(r.active,['runId','payload'])&&token(r.active.runId)&&typeof r.active.payload==='string'&&!used.has(r.active.runId),'Invalid active Accord run');
   const s=model.restore(r.active.payload);assert(s?.context.kind===kind,'Invalid active Accord configuration');
   const v=model.view(s);assert(v.phase!=='complete','Completed Accord must be awarded atomically');
   if(kind==='ranked'){
    const row=r.records[s.context.tier];
    if(s.context.path==='main')assert(!row,'Ranked theatre already cleared');
    else {
     assert(row&&row.alternate===null,'Alternate branch already cleared');
     const m=completed(row.main,s.context.tier,'main');
     assert(same(s.context.origin,{...m.c.checkpoint,branch:m.c.branch}),'Alternate branch is not the earned opening checkpoint');
    }
   }
  }
  return r;
 }
 function load(kind){
  try{assert(modeOK(kind),'Unknown Accord mode');const raw=storage.getItem(FRACTURE_KEYS[kind]),value=parse(raw,kind);observed.set(kind,raw);blocked.delete(kind);return {ok:true,value,identity:raw};}
  catch(e){blocked.add(kind);return {ok:false,error:expansionStorageFailure(e,{read:true})};}
 }
 function current(kind){assert(modeOK(kind)&&observed.has(kind)&&!blocked.has(kind),'Load a valid Accord save first');return parse(observed.get(kind),kind)}
 function safe(fn){try{return fn()}catch(e){return {ok:false,error:expansionStorageFailure(e)}}}
 function exactReview(kind,reviewedIdentity,{required=false}={}){
  assert(canWrite(),'Exclusive write lease unavailable');
  assert((!required&&reviewedIdentity===undefined)||reviewedIdentity===observed.get(kind),'The reviewed Accord save changed. Nothing was replaced; reload and review.');
  assert(storage.getItem(FRACTURE_KEYS[kind])===observed.get(kind),'The saved Accord changed in another tab. Nothing was replaced; reload and review.');
 }
 function write(kind,next){
  assert(canWrite(),'Exclusive write lease unavailable');
  const raw=encodeEnvelope(next);parse(raw,kind);
  assert(storage.getItem(FRACTURE_KEYS[kind])===observed.get(kind),'The saved Accord changed in another tab. Nothing was replaced; reload and review.');
  storage.setItem(FRACTURE_KEYS[kind],raw);assert(storage.getItem(FRACTURE_KEYS[kind])===raw,'Accord save could not be verified');
  observed.set(kind,raw);return {ok:true,value:copy(next),identity:raw};
 }
 function start(kind,old,runId,state,reviewedIdentity){
  assert(token(runId)&&old.active?.runId!==runId&&!Object.values(old.records??{}).some(r=>r.main.runId===runId||r.alternate?.runId===runId),'Run ID already used');
  exactReview(kind,reviewedIdentity,{required:old.active!==null});
  return write(kind,{...old,revision:old.revision+1,active:{runId,payload:model.serialize(state)}});
 }
 function beginMain(kind,runId,opts,{reviewedIdentity}={}){return safe(()=>{
  assert(kind==='ranked','Use Practice to start a practice front');const old=current(kind);
  assert(FRACTURE_TIERS.includes(opts?.tier)&&fractureRankedUnlocked(readConclave(),opts.tier),'Clear a full Conclave route at this or a higher difficulty');
  assert(!old.records[opts.tier],'This theatre is already cleared at this difficulty');
  const s=model.init({kind,tier:opts.tier});return start(kind,old,runId,s,reviewedIdentity);
 })}
 function beginPractice(kind,runId,opts,{reviewedIdentity}={}){return safe(()=>{
  assert(kind==='practice','Practice requires its own mode');const old=current(kind);
  const s=model.init({kind,tier:opts?.tier,seed:opts?.seed,practiceFront:opts?.frontId,practiceEntry:opts?.entryId??'default'});return start(kind,old,runId,s,reviewedIdentity);
 })}
 function beginAlternate(kind,runId,opts,{reviewedIdentity}={}){return safe(()=>{
  assert(kind==='ranked','Ranked alternate mastery requires ranked mode');const old=current(kind),row=old.records[opts?.tier];
  assert(row&&row.alternate===null,'Complete the selected theatre route first, or alternate branch already cleared');
  const m=completed(row.main,opts.tier,'main'),s=model.initAlternate(m.c.checkpoint,opts.branch,m.c.branch);
  return start(kind,old,runId,s,reviewedIdentity);
 })}
 function apply(kind,runId,command,reviewedIdentity){return safe(()=>{
  const old=current(kind);exactReview(kind,reviewedIdentity,{required:true});
  assert(old.active?.runId===runId,'Active Accord run changed');
  const s=model.restore(old.active.payload),out=model.apply(s,command);assert(out?.ok,out?.reason??'Accord action refused');
  const next={...old,revision:old.revision+1,active:{runId,payload:model.serialize(out.state)}};
  const v=model.view(out.state);
  if(v.phase!=='complete')return write(kind,next);
  const c=model.completion(out.state);
  next.active=null;
  if(kind==='ranked'){
   next.records=copy(old.records);const rec={runId,payload:model.serialize(out.state)};
   if(c.path==='main'){assert(!next.records[c.tier],'Ranked theatre already awarded');next.records[c.tier]={main:rec,alternate:null};}
   else {const row=next.records[c.tier];assert(row&&row.alternate===null,'Alternate branch already awarded');row.alternate=rec;}
  }
  const saved=write(kind,next);return {...saved,completed:copy(c),completedState:copy(out.state)};
 })}
 function abandon(kind,runId,reviewedIdentity){return safe(()=>{const old=current(kind);exactReview(kind,reviewedIdentity,{required:true});assert(old.active?.runId===runId,'Active Accord run changed');return write(kind,{...old,revision:old.revision+1,active:null});});}
 return {load,beginMain,beginPractice,beginAlternate,apply,abandon,identity:kind=>observed.get(kind)};
}
