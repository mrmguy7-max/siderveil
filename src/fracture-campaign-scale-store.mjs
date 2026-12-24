// Private scalability prototype: outer campaign custody above the theatre-local reducer.
import {createFractureCampaign} from './fracture-campaign.mjs';
import {FRACTURE_THEATRES,FRACTURE_ACTS,FRACTURE_TIERS,WEFT_LEGACY,fractureRankedUnlocked} from './fracture-campaign-catalog.mjs';
import {FRACTURE_KEYS} from './fracture-campaign-store.mjs';
import {encodeEnvelope,decodeEnvelope} from './expansion-save-codec.mjs';
import {expansionStorageFailure} from './expansion-storage-access.mjs';
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),keys=(x,ks)=>object(x)&&Object.keys(x).length===ks.length&&ks.every(k=>Object.hasOwn(x,k)),int=x=>Number.isSafeInteger(x)&&x>=0,token=x=>typeof x==='string'&&/^[A-Za-z0-9._:-]{1,120}$/.test(x),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),copy=x=>structuredClone(x);
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
const bytes=x=>new TextEncoder().encode(x).length;
const identity=x=>{let a=2166136261,b=0x9e3779b9;for(const c of JSON.stringify(x)){a=Math.imul(a^c.charCodeAt(0),16777619);b=Math.imul(b^c.charCodeAt(0),2246822519)}return (a>>>0).toString(16).padStart(8,'0')+(b>>>0).toString(16).padStart(8,'0')};
const emptyHistory=()=>({carry:0,marks:[],summaries:[],pin:'root'});
const empty=kind=>({schema:2,kind,revision:0,active:null,...(kind==='ranked'?{records:{}}:{})});
const modes=['ranked','practice'];
/** One independent ranked/practice envelope; no history is rewritten by later alternate mastery.
 * Context for a theatre is derived from immutable preceding main completions, never UI authority.
 */
export function scalableFractureStore(storage,{adapter,theatres=FRACTURE_THEATRES,readConclave=()=>null,canWrite=()=>false,allowPilotMigration=false,maxBytes=1024*1024}={}){
 const catalogue=copy(theatres);assert(Array.isArray(catalogue)&&catalogue.length>=1&&catalogue.length<=24&&new Set(catalogue.map(t=>t.id)).size===catalogue.length&&catalogue.every(t=>token(t.id)),'Invalid Accord theatre registry');
 const ids=catalogue.map(t=>t.id),get=id=>catalogue.find(t=>t.id===id),fronts=t=>Object.values(t.operations).flatMap(o=>o.fronts);
 const ready=t=>!!t&&t.qualification!=='draft'&&fronts(t).every(id=>adapter.frontFor(id)?.id===id);
 assert(new Set(catalogue.flatMap(fronts)).size===catalogue.flatMap(fronts).length,'Duplicate Accord front registry');
 assert(int(maxBytes)&&maxBytes>0&&maxBytes<=1024*1024,'Invalid Accord storage bound');
 const modelFor=(id,h)=>{const t=get(id);assert(t,'Unknown Accord theatre');return createFractureCampaign(adapter,{theatre:t,history:{carry:h.carry,marks:h.marks,summaries:h.summaries}})};
 const observed=new Map(),blocked=new Set(),verified=new Map();let verifiedChars=0;
 function completed(rec,tier,theatre,h,path){
  assert(keys(rec,['runId','priorPin','payload'])&&token(rec.runId)&&rec.priorPin===h.pin&&typeof rec.payload==='string','Invalid earned Accord record');
  // Cache only exact validated compact terminal records against exact preceding context.
  // Active battle replay never uses this cache.
  const cacheKey=JSON.stringify([tier,theatre.id,path,h,rec]);
  if(verified.has(cacheKey)){const hit=verified.get(cacheKey);verified.delete(cacheKey);verified.set(cacheKey,hit);return hit;}
  const model=modelFor(theatre.id,h),s=model.restore(rec.payload);
  assert(s?.context.kind==='ranked'&&s.context.tier===tier&&s.context.path===path&&s.theatre===theatre.id,'Invalid earned Accord configuration');
  const c=model.completion(s),count=path==='main'?theatre.operations.opener.fronts.length+theatre.operations[c.branch]?.fronts.length+theatre.operations.climax.fronts.length:theatre.operations[c.branch]?.fronts.length;
  assert(c.kind==='ranked'&&c.path===path&&c.tier===tier&&c.theatreId===theatre.id&&['anchor','passage'].includes(c.branch)&&c.frontCount===count,'Invalid earned theatre receipt');
  const result={s,c,nextPin:identity([h.pin,rec.runId,rec.payload])};
  verified.set(cacheKey,result);verifiedChars+=cacheKey.length;
  while(verified.size>144||verifiedChars>2*1024*1024){const k=verified.keys().next().value;verified.delete(k);verifiedChars-=k.length;}
  return result;
 }
 function advanceHistory(h,row,c,nextPin){
  return {carry:c.carryOut,marks:[...h.marks,c.branch],summaries:[...h.summaries,...c.closingSummaries].slice(-2),pin:nextPin};
 }
 function inspectTier(rows,tier,used=new Set()){
  assert(keys(rows,['theatres'])&&object(rows.theatres)&&Object.keys(rows.theatres).every(id=>ids.includes(id)),'Invalid Accord tier record');
  const histories=new Map(),mains=new Map(),alternates=new Map();let h=emptyHistory(),gap=false,next=null;
  for(const t of catalogue){
   histories.set(t.id,copy(h));const row=rows.theatres[t.id];
   if(!row){if(next===null)next=t.id;gap=true;continue;}
   assert(!gap&&keys(row,['main','alternate']),'Theatre progression is not contiguous');
   const main=completed(row.main,tier,t,h,'main');assert(!used.has(row.main.runId),'Duplicate Accord run');used.add(row.main.runId);mains.set(t.id,main);
   if(row.alternate!==null){
    const alt=completed(row.alternate,tier,t,h,'alternate');
    assert(alt.c.branch!==main.c.branch&&same(alt.s.context.origin,{...main.c.checkpoint,branch:main.c.branch})&&!used.has(row.alternate.runId),'Alternate opening checkpoint changed');
    used.add(row.alternate.runId);alternates.set(t.id,alt);
   }
   h=advanceHistory(h,row.main,main.c,main.nextPin);
  }
  return {histories,mains,alternates,next,history:h};
 }
 const blankRows=()=>({theatres:{}});
 function migration(v,kind){
  assert(allowPilotMigration&&catalogue[0].id===WEFT_LEGACY.id&&catalogue[0].revision===WEFT_LEGACY.revision&&catalogue[0].seed===WEFT_LEGACY.seed&&same(catalogue[0].operations,WEFT_LEGACY.operations)&&!(catalogue[0].rankedSignatureRequired??[]).length,'Earlier pilot format requires explicit compatible migration');
  assert(keys(v,kind==='ranked'?['schema','kind','revision','active','records']:['schema','kind','revision','active'])&&v.schema===1&&v.kind===kind&&int(v.revision),'Unrecognized pilot save');
  const n=empty(kind);n.revision=v.revision;const migrateRec=r=>{assert(keys(r,['runId','payload']),'Invalid pilot receipt');return {...r,priorPin:'root'}};
  if(kind==='ranked'){
   assert(object(v.records),'Invalid pilot records');
   for(const [tier,row] of Object.entries(v.records)){assert(FRACTURE_TIERS.includes(tier)&&keys(row,['main','alternate']),'Invalid pilot tier');n.records[tier]={theatres:{[WEFT_LEGACY.id]:{main:migrateRec(row.main),alternate:row.alternate?migrateRec(row.alternate):null}}};}
  }
  if(v.active!==null){assert(keys(v.active,['runId','payload']),'Invalid pilot active run');n.active={...v.active,theatreId:WEFT_LEGACY.id,priorPin:'root'};}
  return n;
 }
 function parse(raw,kind){
  assert(modes.includes(kind),'Unknown Accord mode');if(raw===null)return {value:empty(kind),tiers:new Map()};
  assert(typeof raw==='string'&&bytes(raw)<=maxBytes,'Accord save exceeds storage limit');
  let r=decodeEnvelope(raw);if(r.schema===1)r=migration(r,kind);
  assert(keys(r,kind==='ranked'?['schema','kind','revision','active','records']:['schema','kind','revision','active'])&&r.schema===2&&r.kind===kind&&int(r.revision),'Unsupported Accord save');
  const tiers=new Map(),used=new Set();
  if(kind==='ranked'){assert(object(r.records)&&Object.keys(r.records).every(k=>FRACTURE_TIERS.includes(k)),'Invalid Accord records');for(const tier of FRACTURE_TIERS)tiers.set(tier,inspectTier(r.records[tier]??blankRows(),tier,used));}
  if(r.active!==null){
   const a=r.active;assert(keys(a,['runId','theatreId','priorPin','payload'])&&token(a.runId)&&get(a.theatreId)&&typeof a.payload==='string'&&!used.has(a.runId),'Invalid active Accord run');
   const shape=JSON.parse(a.payload),tier=shape.context?.tier;assert(FRACTURE_TIERS.includes(tier),'Invalid active Accord tier');
   const index=kind==='ranked'?tiers.get(tier):null,h=index?index.histories.get(a.theatreId):emptyHistory();assert(h&&a.priorPin===h.pin,'Active theatre history changed');
   const model=modelFor(a.theatreId,h),state=model.restore(a.payload);assert(state?.context.kind===kind&&state.theatre===a.theatreId,'Invalid active Accord configuration');
   assert(model.view(state).phase!=='complete','Completed Accord must be awarded atomically');
   if(index){if(state.context.path==='main')assert(index.next===a.theatreId,'Ranked theatre out of sequence');else{
    const main=index.mains.get(a.theatreId);assert(main&&!index.alternates.has(a.theatreId)&&same(state.context.origin,{...main.c.checkpoint,branch:main.c.branch}),'Alternate checkpoint changed');
   }}
  }
  return {value:r,tiers};
 }
 function load(kind){try{assert(modes.includes(kind),'Unknown Accord mode');const raw=storage.getItem(FRACTURE_KEYS[kind]),p=parse(raw,kind);observed.set(kind,raw);blocked.delete(kind);return {ok:true,value:p.value,identity:raw,migrationPending:raw!==null&&JSON.parse(raw).schema===1}}catch(e){blocked.add(kind);return {ok:false,error:expansionStorageFailure(e,{read:true})}}}
 function current(kind){assert(modes.includes(kind)&&observed.has(kind)&&!blocked.has(kind),'Load a valid Accord save first');return parse(observed.get(kind),kind)}
 function safe(fn){try{return fn()}catch(e){return {ok:false,error:expansionStorageFailure(e)}}}
 function exactReview(kind,reviewedIdentity,required){
  assert(canWrite(),'Exclusive write lease unavailable');
  assert((!required&&reviewedIdentity===undefined)||reviewedIdentity===observed.get(kind),'The reviewed Accord save changed. Nothing was replaced; reload and review.');
  assert(storage.getItem(FRACTURE_KEYS[kind])===observed.get(kind),'The saved Accord changed in another tab. Nothing was replaced; reload and review.');
 }
 function write(kind,next){assert(canWrite(),'Exclusive write lease unavailable');const raw=encodeEnvelope(next);parse(raw,kind);
  assert(storage.getItem(FRACTURE_KEYS[kind])===observed.get(kind),'The saved Accord changed in another tab. Nothing was replaced; reload and review.');
  storage.setItem(FRACTURE_KEYS[kind],raw);assert(storage.getItem(FRACTURE_KEYS[kind])===raw,'Accord save could not be verified');observed.set(kind,raw);return {ok:true,value:copy(next),identity:raw};
 }
 function start(kind,p,runId,model,state,h,reviewedIdentity){
  const old=p.value;assert(token(runId)&&old.active?.runId!==runId&&!Object.values(old.records??{}).some(t=>Object.values(t.theatres).some(r=>r.main.runId===runId||r.alternate?.runId===runId)),'Run ID already used');
  exactReview(kind,reviewedIdentity,old.active!==null);
  return write(kind,{...old,revision:old.revision+1,active:{runId,theatreId:state.theatre,priorPin:h.pin,payload:model.serialize(state)}});
 }
 function beginMain(kind,runId,opts,{reviewedIdentity}={}){return safe(()=>{
  assert(kind==='ranked'&&FRACTURE_TIERS.includes(opts?.tier),'Ranked Accord tier required');const p=current(kind),index=p.tiers.get(opts.tier)??inspectTier(blankRows(),opts.tier),id=index.next;
  assert(id&&(!opts.theatreId||opts.theatreId===id),'Complete the preceding theatre first');assert(ready(get(id)),'This theatre is still under qualification.');
  assert(index.mains.size>0||fractureRankedUnlocked(readConclave(),opts.tier),'Clear a full Conclave route at this or a higher difficulty');
  const h=index.histories.get(id),model=modelFor(id,h);return start(kind,p,runId,model,model.init({kind,tier:opts.tier,carry:h.carry}),h,reviewedIdentity);
 })}
 function beginPractice(kind,runId,opts,{reviewedIdentity}={}){return safe(()=>{
  assert(kind==='practice','Practice requires its own mode');const p=current(kind),t=catalogue.find(x=>fronts(x).includes(opts?.frontId));assert(t&&(!opts.theatreId||opts.theatreId===t.id),'Unknown Practice front');assert(ready(t),'This theatre is still under qualification.');
  const h=emptyHistory(),model=modelFor(t.id,h),state=model.init({kind,tier:opts.tier,seed:opts.seed,practiceFront:opts.frontId,practiceEntry:opts.entryId??'default'});
  return start(kind,p,runId,model,state,h,reviewedIdentity);
 })}
 function beginAlternate(kind,runId,opts,{reviewedIdentity}={}){return safe(()=>{
  assert(kind==='ranked','Ranked alternate mastery requires ranked mode');const p=current(kind),index=p.tiers.get(opts?.tier),id=opts.theatreId??ids[0],main=index?.mains.get(id);
  assert(main&&!index.alternates.has(id),'Complete this theatre first, or alternate already cleared');assert(ready(get(id)),'This theatre is still under qualification.');const h=index.histories.get(id),model=modelFor(id,h);
  return start(kind,p,runId,model,model.initAlternate(main.c.checkpoint,opts.branch,main.c.branch),h,reviewedIdentity);
 })}
 function resolve(p,kind){const a=p.value.active;assert(a,'No active Accord run');const tier=JSON.parse(a.payload).context.tier,h=kind==='ranked'?p.tiers.get(tier).histories.get(a.theatreId):emptyHistory(),model=modelFor(a.theatreId,h);return {a,h,model,state:model.restore(a.payload)}}
 function apply(kind,runId,command,reviewedIdentity){return safe(()=>{
  const p=current(kind),old=p.value;exactReview(kind,reviewedIdentity,true);const {a,h,model,state}=resolve(p,kind);assert(a.runId===runId,'Active Accord run changed');
  const out=model.apply(state,command);assert(out?.ok,out?.reason??'Accord action refused');
  const next={...old,revision:old.revision+1,active:{...a,payload:model.serialize(out.state)}};
  if(model.view(out.state).phase!=='complete')return write(kind,next);
  const c=model.completion(out.state),completedView=model.view(out.state);next.active=null;
  if(kind==='ranked'){
   next.records=copy(old.records);const row=next.records[c.tier]??={theatres:{}},rec={runId,priorPin:h.pin,payload:model.serialize(out.state)};
   if(c.path==='main'){assert(!row.theatres[c.theatreId],'Theatre already awarded');row.theatres[c.theatreId]={main:rec,alternate:null};}
   else {const t=row.theatres[c.theatreId];assert(t&&t.alternate===null,'Alternate branch already awarded');t.alternate=rec;}
  }
  const priorRewards=kind==='ranked'?rewardsFor(p.tiers.get(c.tier)??inspectTier(blankRows(),c.tier)):[],nextRewards=kind==='ranked'?rewardsFor(inspectTier(next.records[c.tier],c.tier)):[];
  const earnedRewards=nextRewards.flatMap(now=>{
   const before=priorRewards.find(x=>x.actId===now.actId);
   return [...(now.sealEarned&&!before?.sealEarned?[{actId:now.actId,kind:'act-seal',label:now.sealLabel}]:[]),...(now.routesEarned&&!before?.routesEarned?[{actId:now.actId,kind:'route-mastery',label:now.routeLabel}]:[])];
  });
  const saved=write(kind,next);return {...saved,completed:copy(c),completedState:copy(out.state),completedView:copy(completedView),earnedRewards};
 })}
 function abandon(kind,runId,reviewedIdentity){return safe(()=>{const p=current(kind);exactReview(kind,reviewedIdentity,true);assert(p.value.active?.runId===runId,'Active Accord run changed');return write(kind,{...p.value,revision:p.value.revision+1,active:null});})}
 function station(t,index,kind,gate){
  const earned=index?.mains.get(t.id)?.c??null,alternate=index?.alternates.get(t.id)?.c??null,isNext=index?.next===t.id;
  const status=earned?'cleared':!ready(t)?'draft':kind==='practice'?'practice':isNext&&gate?'next':'locked';
  const history=index&&(earned||isNext)?index.histories.get(t.id):null,source=t.entryPolicy?.[t.operations.opener.fronts[0]]??'default';
  const marks=history?.marks??[],a=marks.filter(x=>x==='anchor').length,p=marks.length-a;
  const entryForecast=history?(source==='previous'?marks.at(-1)??'default':source==='majority'?a===p?'default':a>p?'anchor':'passage':'default'):null;
  return {theatreId:t.id,actId:t.actId??'accord',title:t.title,brief:t.brief,palette:t.palette??null,status,qualification:ready(t)?'qualified':'draft',entryForecast,
   branch:earned?.branch??null,alternate:alternate?.branch??null,mainTicks:earned?.ticks??null,signatureCount:earned?.signatureCount??0,
   frontCount:fronts(t).length,selectedFrontCounts:{anchor:t.operations.opener.fronts.length+t.operations.anchor.fronts.length+t.operations.climax.fronts.length,passage:t.operations.opener.fronts.length+t.operations.passage.fronts.length+t.operations.climax.fronts.length},
   branchFrontCounts:{anchor:t.operations.anchor.fronts.length,passage:t.operations.passage.fronts.length},rankedSignatureRequired:copy(t.rankedSignatureRequired??[]),practiceAvailable:ready(t),
   reason:status==='draft'?'This theatre is still under qualification.':status==='locked'?(isNext?'Clear a full Conclave route at this or a higher difficulty.':'Complete the preceding theatre.'):''
  };
 }
 function rewardsFor(index){
  const groups=new Map();for(const t of catalogue){const id=t.actId??'accord',g=groups.get(id)??[];g.push(t.id);groups.set(id,g);}
  return [...groups].map(([actId,theatreIds])=>{
   const meta=FRACTURE_ACTS.find(a=>a.id===actId)??{title:'Accord',subtitle:'',sealLabel:'Accord Seal',routeLabel:'Two Paths'},cleared=theatreIds.filter(id=>index.mains.has(id)).length,alternateCleared=theatreIds.filter(id=>index.alternates.has(id)).length;
   return {actId,title:meta.title,subtitle:meta.subtitle,sealLabel:meta.sealLabel,routeLabel:meta.routeLabel,theatreCount:theatreIds.length,cleared,alternateCleared,sealEarned:cleared===theatreIds.length,routesEarned:cleared===theatreIds.length&&alternateCleared===theatreIds.length};
  });
 }
 function progress(tier){assert(FRACTURE_TIERS.includes(tier),'Unknown Accord tier');const p=current('ranked'),i=p.tiers.get(tier)??inspectTier(blankRows(),tier),gate=i.mains.size>0||fractureRankedUnlocked(readConclave(),tier);
  return {tier,nextTheatre:i.next,complete:i.next===null,earned:ids.filter(id=>i.mains.has(id)).map(id=>({theatreId:id,branch:i.mains.get(id).c.branch,alternate:i.alternates.get(id)?.c.branch??null,ticks:i.mains.get(id).c.ticks,signatureCount:i.mains.get(id).c.signatureCount})),routeMarks:copy(i.history.marks),carry:i.history.carry,rewards:rewardsFor(i),stations:catalogue.map(t=>station(t,i,'ranked',gate))};
 }
 function atlas(kind,tier){assert(FRACTURE_TIERS.includes(tier)&&modes.includes(kind),'Unknown Accord atlas mode');if(kind==='ranked')return progress(tier);current('practice');return {tier,stations:catalogue.map(t=>station(t,null,'practice',true))};}
 function rankedTheatreState(tier,theatreId){
  assert(FRACTURE_TIERS.includes(tier)&&get(theatreId),'Unknown Accord theatre record');const p=current('ranked'),i=p.tiers.get(tier),main=i?.mains.get(theatreId);
  if(!main)return null;const h=i.histories.get(theatreId),model=modelFor(theatreId,h),alternate=i.alternates.get(theatreId);
  return {main:model.view(main.s),alternate:alternate?model.view(alternate.s):null};
 }
 function activeView(kind){const p=current(kind);if(!p.value.active)return null;const a=resolve(p,kind);return a.model.view(a.state)}
 return {load,beginMain,beginPractice,beginAlternate,apply,abandon,progress,atlas,rankedTheatreState,activeView,identity:k=>observed.get(k)};
}
