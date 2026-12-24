import test from 'node:test';
import assert from 'node:assert/strict';
import {createFractureCampaign} from '../src/fracture-campaign.mjs';
import {WEFT,WEFT_LEGACY,SABLE,LITANY,FRACTURE_THEATRES,FRACTURE_FRONT_BRIEFS} from '../src/fracture-campaign-catalog.mjs';
import {fractureCampaignStore,FRACTURE_KEYS} from '../src/fracture-campaign-store.mjs';
import {scalableFractureStore} from '../src/fracture-campaign-scale-store.mjs';
// Explicit synthetic six-theatre catalogues and fixture battle adapter.
// These prove scalable campaign custody, NOT playable authored maps or duration.
const copy=x=>structuredClone(x),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const mk=(i,dense=false)=>{const id='fixture-theatre-'+i,op=(k,n)=>({id:k,title:k,fronts:Array.from({length:n},(_,j)=>id+'-'+k+'-'+(j+1)),...(['anchor','passage'].includes(k)?{mark:k,consequence:'Fixture '+k}:{})});
 const operations={opener:op('opener',dense?2:i%2?2:1),anchor:op('anchor',dense?2:i%2?1:2),passage:op('passage',2),climax:op('climax',dense?3:2)};
 return {id,revision:1,title:'Fixture '+i,seed:WEFT.seed+i,operations,entryPolicy:{[operations.opener.fronts[0]]:'previous',[operations.climax.fronts[0]]:'branch',...(i===6?{[operations.climax.fronts[1]]:'majority'}:{})},rankedSignatureRequired:[operations.opener.fronts[0]]};};
const theatres=[WEFT,...[2,3,4,5,6].map(i=>mk(i))],denseTheatres=[WEFT,...[2,3,4,5,6].map(i=>mk(i,true))],ids=theatres.map(t=>t.id),all=[...new Set([...theatres,...denseTheatres,...FRACTURE_THEATRES].flatMap(t=>Object.values(t.operations).flatMap(o=>o.fronts)))];
const packages={copper:[{doctrine:'basic',policy:'expansion'},{doctrine:'logistics',policy:'cut'},{doctrine:'fortification',policy:'defensive'}]};
const entries=id=>id.startsWith('weft-')?(id==='weft-climax-1'?['default','anchor','passage','anchor-rechart','passage-rechart']:['weft-opening-1','weft-anchor-1','weft-passage-1'].includes(id)?['default','rechart']:['default']):(/^(sable|ash)-/.test(id)?(/-(opening|climax)-1$/.test(id)?['default','anchor','passage','anchor-rechart','passage-rechart']:/-(anchor|passage)-1$/.test(id)?['default','rechart']:id==='ash-climax-3'?['default','anchor','passage']:['default']):['default','rechart','anchor','passage','anchor-rechart','passage-rechart']);
const adapter={frontFor(id){if(!all.includes(id))return null;const entryIds=entries(id);return {id,entryIds,rivalPackages:copy(packages),entries:entryIds.map(e=>({id:e,mapPin:{id,entryId:e,rules:'fixture',identity:id+'-'+e},rivalPackages:copy(packages)}))}},
 availableFrontLoadouts:()=>['basic','logistics','fortification'],
 initFront:(frontId,opts)=>({config:{frontId,...opts},phase:'battle',tick:0,history:[],signature:false}),
 serializeFront:s=>JSON.stringify(s),
 inspectFront(raw,expected){try{const x=JSON.parse(raw);return same(x.config,expected)&&Number.isSafeInteger(x.tick)&&x.tick>=0&&['battle','won','defeated'].includes(x.phase)?{ok:true,phase:x.phase,tick:x.tick}:null}catch{return null}},
 validateFrontTransition(prev,next,expected){const a=JSON.parse(prev),b=JSON.parse(next);return {ok:!!this.inspectFront(prev,expected)&&!!this.inspectFront(next,expected)&&a.phase==='battle'&&a.tick<=b.tick&&a.history.every((v,i)=>v===b.history[i])}},
 verifyTerminal(raw,expected){const x=JSON.parse(raw);if(!this.inspectFront(raw,expected)||x.phase==='battle')return {ok:false};return {ok:true,frontId:expected.frontId,frontPin:{id:expected.frontId,entryId:expected.entryId,rules:'fixture',identity:expected.frontId+'-'+expected.entryId},terminalIdentity:'fixture-win-'+expected.frontId,ordinaryClear:x.phase==='won',signatureEarned:x.phase==='won'&&x.signature,conserved:true,tick:x.tick,summary:{paidOrders:4,transferUnits:40,neutralCaptures:4,firstNeutralTick:100}}}
};
const rank={records:{'conclave-war-pilot':{signal:{expert:{wins:1,signatureWins:1,fallbackWins:0,bestTicks:100,lastRunId:'fixture',lastVariant:'signature'}}}}};
const memory=()=>{const map=new Map();return {map,quota:false,getItem:k=>map.get(k)??null,setItem(k,v){if(this.quota)throw Object.assign(Error('fixture quota'),{name:'QuotaExceededError'});map.set(k,v)}}};
const cmd=(type,rest={})=>({type,...rest}),terminal=(payload,signature=true)=>JSON.stringify({...JSON.parse(payload),tick:2400,phase:'won',signature,history:['fixture-paid']});
const parseActive=r=>JSON.parse(r.value.active.payload);
function playStore(store,r,branch,{spend=false,ordinaryFirst=false,onFront=()=>{},kind='ranked'}={}){
 const act=(type,rest={})=>{const out=store.apply(kind,r.value.active.runId,cmd(type,rest),r.identity);assert.equal(out.ok,true,out.error);r=out};
 act('choose-doctrine',{doctrine:'basic'});
 if(spend){act('survey');act('rechart',{entryId:store.activeView(kind).entryOptions[1]});}
 let phase=store.activeView(kind).phase,first=true;
 while(r.value.active){
  const v=store.activeView(kind);phase=v.phase;
  if(phase==='planning'){if(spend&&v.operationId===branch&&v.canRefit)act('refit',{doctrine:'logistics'});act('lock-operation');}
  else if(phase==='branch-choice')act('choose-branch',{branch});
  else if(phase==='ready'){onFront(v.activeConfig,v);act('begin-front');const s=parseActive(r),raw=terminal(s.active.payload,!(ordinaryFirst&&first));act('finish-front',{payload:raw});first=false;}
  else if(phase==='objective-incomplete'){const cfg=v.activeConfig,seals=v.charter.seals;act('retry-front');assert.deepEqual(store.activeView(kind).activeConfig,cfg);assert.equal(store.activeView(kind).charter.seals,seals);act('finish-front',{payload:terminal(parseActive(r).active.payload,true)});}
  else throw Error('unexpected phase '+phase);
 }
 return r;
}
function alternate(store,r){const act=(type,rest={})=>{r=store.apply('ranked',r.value.active.runId,cmd(type,rest),r.identity);assert.equal(r.ok,true,r.error)};
 act('lock-operation');while(r.value.active){act('begin-front');act('finish-front',{payload:terminal(parseActive(r).active.payload)});}return r;}
const storeFor=(mem,opts={})=>scalableFractureStore(mem,{adapter,theatres,readConclave:()=>rank,canWrite:()=>true,...opts});

test('parameterized reducer uses variable fronts, explicit keystone fallback and Practice ordinary completion',()=>{
 const t=theatres[1],history={carry:1,marks:['anchor'],summaries:[]},model=createFractureCampaign(adapter,{theatre:t,history});
 let s=model.init({tier:'standard',carry:1});const act=(type,rest={})=>{const r=model.apply(s,cmd(type,rest));assert.ok(r.ok,r.reason);s=r.state};
 assert.equal(model.view(s).selectedEntry,'anchor');assert.equal(model.view(s).charter.seals,3);
 act('choose-doctrine',{doctrine:'basic'});act('lock-operation');act('begin-front');const cfg=s.active.config,raw=terminal(s.active.payload,false);act('finish-front',{payload:raw});
 assert.equal(model.view(s).phase,'objective-incomplete');assert.match(model.view(s).resultNotice,/Battle won/);assert.equal(model.view(s).receipts.length,0);assert.equal(model.view(s).charter.seals,3);
 const restored=model.restore(model.serialize(s));assert.equal(model.view(restored).phase,'objective-incomplete');
 act('retry-front');assert.deepEqual(s.active.config,cfg);assert.equal(model.view(s).charter.seals,3);act('finish-front',{payload:terminal(s.active.payload)});
 assert.equal(model.view(s).phase,'branch-choice');assert.equal(model.view(s).receipts.length,1);
 // Practice can choose any authored entry, and an ordinary genuine win is sufficient.
 let p=model.init({kind:'practice',tier:'expert',practiceFront:t.operations.opener.fronts[0],practiceEntry:'passage'});for(const action of [cmd('choose-doctrine',{doctrine:'basic'}),cmd('lock-operation'),cmd('begin-front')])p=model.apply(p,action).state;
 p=model.apply(p,cmd('finish-front',{payload:terminal(p.active.payload,false)})).state;assert.equal(model.view(p).phase,'complete');assert.equal(model.completion(p).signatureCount,0);
});
test('six theatres, ordered marks, bounded carry, prior forecast, final majority, alternative no path rewrite',()=>{
 const mem=memory(),store=storeFor(mem);store.load('ranked');const marks=['anchor','passage','anchor','passage','anchor','passage'];let frontCount=0,finalEntry=null;
 assert.equal(store.beginMain('ranked','skip',{tier:'standard',theatreId:ids[2]}).ok,false);
 for(let i=0;i<theatres.length;i++){
  const t=theatres[i],r=store.beginMain('ranked','main-'+i,{tier:'standard',theatreId:t.id});assert.ok(r.ok,r.error);
  const v=store.activeView('ranked');assert.equal(v.charter.seals,i===0?2:i===2?2:3);if(i>0){assert.equal(v.selectedEntry,marks[i-1]);assert.match(v.rivalForecast[0].reason,/Earlier neutral/);}
  const out=playStore(store,r,marks[i],{spend:i===1,ordinaryFirst:i===2,onFront:(c)=>{frontCount++;if(i===5&&c.frontId===t.operations.climax.fronts[1])finalEntry=c.entryId;}});
  assert.equal(out.completed.theatreId,t.id);assert.ok(out.completed.frontCount>0);
  assert.deepEqual(store.progress('standard').routeMarks,marks.slice(0,i+1));
  if(i===2){const before=store.progress('standard'),main=out.value.records.standard.theatres[ids[0]].main;
   const ar=store.beginAlternate('ranked','alternate-first',{tier:'standard',theatreId:ids[0],branch:'passage'});assert.ok(ar.ok,ar.error);const av=store.activeView('ranked');assert.equal(av.receipts.length,0);assert.equal(av.operationId,'passage');const ao=alternate(store,ar);assert.equal(ao.completed.frontCount,2);
   assert.deepEqual(ao.value.records.standard.theatres[ids[0]].main,main);const after=store.progress('standard');assert.deepEqual(after.routeMarks,before.routeMarks);assert.equal(after.carry,before.carry);assert.equal(after.nextTheatre,before.nextTheatre);
  }
 }
 const progress=store.progress('standard');assert.equal(progress.complete,true);assert.equal(progress.earned.length,6);assert.equal(finalEntry,'anchor');assert.equal(frontCount,theatres.reduce((n,t,i)=>n+t.operations.opener.fronts.length+t.operations[marks[i]].fronts.length+t.operations.climax.fronts.length,0));
 assert.equal(store.progress('expert').nextTheatre,ids[0]);assert.deepEqual(store.progress('expert').routeMarks,[]);
 assert.equal(store.beginMain('ranked','again',{tier:'standard'}).ok,false);assert.equal(store.load('ranked').ok,true);
 const raw=mem.getItem(FRACTURE_KEYS.ranked),tampered=JSON.parse(raw);tampered.records.standard.theatres[ids[0]].main.runId='changed-earlier-run';mem.setItem(FRACTURE_KEYS.ranked,JSON.stringify(tampered));assert.equal(store.load('ranked').ok,false);assert.equal(mem.getItem(FRACTURE_KEYS.ranked),JSON.stringify(tampered));
});
test('all 3 tiers and 6 theatres with all alternate routes fit compact envelope; exact raw CAS and quota',()=>{
 const mem=memory(),store=storeFor(mem,{theatres:denseTheatres});store.load('ranked');let peak=0,selected=0,alternates=0;
 for(const tier of ['learning','standard','expert'])for(let i=0;i<denseTheatres.length;i++){
  const t=denseTheatres[i],p=store.beginMain('ranked',tier+'-main-'+i,{tier});assert.ok(p.ok,p.error);const x=playStore(store,p,'anchor');selected+=x.completed.frontCount;peak=Math.max(peak,Buffer.byteLength(x.identity));
  const ar=store.beginAlternate('ranked',tier+'-alt-'+i,{tier,theatreId:t.id,branch:'passage'});assert.ok(ar.ok,ar.error);const y=alternate(store,ar);alternates+=y.completed.frontCount;peak=Math.max(peak,Buffer.byteLength(y.identity));
 }
 assert.equal(store.progress('learning').complete,true);assert.equal(store.progress('standard').complete,true);assert.equal(store.progress('expert').complete,true);
 console.log('synthetic compact capacity',JSON.stringify({peakBytes:peak,selected,alternates,tiers:3,theatres:6}));assert.ok(peak<1024*1024);assert.equal(selected,126);assert.equal(alternates,36);
 const p=store.load('practice');const a=store.beginPractice('practice','practice',{tier:'expert',frontId:theatres[5].operations.opener.fronts[0]});assert.ok(a.ok,a.error);
 const b=storeFor(mem,{theatres:denseTheatres});b.load('practice');const before=a.identity;const changed=store.apply('practice','practice',cmd('choose-doctrine',{doctrine:'basic'}),before);assert.ok(changed.ok);
 assert.equal(b.beginPractice('practice','other',{tier:'expert',frontId:theatres[0].operations.opener.fronts[0]},{reviewedIdentity:before}).ok,false);assert.equal(mem.getItem(FRACTURE_KEYS.practice),changed.identity);
 mem.quota=true;assert.equal(store.apply('practice','practice',cmd('lock-operation'),changed.identity).ok,false);assert.equal(mem.getItem(FRACTURE_KEYS.practice),changed.identity);mem.quota=false;
 assert.equal(store.apply('practice','practice',cmd('lock-operation'),changed.identity).ok,true);
});
test('legacy pilot read-only without opt-in; same catalogue migration preserves exact completed bytes and proceeds next',()=>{
 const mem=memory(),oldModel=createFractureCampaign(adapter,{theatre:WEFT_LEGACY}),old=fractureCampaignStore(mem,{model:oldModel,readConclave:()=>rank,canWrite:()=>true});old.load('ranked');
 let r=old.beginMain('ranked','legacy-main',{tier:'standard'});assert.ok(r.ok);
 const act=(type,rest={})=>{r=old.apply('ranked','legacy-main',cmd(type,rest),r.identity);assert.ok(r.ok,r.error)},win=()=>{act('begin-front');act('finish-front',{payload:terminal(parseActive(r).active.payload)});};
 act('choose-doctrine',{doctrine:'basic'});act('lock-operation');win();win();act('choose-branch',{branch:'anchor'});act('lock-operation');win();win();act('lock-operation');win();win();win();
 const legacy=mem.getItem(FRACTURE_KEYS.ranked),main=r.value.records.standard.main.payload;
 const ignored=storeFor(mem,{theatres:[WEFT_LEGACY,...theatres.slice(1)]});assert.equal(ignored.load('ranked').ok,false);assert.equal(mem.getItem(FRACTURE_KEYS.ranked),legacy);
 const migrated=storeFor(mem,{allowPilotMigration:true,theatres:[WEFT_LEGACY,...theatres.slice(1)]});const loaded=migrated.load('ranked');assert.ok(loaded.ok,loaded.error);assert.equal(loaded.migrationPending,true);assert.equal(mem.getItem(FRACTURE_KEYS.ranked),legacy);
 assert.equal(loaded.value.records.standard.theatres[WEFT.id].main.payload,main);assert.equal(migrated.progress('standard').nextTheatre,ids[1]);
 const next=migrated.beginMain('ranked','new-theatre',{tier:'standard'});assert.ok(next.ok,next.error);assert.equal(JSON.parse(next.identity).schema,2);assert.equal(next.value.records.standard.theatres[WEFT.id].main.payload,main);
 const incompatible=storeFor(mem,{allowPilotMigration:true,theatres:[{...WEFT,revision:2},...theatres.slice(1)]});assert.equal(incompatible.load('ranked').ok,false);
});

test('explicit compatible migration of legacy active battle keeps exact raw until next approved checkpoint',()=>{
 const mem=memory(),oldModel=createFractureCampaign(adapter,{theatre:WEFT_LEGACY}),old=fractureCampaignStore(mem,{model:oldModel,readConclave:()=>rank,canWrite:()=>true});old.load('ranked');let r=old.beginMain('ranked','legacy-active',{tier:'standard'});
 for(const action of [cmd('choose-doctrine',{doctrine:'basic'}),cmd('lock-operation'),cmd('begin-front')]){r=old.apply('ranked','legacy-active',action,r.identity);assert.ok(r.ok,r.error);}
 const raw=r.identity,payload=r.value.active.payload;
 const refused=storeFor(mem,{theatres:[WEFT_LEGACY,...theatres.slice(1)]});assert.equal(refused.load('ranked').ok,false);assert.equal(mem.getItem(FRACTURE_KEYS.ranked),raw);
 const allowed=storeFor(mem,{allowPilotMigration:true,theatres:[WEFT_LEGACY,...theatres.slice(1)]});const read=allowed.load('ranked');assert.ok(read.ok,read.error);assert.equal(read.migrationPending,true);assert.equal(read.identity,raw);assert.equal(read.value.active.payload,payload);assert.equal(mem.getItem(FRACTURE_KEYS.ranked),raw);
 const s=JSON.parse(payload),next=JSON.stringify({...JSON.parse(s.active.payload),tick:120,history:['fixture-paid']});
 const changed=allowed.apply('ranked','legacy-active',cmd('checkpoint-battle',{payload:next}),raw);assert.ok(changed.ok,changed.error);assert.equal(JSON.parse(changed.identity).schema,2);assert.equal(JSON.parse(changed.value.active.payload).active.payload,next);
});

test('concrete three-theatre catalogue: actual ID contracts, draft stations fail closed and Practice is independent',()=>{
 assert.deepEqual(FRACTURE_THEATRES.map(t=>t.id),['shattered-weft','sable-current','litany-of-ash']);
 assert.deepEqual(FRACTURE_THEATRES.map(t=>Object.values(t.operations).flatMap(o=>o.fronts).length),[9,10,11]);
 assert.equal(new Set(FRACTURE_FRONT_BRIEFS.map(f=>f.id)).size,30);
 assert.deepEqual(WEFT.rankedSignatureRequired,['weft-opening-2','weft-climax-3']);assert.deepEqual(SABLE.rankedSignatureRequired,['sable-opening-2','sable-climax-2']);assert.deepEqual(LITANY.rankedSignatureRequired,['ash-opening-2','ash-climax-3']);assert.ok(FRACTURE_THEATRES.every(t=>t.qualification==='qualified'));
 const draftCatalogue=FRACTURE_THEATRES.map(t=>t.id===WEFT.id?t:{...t,qualification:'draft'});
 const mem=memory(),store=scalableFractureStore(mem,{adapter,theatres:draftCatalogue,readConclave:()=>null,canWrite:()=>true});
 store.load('ranked');store.load('practice');
 assert.deepEqual(store.atlas('ranked','standard').stations.map(t=>t.status),['locked','draft','draft']);
 assert.deepEqual(store.atlas('practice','expert').stations.map(t=>t.status),['practice','draft','draft']);
 assert.equal(store.beginPractice('practice','draft',{tier:'expert',theatreId:SABLE.id,frontId:'sable-opening-1'}).ok,false);
 assert.equal(mem.getItem(FRACTURE_KEYS.practice),null);
 const p=store.beginPractice('practice','p',{tier:'expert',theatreId:WEFT.id,frontId:'weft-opening-2'});assert.ok(p.ok,p.error);
 assert.equal(store.activeView('practice').rankedSignatureRequired,false);assert.equal(mem.getItem(FRACTURE_KEYS.ranked),null);
});
test('three concrete ID contracts: synthetic paid-terminal fixture proves prior entry, tie/majority, actual chosen branch and Atlas receipt view',()=>{
 const qualified=FRACTURE_THEATRES.map(t=>({...t,qualification:'qualified'})),mem=memory(),store=storeFor(mem,{theatres:qualified});
 for(const k of ['siderveil.v1.ranked','siderveil.expedition.v1.ranked','siderveil.conclave.v1.ranked'])mem.setItem(k,'preserve-'+k);
 store.load('ranked');
 for(const [tier,marks,expectedMajority] of [['learning',['anchor','passage','anchor'],'default'],['standard',['anchor','anchor','passage'],'anchor']]){
  let r=store.beginMain('ranked',tier+'-weft',{tier,theatreId:WEFT.id});assert.ok(r.ok,r.error);
  assert.equal(store.activeView('ranked').frontRequirements[1].rankedSignatureRequired,true);
  const act=(type,rest={})=>{r=store.apply('ranked',r.value.active.runId,cmd(type,rest),r.identity);assert.ok(r.ok,r.error)};
  act('choose-doctrine',{doctrine:'basic'});act('lock-operation');act('begin-front');act('finish-front',{payload:terminal(parseActive(r).active.payload)});
  act('begin-front');const cfg=store.activeView('ranked').activeConfig,seals=store.activeView('ranked').charter.seals;
  act('finish-front',{payload:terminal(parseActive(r).active.payload,false)});assert.equal(store.activeView('ranked').phase,'objective-incomplete');assert.equal(store.activeView('ranked').receipts.length,1);assert.match(store.activeView('ranked').resultNotice,/Battle won/);
  act('retry-front');assert.deepEqual(store.activeView('ranked').activeConfig,cfg);assert.equal(store.activeView('ranked').charter.seals,seals);act('finish-front',{payload:terminal(parseActive(r).active.payload)});
  act('choose-branch',{branch:marks[0]});act('lock-operation');
  const win=()=>{act('begin-front');act('finish-front',{payload:terminal(parseActive(r).active.payload)})};win();win();act('lock-operation');win();win();win();
  assert.equal(r.completedView.phase,'complete');assert.equal(r.completedView.receipts.length,7);assert.equal(store.progress(tier).stations[1].entryForecast,'anchor');assert.equal(store.progress(tier).stations[1].status,'next');
  const sable=store.beginMain('ranked',tier+'-sable',{tier,theatreId:SABLE.id});assert.ok(sable.ok,sable.error);
  assert.equal(store.activeView('ranked').selectedEntry,'anchor');assert.equal(store.activeView('ranked').charter.seals,3);
  const sr=playStore(store,sable,marks[1]);assert.equal(sr.completed.frontCount,8);assert.equal(store.progress(tier).stations[2].entryForecast,marks[1]);
  const ash=store.beginMain('ranked',tier+'-ash',{tier,theatreId:LITANY.id});assert.ok(ash.ok,ash.error);assert.equal(store.activeView('ranked').selectedEntry,marks[1]);
  let majority=null;const ar=playStore(store,ash,marks[2],{onFront:c=>{if(c.frontId==='ash-climax-3')majority=c.entryId;}});
  assert.equal(ar.completed.frontCount,8);assert.equal(majority,expectedMajority);assert.equal(store.progress(tier).complete,true);assert.deepEqual(ar.earnedRewards,[{actId:'fracture-accord-act-1',kind:'act-seal',label:'Accord Seal'}]);assert.equal(store.progress(tier).rewards[0].sealEarned,true);assert.equal(store.progress(tier).rewards[0].routesEarned,false);assert.deepEqual(store.progress(tier).routeMarks,marks);
  const old=copy(ar.value.records[tier].theatres[SABLE.id].main),other=marks[1]==='anchor'?'passage':'anchor';
  const a=store.beginAlternate('ranked',tier+'-sable-alt',{tier,theatreId:SABLE.id,branch:other});assert.ok(a.ok,a.error);assert.equal(store.activeView('ranked').receipts.length,0);
  const done=alternate(store,a);assert.equal(done.completed.frontCount,2);assert.deepEqual(done.value.records[tier].theatres[SABLE.id].main,old);assert.deepEqual(store.progress(tier).routeMarks,marks);
  const record=store.rankedTheatreState(tier,SABLE.id);assert.equal(record.main.receipts.length,8);assert.equal(record.alternate.receipts.length,2);assert.deepEqual(done.earnedRewards,[]);
  for(const [i,t] of [[0,WEFT],[2,LITANY]]){const opposite=marks[i]==='anchor'?'passage':'anchor',a=store.beginAlternate('ranked',tier+'-other-'+i,{tier,theatreId:t.id,branch:opposite});assert.ok(a.ok,a.error);const x=alternate(store,a);assert.deepEqual(x.earnedRewards,i===2?[{actId:'fracture-accord-act-1',kind:'route-mastery',label:'Two Paths'}]:[]);}
  assert.equal(store.progress(tier).rewards[0].routesEarned,true);assert.deepEqual(store.progress(tier).routeMarks,marks);
 }
 for(const k of ['siderveil.v1.ranked','siderveil.expedition.v1.ranked','siderveil.conclave.v1.ranked'])assert.equal(mem.getItem(k),'preserve-'+k);
 assert.equal(JSON.parse(mem.getItem(FRACTURE_KEYS.ranked)).schema,2);assert.equal(store.progress('expert').nextTheatre,WEFT.id);
 const expanded=storeFor(mem,{theatres:[...qualified,{...theatres[1],actId:'future-act',qualification:'qualified'}]});assert.ok(expanded.load('ranked').ok);
 const rewards=expanded.progress('learning').rewards;assert.equal(rewards[0].sealEarned,true);assert.equal(rewards[0].routesEarned,true);assert.equal(rewards[1].sealEarned,false);
});
test('current qualified keystones prohibit implicit migration of old pilot policy; preserve exact older raw',()=>{
 const mem=memory(),oldModel=createFractureCampaign(adapter,{theatre:WEFT_LEGACY}),old=fractureCampaignStore(mem,{model:oldModel,readConclave:()=>rank,canWrite:()=>true});old.load('ranked');
 const r=old.beginMain('ranked','old-pilot',{tier:'standard'});assert.ok(r.ok,r.error);const raw=r.identity;
 const current=scalableFractureStore(mem,{adapter,theatres:FRACTURE_THEATRES,allowPilotMigration:true,canWrite:()=>true});assert.equal(current.load('ranked').ok,false);assert.equal(mem.getItem(FRACTURE_KEYS.ranked),raw);
});
