import {encodeEnvelope,decodeEnvelope} from './expansion-save-codec.mjs';
import {expansionStorageFailure} from './expansion-storage-access.mjs';
// Separate expedition progress. Core/legacy save keys are never read or written here.
// A trusted model adapter validates operation strings and exposes genuine terminal receipts.
const PREFIX='siderveil.expedition.v1.';
const TIERS=['learning','standard','expert'];
const kinds=['ranked','practice'];
const object=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
const integer=(v,min=0)=>Number.isSafeInteger(v)&&v>=min;
const token=v=>typeof v==='string'&&/^[a-zA-Z0-9._:-]{1,120}$/.test(v);
const own=(v,k)=>Object.prototype.hasOwnProperty.call(v,k);
const clone=v=>JSON.parse(JSON.stringify(v));
const permitted=(v,keys)=>object(v)&&Object.keys(v).every(k=>keys.includes(k));
const empty=kind=>({schema:1,kind,revision:0,active:null,...(kind==='ranked'?{records:{}}:{})});
export const EXPEDITION_KEYS=Object.freeze(Object.fromEntries(kinds.map(k=>[k,PREFIX+k])));
export function expeditionStore(store,{inspectOperation,specFor,validateTransition,canArchivePrivate=()=>false,canWrite=()=>false,maxBytes=1024*1024}={}){
 if(typeof inspectOperation!=='function'||typeof specFor!=='function'||typeof validateTransition!=='function')throw Error('Trusted operation and catalog adapters required');
 const observed=new Map();const blocked=new Map();
 const size=s=>new TextEncoder().encode(s).length;
 function inspect(serialized){
  if(typeof serialized!=='string'||size(serialized)>16*1024*1024)throw Error('Operation payload invalid or too large');
  const x=inspectOperation(serialized);
  if(!x||!token(x.id)||!TIERS.includes(x.tier)||!integer(x.revision,1)||!integer(x.frontIndex)||!integer(x.frontCount,1)||x.frontIndex>=x.frontCount||!['battle','between','complete','defeated'].includes(x.phase)||!token(x.startIdentity)||!specFor(x.id,x.revision))throw Error('Unsupported or invalid operation');
  const spec=specFor(x.id,x.revision);if(!Array.isArray(x.receiptIds)||!x.receiptIds.every(token)||new Set(x.receiptIds).size!==x.receiptIds.length||x.receiptIds.length!==x.frontIndex+(x.phase==='between'||x.phase==='complete'?1:0))throw Error('Front receipts do not match operation custody');if(x.frontCount!==spec.frontCount)throw Error('Operation front count invalid');
  return x;
 }
 function parse(raw,kind){
  if(raw===null)return empty(kind);
  if(typeof raw!=='string'||size(raw)>maxBytes)throw Error('Expedition save exceeds storage limit');
  const v=decodeEnvelope(raw);
  if(!permitted(v,kind==='ranked'?['schema','kind','revision','active','records']:['schema','kind','revision','active'])||v.schema!==1||v.kind!==kind||!integer(v.revision)||!own(v,'active'))throw Error('Unsupported expedition record');
  if(kind==='ranked'){
   if(!object(v.records))throw Error('Invalid records');
   for(const [id,tiers] of Object.entries(v.records)){
    if(!token(id)||!object(tiers))throw Error('Invalid operation record');
    for(const [tier,r] of Object.entries(tiers))if(!TIERS.includes(tier)||!permitted(r,['revision','wins','stars','bestTicks','lastRunId','lastReceipt'])||!integer(r.revision,1)||!specFor(id,r.revision,{historical:true})||!integer(r.wins,1)||!integer(r.stars,1)||r.stars>3||!integer(r.bestTicks,1)||!token(r.lastRunId)||!token(r.lastReceipt))throw Error('Invalid earned expedition record');
   }
  }
  if(v.active!==null){const a=v.active;if(!permitted(a,['runId','operation'])||!token(a.runId))throw Error('Invalid active expedition');const op=inspect(a.operation);if(kind==='ranked'&&op.rankEligible!==true)throw Error('Ranked operation configuration invalid');}
  return v;
 }
 function archiveCandidate(raw,kind){try{const v=decodeEnvelope(raw),a=v.active,op=JSON.parse(a.operation);if(!token(a.runId)||!canArchivePrivate(op.id,op.revision)||v.kind!==kind)return null;const next={...v,revision:v.revision+1,active:null};parse(JSON.stringify(next),kind);return {next,archive:PREFIX+'private-archive.'+kind+'.'+a.runId};}catch{return null;}}
 function load(kind){if(!kinds.includes(kind))throw Error('Unknown mode');let raw;try{raw=store.getItem(EXPEDITION_KEYS[kind]);observed.set(kind,raw);const value=parse(raw,kind);blocked.delete(kind);return {ok:true,value,identity:raw};}catch(e){blocked.set(kind,e.message);const candidate=archiveCandidate(raw,kind);return {ok:false,error:expansionStorageFailure(e,{read:true}),identity:candidate?raw:undefined,archivable:!!candidate};}}
 function archivePrivate(kind,reviewedIdentity){return work(()=>{if(!canWrite())throw Error('Exclusive write lease unavailable');const raw=observed.get(kind);if(!blocked.has(kind)||raw!==reviewedIdentity||store.getItem(EXPEDITION_KEYS[kind])!==raw)throw Error('Reviewed private save changed');const a=archiveCandidate(raw,kind);if(!a)throw Error('Not a recognized unpublished private predecessor');const previous=store.getItem(a.archive);if(previous!==null&&previous!==raw)throw Error('Different private snapshot already archived');store.setItem(a.archive,raw);if(store.getItem(a.archive)!==raw)throw Error('Archive could not be verified');const r=save(kind,a.next);blocked.delete(kind);return r;});}
 function current(kind){if(!kinds.includes(kind))throw Error('Unknown mode');if(!observed.has(kind)||blocked.has(kind))throw Error('Load a valid save before writing');return parse(observed.get(kind),kind);}
 function save(kind,next){if(!canWrite())throw Error('Exclusive write lease unavailable');const raw=encodeEnvelope(next);parse(raw,kind);if(store.getItem(EXPEDITION_KEYS[kind])!==observed.get(kind))throw Error('Save changed in another tab. Reload and review.');store.setItem(EXPEDITION_KEYS[kind],raw);if(store.getItem(EXPEDITION_KEYS[kind])!==raw)throw Error('Save could not be verified');observed.set(kind,raw);return {ok:true,value:clone(next),identity:raw};}
 function work(f){try{return f()}catch(e){return {ok:false,error:expansionStorageFailure(e)};}}
 function begin(kind,runId,serialized,{replaceIdentity}={}){return work(()=>{const old=current(kind);const op=inspect(serialized);if(kind==='ranked'&&op.rankEligible!==true)throw Error('Ranked operation configuration invalid');if(!token(runId)||op.phase!=='battle'||op.frontIndex!==0||op.initial!==true)throw Error('Only a new initial front can start an expedition');if(old.active&&replaceIdentity!==observed.get(kind))throw Error('Explicit replacement of reviewed active run required');if(old.active?.runId===runId||Object.values(old.records||{}).some(t=>Object.values(t).some(r=>r.lastRunId===runId)))throw Error('Run ID already used');return save(kind,{...old,revision:old.revision+1,active:{runId,operation:serialized}});});}
 function checkpoint(kind,runId,serialized){return work(()=>{const old=current(kind);if(old.active?.runId!==runId)throw Error('Active run changed');const before=inspect(old.active.operation),after=inspect(serialized);if(kind==='ranked'&&after.rankEligible!==true)throw Error('Ranked operation configuration invalid');if(before.id!==after.id||before.revision!==after.revision||before.tier!==after.tier||before.startIdentity!==after.startIdentity||after.frontIndex<before.frontIndex||after.frontIndex>before.frontIndex+1)throw Error('Operation custody changed');if(after.frontIndex!==before.frontIndex&&before.phase!=='between')throw Error('A front must be secured before advancing');if(before.phase==='complete'&&serialized!==old.active.operation)throw Error('Completed operation immutable');if(before.receiptIds.some((id,i)=>after.receiptIds[i]!==id))throw Error('Earned front receipt changed');if(!validateTransition(old.active.operation,serialized))throw Error('Unverified operation transition');return save(kind,{...old,revision:old.revision+1,active:{runId,operation:serialized}});});}
 function complete(kind,runId){return work(()=>{const old=current(kind);if(!old.active){if(store.getItem(EXPEDITION_KEYS[kind])!==observed.get(kind))throw Error('Save changed in another tab');if(kind==='ranked'&&Object.values(old.records).some(t=>Object.values(t).some(r=>r.lastRunId===runId)))return {ok:true,duplicate:true,value:clone(old),identity:observed.get(kind)};throw Error('No active expedition');}if(old.active.runId!==runId)throw Error('Active run changed');const op=inspect(old.active.operation),terminal=op.terminal;if(op.phase!=='complete'||op.frontIndex!==op.frontCount-1||!terminal||terminal.won!==true||!token(terminal.receipt)||!integer(terminal.stars,1)||terminal.stars>3||!integer(terminal.ticks,1))throw Error('Genuine complete expedition victory required');const next={...old,revision:old.revision+1,active:null};if(kind==='ranked'){next.records=clone(old.records);const row=next.records[op.id] ||= {};const prev=row[op.tier];if(prev?.lastRunId===runId)throw Error('Run already awarded');row[op.tier]={revision:op.revision,wins:(prev?.wins||0)+1,stars:Math.max(prev?.stars||0,terminal.stars),bestTicks:Math.min(prev?.bestTicks??Infinity,terminal.ticks),lastRunId:runId,lastReceipt:terminal.receipt};}return save(kind,next);});}
 function reset(kind,reviewedIdentity){return work(()=>{const old=current(kind);if(reviewedIdentity!==observed.get(kind))throw Error('Review current progress before resetting');return save(kind,{...empty(kind),revision:old.revision+1});});}
 return {load,begin,checkpoint,complete,reset,archivePrivate,identity:kind=>observed.get(kind)};
}
