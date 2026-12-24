import {FRACTURE_TIERS,WEFT,fractureBrief} from './fracture-campaign-catalog.mjs';
import {DOCTRINE_TREE} from './doctrines.mjs';
const SCHEMA=1, branches=['anchor','passage'],ids=DOCTRINE_TREE.map(x=>x.id);
const copy=x=>structuredClone(x),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),int=(v,min=0,max=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x),keys=(x,list)=>object(x)&&Object.keys(x).length===list.length&&list.every(k=>Object.hasOwn(x,k));
const assert=(ok,message)=>{if(!ok)throw Error(message)};
const hash=x=>{let h=2166136261;for(const c of JSON.stringify(x))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const idFor=x=>hash(x).toString(16).padStart(8,'0');

const styles=['expansion','defensive','cut'],summaryKeys=['paidOrders','transferUnits','committedUnits','neutralCaptures','firstNeutralTick','holdTicks','relayScore','rivalCaptures','ownSupplyCuts','rivalSupplyCuts','reconnections','firstGoalTick'];
const cleanSummary=x=>Object.fromEntries(summaryKeys.map(k=>[k,int(x?.[k],0,1000000000)?x[k]:0]));
const goodSummary=x=>keys(x,summaryKeys)&&Object.values(x).every(v=>int(v,0,1000000000));
const token=x=>typeof x==='string'&&x.length>0&&x.length<=200;
const pinOK=x=>keys(x,['id','entryId','rules','identity'])&&[x.id,x.entryId,x.rules,x.identity].every(token);
const normalizedLoadouts=x=>[...new Set((x??[]).map(v=>typeof v==='string'?v:typeof v?.loadout==='string'?v.loadout:typeof v?.id==='string'?v.id:null).filter(v=>ids.includes(v)))];
const fail=e=>({ok:false,reason:e instanceof Error?e.message:String(e)});
/**
 * Pure event-sourced campaign controller. Battle adapter is trusted local code, not UI input.
 * Every newly earned result requires exact battle transition, terminal replay and configuration validation.
 * Historical compact receipts are offline local achievements, not tamper-proof signatures.
 */
export function createFractureCampaign(adapter,{theatre=WEFT,history=null}={}){
 theatre=copy(theatre);assert(keys(theatre.operations,['opener','anchor','passage','climax'])&&Object.values(theatre.operations).every(o=>Array.isArray(o.fronts)&&o.fronts.length>0&&o.fronts.every(token)),'Invalid theatre itinerary');
 const allFronts=Object.values(theatre.operations).flatMap(x=>x.fronts),openerCount=theatre.operations.opener.fronts.length;
 assert(token(theatre.id)&&int(theatre.revision,1)&&int(theatre.seed,0,4294967295)&&allFronts.length>=4&&allFronts.length<=40&&new Set(allFronts).size===allFronts.length,'Invalid theatre catalogue');
 const prior=history?copy(history):{carry:null,marks:[],summaries:[]};
 assert((prior.carry===null||int(prior.carry,0,1))&&Array.isArray(prior.marks)&&prior.marks.length<=24&&prior.marks.every(m=>branches.includes(m))&&Array.isArray(prior.summaries)&&prior.summaries.length<=2&&prior.summaries.every(goodSummary),'Invalid prior theatre history');
 const signatureRequired=id=>theatre.rankedSignatureRequired?.includes(id)===true;
 assert(Array.isArray(theatre.rankedSignatureRequired??[])&&new Set(theatre.rankedSignatureRequired??[]).size===(theatre.rankedSignatureRequired??[]).length&&(theatre.rankedSignatureRequired??[]).every(id=>allFronts.includes(id)),'Unknown keystone front');
 assert(!theatre.entryPolicy||object(theatre.entryPolicy)&&Object.entries(theatre.entryPolicy).every(([id,policy])=>allFronts.includes(id)&&['default','previous','branch','majority'].includes(policy)),'Invalid authored entry policy');
 for(const k of ['frontFor','availableFrontLoadouts','initFront','serializeFront','inspectFront','validateFrontTransition','verifyTerminal'])assert(typeof adapter?.[k]==='function','Battle adapter missing '+k);
 function spec(id){const f=adapter.frontFor(id);assert(allFronts.includes(id)&&f?.id===id,'Unknown Accord front');return f}
 function legalFront(id){return normalizedLoadouts(adapter.availableFrontLoadouts(id))}
 function compatible(frontIds){return ids.filter(d=>frontIds.every(f=>legalFront(f).includes(d)))}
 function entryIds(id){const f=spec(id),a=f.entryIds??f.entries?.map(e=>typeof e==='string'?e:e.id);assert(Array.isArray(a)&&a.includes('default')&&new Set(a).size===a.length&&a.every(v=>typeof v==='string'&&v.length<=40),'Invalid Accord entry catalogue');return a}
 function candidateSets(id,entryId){
  const f=spec(id),entry=f.entries?.find(x=>x.id===entryId),c=entry?.rivalPackages??(entryId==='default'?f.rivalPackages:null);assert(object(c)&&Object.keys(c).length>=1&&Object.keys(c).length<=2,'Invalid rival catalogue');
  return Object.fromEntries(Object.keys(c).sort().map(owner=>{const options=c[owner];assert(Array.isArray(options)&&options.length>=1&&options.length<=5&&options.every(v=>keys(v,['doctrine','policy'])&&adapter.availableFrontLoadouts(id,entryId).some(loadout=>same(typeof loadout==='object'&&!Array.isArray(loadout)?loadout.loadout??loadout.id:loadout,v.doctrine))&&styles.includes(v.policy)),'Invalid role-compatible rival forecast');return [owner,copy(options)]}));
 }
 function stance(receipts){
  const last=[...prior.summaries,...receipts.map(x=>x.summary)].slice(-2),sum=k=>last.reduce((n,v)=>n+v[k],0);
  if(!last.length)return {label:'Authored opening',preferred:null};
  if(sum('neutralCaptures')>=3||last.some(v=>v.firstNeutralTick>0&&v.firstNeutralTick<=300))return {label:'Earlier neutral expansion exposed supply',preferred:'cut'};
  if(sum('committedUnits')>sum('transferUnits')/3||sum('relayScore')>=50)return {label:'Earlier reserve and Circuit focus',preferred:'expansion'};
  if(sum('holdTicks')>=200)return {label:'Earlier sustained claim control',preferred:'cut'};
  return {label:'Earlier direct territorial pressure',preferred:'defensive'};
 }
 function forecast(ctx,d){
  const reason=stance(d.receipts);
  return d.fronts.map(frontId=>{
   const i=d.fronts.indexOf(frontId),entryId=entryFor(ctx,d,i,d.entry),possible=candidateSets(frontId,entryId),chosen={};
   for(const [owner,options] of Object.entries(possible)){
    const preferred=ctx.tier==='learning'||!reason.preferred?options:options.filter(v=>v.policy===reason.preferred);
    const pool=preferred.length?preferred:options;
    chosen[owner]=copy(ctx.tier==='learning'?options[0]:pool[hash([ctx.seed,ctx.tier,d.stage,frontId,owner,d.branch,[...prior.summaries,...d.receipts.map(x=>x.summary)].slice(-2)])%pool.length]);
   }
   return {frontId,possible,chosen,reason:ctx.tier==='learning'?'Authored Learning package':reason.label};
  });
 }
 function contextOK(c){
  assert(keys(c,['kind','path','tier','seed','carry','practiceFront','practiceEntry','origin'])&&['ranked','practice'].includes(c.kind)&&FRACTURE_TIERS.includes(c.tier)&&int(c.seed,0,4294967295)&&int(c.carry,0,1),'Invalid Accord context');
  if(c.kind==='ranked')assert(['main','alternate'].includes(c.path)&&c.seed===theatre.seed&&c.practiceFront===null&&c.practiceEntry===null&&(prior.carry===null||c.carry===prior.carry),'Invalid ranked configuration');
  else assert(c.path==='practice'&&c.origin===null&&c.carry===0&&allFronts.includes(c.practiceFront)&&entryIds(c.practiceFront).includes(c.practiceEntry),'Invalid Practice configuration');
  if(c.path==='alternate')assert(keys(c.origin,['context','events','branch'])&&branches.includes(c.origin.branch)&&c.origin.context?.path==='main'&&c.origin.context?.tier===c.tier&&c.origin.context?.seed===c.seed&&c.origin.context?.carry===c.carry&&Array.isArray(c.origin.events)&&c.origin.events.length<=openerCount+12,'Invalid branch checkpoint');
  else assert(c.origin===null,'Unexpected branch checkpoint');
 }
 function frontList(ctx,d){return ctx.path==='practice'?[ctx.practiceFront]:theatre.operations[d.stage].fronts}
 function remain(ctx,d){if(ctx.path==='practice')return [ctx.practiceFront];if(d.stage==='opener')return allFronts;if(d.stage==='climax')return theatre.operations.climax.fronts;if(branches.includes(d.stage))return [...theatre.operations[d.stage].fronts,...(ctx.path==='alternate'?[]:theatre.operations.climax.fronts)];return []}
 function authoredEntry(ctx,d,i){
  const id=d.fronts[i];if(ctx.path==='practice')return ctx.practiceEntry;
  const source=theatre.entryPolicy?.[id]??(d.stage==='climax'&&i===0?'branch':'default');
  let mark='default';
  if(source==='branch')mark=d.branch;
  else if(source==='previous')mark=prior.marks.at(-1)??'default';
  else if(source==='majority'){const a=prior.marks.filter(m=>m==='anchor').length,p=prior.marks.length-a;mark=a===p?'default':a>p?'anchor':'passage';}
  else assert(source==='default','Unknown authored entry policy');
  assert(entryIds(id).includes(mark),'Required authored entry variant unavailable');return mark;
 }
 function baseEntry(ctx,d){return authoredEntry(ctx,d,0)}
 function availableEntries(ctx,d){const base=baseEntry(ctx,d),options=entryIds(d.fronts[0]),alternate=base==='default'?'rechart':base+'-rechart';return [base,...(options.includes(alternate)?[alternate]:[])];}
 function newPlan(ctx,d,stage){d.stage=stage;d.fronts=frontList(ctx,d);d.cursor=0;d.phase='planning';d.surveyed=false;d.refitted=false;d.recharted=false;d.entry=baseEntry(ctx,d);d.committed=null;d.forecast=forecast(ctx,d);}
 function entryFor(ctx,d,i,firstEntry){const entryList=entryIds(d.fronts[i]),entry=i===0?firstEntry:authoredEntry(ctx,d,i);assert(entryList.includes(entry),'Invalid committed entry');return entry;}
 function config(ctx,d){
  assert(d.committed&&d.cursor<d.fronts.length,'No committed front');const frontId=d.fronts[d.cursor],preferred=entryFor(ctx,d,d.cursor,d.committed.entry);
  return {frontId,tier:ctx.tier,seed:hash([ctx.seed,ctx.tier,frontId,preferred]),doctrine:d.committed.doctrine,entryId:preferred,rivals:copy(d.committed.rivals[d.cursor])};
 }
 function receiptOK(r,cfg){return keys(r,['frontId','config','frontPin','terminalIdentity','tick','signatureEarned','summary','receiptId'])&&r.frontId===cfg.frontId&&same(r.config,cfg)&&pinOK(r.frontPin)&&r.frontPin.id===cfg.frontId&&r.frontPin.entryId===cfg.entryId&&same(r.frontPin,spec(cfg.frontId).entries.find(e=>e.id===cfg.entryId)?.mapPin)&&token(r.terminalIdentity)&&int(r.tick,1,18000)&&typeof r.signatureEarned==='boolean'&&goodSummary(r.summary)&&r.receiptId===idFor([r.config,r.frontPin,r.terminalIdentity,r.tick,r.signatureEarned,r.summary])}
 function applyEvent(ctx,d,e){
  assert(object(e)&&typeof e.type==='string','Invalid strategic event');
  switch(e.type){
   case 'choose-doctrine':assert(keys(e,['type','doctrine'])&&d.phase==='planning'&&!d.committed&&d.receipts.length===0&&d.doctrine===null&&compatible(remain(ctx,d)).includes(e.doctrine),'Doctrine unavailable for remaining fronts');d.doctrine=e.doctrine;break;
   case 'survey':assert(keys(e,['type'])&&d.phase==='planning'&&!d.surveyed&&d.seals>0,'Survey unavailable');d.seals--;d.surveyed=true;break;
   case 'refit':assert(keys(e,['type','doctrine'])&&d.phase==='planning'&&d.receipts.length>0&&!d.refitted&&d.seals>0&&d.doctrine!==e.doctrine&&compatible(remain(ctx,d)).includes(e.doctrine),'Refit unavailable');d.seals--;d.refitted=true;d.doctrine=e.doctrine;break;
   case 'rechart':assert(keys(e,['type','entryId'])&&d.phase==='planning'&&!d.recharted&&d.seals>0&&e.entryId!==baseEntry(ctx,d)&&availableEntries(ctx,d).includes(e.entryId),'Rechart unavailable');d.seals--;d.recharted=true;d.entry=e.entryId;d.forecast=forecast(ctx,d);break;
   case 'lock-operation':assert(keys(e,['type'])&&d.phase==='planning'&&compatible(remain(ctx,d)).includes(d.doctrine),'A legal doctrine commitment is required');d.committed={doctrine:d.doctrine,entry:d.entry,rivals:d.forecast.map(x=>copy(x.chosen))};d.phase='ready';break;
   case 'choose-branch':assert(keys(e,['type','branch'])&&d.phase==='branch-choice'&&branches.includes(e.branch)&&(ctx.path!=='alternate'||e.branch!==ctx.origin.branch),'Branch unavailable');d.branch=e.branch;newPlan(ctx,d,e.branch);break;
   case 'win':{
    assert(keys(e,['type','receipt'])&&d.phase==='ready'&&receiptOK(e.receipt,config(ctx,d))&&(ctx.kind!=='ranked'||!signatureRequired(e.receipt.frontId)||e.receipt.signatureEarned)&&!d.receipts.some(x=>x.frontId===e.receipt.frontId),'Invalid compact front receipt');
    d.receipts.push(copy(e.receipt));d.cursor++;
    if(d.cursor<d.fronts.length)break;
    if(ctx.path==='practice'||ctx.path==='alternate'&&branches.includes(d.stage)||d.stage==='climax'){d.phase='complete';break;}
    if(d.stage==='opener'){d.phase='branch-choice';d.committed=null;d.checkpointReceiptCount=d.receipts.length;break;}
    newPlan(ctx,d,'climax');break;
   }
   default:throw Error('Unknown strategic event');
  }
  assert(int(d.seals,0,3),'Invalid Charter Seal balance');
 }
 function derive(ctx,events){
  contextOK(ctx);assert(Array.isArray(events)&&events.length<=allFronts.length+24,'Accord strategic history exceeds limit');
  const d={phase:'planning',stage:ctx.path==='practice'?'practice':'opener',branch:null,seals:2+ctx.carry,initialSeals:2+ctx.carry,doctrine:null,receipts:[],checkpointReceiptCount:0,checkpointEvents:null};
  newPlan(ctx,d,d.stage);
  if(ctx.path==='alternate'){
   // Opening receipt history is a bounded immutable checkpoint; it is not replayed as combat.
   const old=derive(ctx.origin.context,ctx.origin.events);
   assert(old.phase==='branch-choice'&&old.receipts.length===openerCount&&old.branch===null,'Branch checkpoint must be the verified opening decision');
   for(const e of ctx.origin.events)applyEvent(ctx,d,e);
  }
  for(let i=0;i<events.length;i++){
   const e=events[i];if(e.type==='choose-branch'&&ctx.path==='main')d.checkpointEvents=copy(events.slice(0,i));
   applyEvent(ctx,d,e);
  }
  return d;
 }
 function ctxSignatureIncomplete(ctx,cfg,t){return ctx.kind==='ranked'&&signatureRequired(cfg.frontId)&&t.ordinaryClear===true&&t.signatureEarned===false;}
 function validateState(s){
  assert(keys(s,['schema','theatre','revision','context','events','active','attempts'])&&s.schema===SCHEMA&&s.theatre===theatre.id&&s.revision===theatre.revision&&int(s.attempts,0,1000000000),'Invalid Accord state');
  const d=derive(s.context,s.events);if(s.active!==null){
   assert(d.phase==='ready'&&keys(s.active,['config','payload','status'])&&same(s.active.config,config(s.context,d))&&typeof s.active.payload==='string'&&['battle','defeated','objective-incomplete'].includes(s.active.status),'Invalid active front custody');
   const a=adapter.inspectFront(s.active.payload,s.active.config);assert(a?.ok&&int(a.tick,0,18000),'Invalid active battle replay');
   if(s.active.status==='battle')assert(a.phase==='battle','Active battle has terminal result');
   else {const terminal=adapter.verifyTerminal(s.active.payload,s.active.config);assert(terminal?.ok&&terminal.conserved===true&&(s.active.status==='defeated'?terminal.ordinaryClear===false:ctxSignatureIncomplete(s.context,s.active.config,terminal)),'Terminal state lacks actual failed or incomplete objective result');}
  }
  return d;
 }
 const make=(ctx,events=[])=>({schema:SCHEMA,theatre:theatre.id,revision:theatre.revision,context:copy(ctx),events:copy(events),active:null,attempts:0});
 function init({kind='ranked',tier='learning',seed,carry=0,practiceFront=null,practiceEntry='default'}={}){
  assert(kind==='practice'||kind==='ranked','Unknown Accord mode');const c={kind,path:kind==='practice'?'practice':'main',tier,seed:kind==='ranked'?theatre.seed:seed??theatre.seed,carry,practiceFront:kind==='practice'?practiceFront:null,practiceEntry:kind==='practice'?practiceEntry:null,origin:null};
  if(kind==='ranked')assert(seed===undefined||seed===theatre.seed,'Ranked seed is fixed');
  const s=make(c);validateState(s);return s;
 }
 function checkpoint(s){
  const d=validateState(s);if(s.context.path!=='main')return null;
  const events=d.phase==='branch-choice'?s.events:d.checkpointEvents;if(!events)return null;
  return {context:copy(s.context),events:copy(events)};
 }
 function initAlternate(cp,branch,mainBranch){
  assert(keys(cp,['context','events'])&&branches.includes(mainBranch)&&branches.includes(branch)&&branch!==mainBranch,'Choose the other branch');
  const d=derive(cp.context,cp.events);assert(cp.context.kind==='ranked'&&cp.context.path==='main'&&d.phase==='branch-choice','Ranked opening checkpoint required');
  const c={...copy(cp.context),path:'alternate',origin:{...copy(cp),branch:mainBranch}};
  const s=make(c,[{type:'choose-branch',branch}]);validateState(s);return s;
 }
 function newBattle(cfg){
  const value=adapter.initFront(cfg.frontId,{tier:cfg.tier,seed:cfg.seed,doctrine:cfg.doctrine,entryId:cfg.entryId,rivals:copy(cfg.rivals)});
  const payload=adapter.serializeFront(value),a=adapter.inspectFront(payload,cfg);
  assert(typeof payload==='string'&&a?.ok&&a.phase==='battle'&&a.tick===0,'Battle adapter failed to create exact initial front');
  return {config:copy(cfg),payload,status:'battle'};
 }
 function apply(s,command){
  try {
   const d=validateState(s),n=copy(s),ctx=n.context;assert(object(command),'Invalid Accord action');
   switch(command.type){
    case 'begin-front':assert(keys(command,['type'])&&!n.active&&d.phase==='ready','Front not ready');n.active=newBattle(config(ctx,d));break;
    case 'checkpoint-battle':case 'finish-front':{
     assert(keys(command,['type','payload'])&&n.active?.status==='battle'&&typeof command.payload==='string','Active battle required');
     const cfg=n.active.config;const transition=adapter.validateFrontTransition(n.active.payload,command.payload,cfg);assert(transition===true||transition?.ok===true,'Unverified battle transition');
     const a=adapter.inspectFront(command.payload,cfg);assert(a?.ok,'Invalid battle replay');
     if(command.type==='checkpoint-battle'){assert(a.phase==='battle','Terminal battle requires result transaction');n.active.payload=command.payload;break;}
     const t=adapter.verifyTerminal(command.payload,cfg);assert(t?.ok&&t.conserved===true&&typeof t.ordinaryClear==='boolean'&&typeof t.signatureEarned==='boolean'&&int(t.tick,1,18000)&&t.tick===a.tick&&a.phase!=='battle','Verified terminal result required');
     if(!t.ordinaryClear){assert(!t.signatureEarned,'A defeated front cannot earn mastery');n.active={config:copy(cfg),payload:command.payload,status:'defeated'};break;}
     if(ctxSignatureIncomplete(ctx,cfg,t)){n.active={config:copy(cfg),payload:command.payload,status:'objective-incomplete'};break;}
     assert(pinOK(t.frontPin)&&t.frontPin.id===cfg.frontId&&t.frontPin.entryId===cfg.entryId&&same(t.frontPin,spec(cfg.frontId).entries.find(e=>e.id===cfg.entryId)?.mapPin)&&t.frontId===cfg.frontId&&token(t.terminalIdentity),'Terminal front identity changed');
     const r={frontId:cfg.frontId,config:copy(cfg),frontPin:copy(t.frontPin),terminalIdentity:t.terminalIdentity,tick:t.tick,signatureEarned:t.signatureEarned,summary:cleanSummary(t.summary)};
     r.receiptId=idFor([r.config,r.frontPin,r.terminalIdentity,r.tick,r.signatureEarned,r.summary]);n.events.push({type:'win',receipt:r});n.active=null;break;
    }
    case 'retry-front':assert(keys(command,['type'])&&['defeated','objective-incomplete'].includes(n.active?.status),'No terminal front to retry');n.active=newBattle(n.active.config);n.attempts++;break;
    case 'withdraw-theatre':assert(keys(command,['type'])&&ctx.path==='main'&&d.phase!=='complete','Withdrawal unavailable');return {ok:true,state:init({kind:ctx.kind,tier:ctx.tier,carry:ctx.carry})};
    case 'choose-doctrine':
     assert(!n.active&&d.phase==='planning'&&d.receipts.length===0,'Initial doctrine no longer editable');
     // Replace the pending choice, not an unbounded history of menu taps.
     n.events=n.events.filter(e=>e.type!=='choose-doctrine');n.events.push(copy(command));break;
    case 'survey':case 'refit':case 'rechart':case 'lock-operation':case 'choose-branch':
     assert(!n.active,'Finish or withdraw the active battle first');n.events.push(copy(command));break;
    default:throw Error('Unknown Accord action');
   }
   validateState(n);return {ok:true,state:n};
  }catch(e){return fail(e);}
 }
 function view(s){
  const d=validateState(s),ctx=s.context,phase=s.active?.status??d.phase,completedReceipts=ctx.path==='alternate'?d.receipts.slice(openerCount):d.receipts;
  const planning=d.phase==='planning',ready=d.phase==='ready',showForecast=planning||ready;
  const actual=showForecast&&(d.surveyed||!!d.committed);
  return {kind:ctx.kind,path:ctx.path,tier:ctx.tier,theatreId:theatre.id,title:theatre.title,phase,operationId:d.stage,operationTitle:ctx.path==='practice'?adapter.frontFor(ctx.practiceFront)?.title??fractureBrief(ctx.practiceFront)?.title??ctx.practiceFront:theatre.operations[d.stage].title,
   frontId:ready||planning?d.fronts[d.cursor]:null,frontIndex:d.cursor,frontCount:d.fronts.length,fronts:copy(d.fronts),frontRequirements:d.fronts.map(frontId=>({frontId,rankedSignatureRequired:ctx.kind==='ranked'&&signatureRequired(frontId)})),branch:d.branch,
   charter:{seals:d.seals,initial:d.initialSeals,spent:d.initialSeals-d.seals,carry:Math.min(1,d.seals),surveyed:d.surveyed,refitted:d.refitted,recharted:d.recharted},
   doctrine:d.doctrine,legalDoctrines:planning?compatible(remain(ctx,d)):[],canChooseDoctrine:planning&&d.receipts.length===0,canSurvey:planning&&!d.surveyed&&d.seals>0,canRefit:planning&&d.receipts.length>0&&!d.refitted&&d.seals>0&&compatible(remain(ctx,d)).some(x=>x!==d.doctrine),canRechart:planning&&!d.recharted&&d.seals>0&&availableEntries(ctx,d).length>1,
   entryOptions:planning?availableEntries(ctx,d):[],selectedEntry:d.entry,
   rivalForecast:showForecast?d.forecast.map(x=>({frontId:x.frontId,possible:copy(x.possible),reason:x.reason})):[],actualRivals:actual?d.forecast.map(x=>({frontId:x.frontId,rivals:copy(x.chosen)})):null,
   branchOptions:d.phase==='branch-choice'?branches.map(b=>copy(theatre.operations[b])):[],receipts:copy(completedReceipts),openingCheckpoint:d.phase==='branch-choice'?checkpoint(s):null,
   rankedSignatureRequired:ctx.kind==='ranked'&&signatureRequired(d.fronts[d.cursor]),resultNotice:phase==='objective-incomplete'?'Battle won; Accord objective not fulfilled. Retry the objective or withdraw.':null,attempts:s.attempts,activeConfig:s.active?copy(s.active.config):ready?config(ctx,d):null,activePayload:s.active?.payload??null,completedTicks:completedReceipts.reduce((n,r)=>n+r.tick,0),signatureCount:completedReceipts.filter(r=>r.signatureEarned).length};
 }
 const serialize=s=>{validateState(s);return JSON.stringify(s)};
 function restore(payload){try{const s=typeof payload==='string'?JSON.parse(payload):copy(payload);validateState(s);return s;}catch{return null}}
 function completion(s){const v=view(s);assert(v.phase==='complete','Accord not complete');const cp=s.context.path==='main'?checkpoint(s):null;return {kind:v.kind,path:v.path,tier:v.tier,theatreId:theatre.id,branch:v.branch,carryOut:v.charter.carry,closingSummaries:v.receipts.slice(-2).map(r=>copy(r.summary)),receiptIds:v.receipts.map(r=>r.receiptId),ticks:v.completedTicks,signatureCount:v.signatureCount,frontCount:v.receipts.length,checkpoint:cp};}
 return {init,initAlternate,view,apply,serialize,restore,checkpoint,completion};
}
