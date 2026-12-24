import test from 'node:test';
import assert from 'node:assert/strict';
import {createFractureCampaign} from '../src/fracture-campaign.mjs';
import {FRACTURE_FRONT_BRIEFS,WEFT,fractureRankedUnlocked} from '../src/fracture-campaign-catalog.mjs';
import {fractureCampaignStore,FRACTURE_KEYS} from '../src/fracture-campaign-store.mjs';
// Deliberate isolated adapter fixture: tests campaign custody/transactions only,
// not the real battle interpreter, strategy or balance.
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),copy=x=>structuredClone(x);
const entriesFor=id=>id==='weft-climax-1'?['default','anchor','passage','anchor-rechart','passage-rechart']:['weft-opening-1','weft-anchor-1','weft-passage-1'].includes(id)?['default','rechart']:['default'];
const packs={copper:[{doctrine:'basic',policy:'expansion'},{doctrine:'logistics',policy:'cut'},{doctrine:'fortification',policy:'defensive'}]};
const adapter={
 frontFor(id){if(!FRACTURE_FRONT_BRIEFS.some(x=>x.id===id))return null;const entryIds=entriesFor(id);return {id,entryIds,rivalPackages:copy(packs),entries:entryIds.map(e=>({id:e,mapPin:{id,entryId:e,rules:'fixture-only',identity:'fixture-map'},rivalPackages:copy(packs)}))}},
 availableFrontLoadouts(id){return ['basic','logistics','fortification',...(id==='weft-passage-2'?[]:['expansion'])]},
 initFront(frontId,opts){return {config:{frontId,...opts},tick:0,phase:'battle',history:[]}},
 serializeFront:s=>JSON.stringify(s),
 inspectFront(raw,expected){try{const x=JSON.parse(raw);return same(x.config,expected)&&Number.isSafeInteger(x.tick)&&x.tick>=0&&['battle','won','defeated'].includes(x.phase)?{ok:true,phase:x.phase,tick:x.tick}:null}catch{return null}},
 validateFrontTransition(prev,next,expected){const a=JSON.parse(prev),b=JSON.parse(next);return {ok:!!this.inspectFront(prev,expected)&&!!this.inspectFront(next,expected)&&a.phase==='battle'&&a.tick<=b.tick&&a.history.every((x,i)=>x===b.history[i])}},
 verifyTerminal(raw,expected){const x=JSON.parse(raw);if(!this.inspectFront(raw,expected)||x.phase==='battle')return {ok:false};return {ok:true,frontId:expected.frontId,frontPin:{id:expected.frontId,entryId:expected.entryId,rules:'fixture-only',identity:'fixture-map'},terminalIdentity:'fixture-terminal-'+expected.frontId,ordinaryClear:x.phase==='won',signatureEarned:x.phase==='won',conserved:true,tick:x.tick,summary:{paidOrders:3,transferUnits:40,committedUnits:10,neutralCaptures:4,firstNeutralTick:100}}}
};
const weftFronts=FRACTURE_FRONT_BRIEFS.filter(x=>x.id.startsWith('weft-'));
const model=createFractureCampaign(adapter),cmd=(type,fields={})=>({type,...fields});
const run=(s,type,fields)=>{const r=model.apply(s,cmd(type,fields));assert.equal(r.ok,true,r.reason);return r.state};
const denied=(s,type,fields)=>{const prior=JSON.stringify(s),r=model.apply(s,cmd(type,fields));assert.equal(r.ok,false);assert.equal(JSON.stringify(s),prior);return r};
const view=s=>model.view(s);
function terminal(s,phase='won'){const x=JSON.parse(s.active.payload);x.phase=phase;x.tick=2400;x.history.push('fixture-paid');return JSON.stringify(x)}
function win(s){s=run(s,'begin-front');return run(s,'finish-front',{payload:terminal(s)})}
function lock(s){return run(s,'lock-operation')}
function opening({carry=0,tier='standard'}={}){let s=model.init({tier,carry});s=run(s,'choose-doctrine',{doctrine:'basic'});s=lock(s);s=win(s);s=win(s);return s}
function clearBranch(s,branch){s=run(s,'choose-branch',{branch});s=lock(s);return win(win(s))}
function full(branch='anchor',tier='standard'){let s=clearBranch(opening({tier}),branch);s=lock(s);for(let i=0;i<3;i++)s=win(s);return s}
const rank={records:{'conclave-war-pilot':{signal:{standard:{wins:1,signatureWins:1,fallbackWins:0,bestTicks:100,lastRunId:'fixture-clear',lastVariant:'signature'}}}}};
const memory=()=>{const map=new Map(),m={quota:false,getItem:k=>map.get(k)??null,setItem(k,v){if(this.quota)throw Object.assign(Error('test quota'),{name:'QuotaExceededError'});map.set(k,v);},removeItem:k=>map.delete(k),map};return m};

test('catalogue exactly 9 distinct fronts and gate uses verified tier or higher record',()=>{
 assert.equal(weftFronts.length,9);assert.equal(new Set(weftFronts.map(x=>x.id)).size,9);
 assert.deepEqual(Object.values(WEFT.operations).map(x=>x.fronts.length),[2,2,2,3]);
 assert.equal(fractureRankedUnlocked(rank,'learning'),true);assert.equal(fractureRankedUnlocked(rank,'standard'),true);assert.equal(fractureRankedUnlocked(rank,'expert'),false);
 assert.equal(fractureRankedUnlocked({records:{fake:{a:{standard:{wins:1}}}}},'standard'),false);
});
test('initial legal doctrine, explicit commitment, fixed ranked seed and unrestricted Practice',()=>{
 let s=model.init({tier:'standard'});assert.equal(view(s).phase,'planning');assert.equal(view(s).actualRivals,null);assert.equal(view(s).charter.seals,2);
 assert.deepEqual(view(s).legalDoctrines,['basic','logistics','fortification']);
 denied(s,'choose-doctrine',{doctrine:'expansion'});denied(s,'lock-operation');
 for(let i=0;i<100;i++)s=run(s,'choose-doctrine',{doctrine:i%2?'basic':'logistics'});
 assert.equal(s.events.length,1);s=lock(s);assert.equal(view(s).phase,'ready');assert.ok(view(s).actualRivals);denied(s,'choose-doctrine',{doctrine:'logistics'});
 assert.throws(()=>model.init({tier:'expert',seed:99}));
 for(const f of weftFronts){const p=model.init({kind:'practice',tier:'expert',seed:99,practiceFront:f.id,practiceEntry:entriesFor(f.id).at(-1)});assert.equal(view(p).frontId,f.id);assert.equal(view(p).kind,'practice');}
});
test('Survey exact plan, Rechart once, seal cap, no retry reroll or extra seals',()=>{
 let s=model.init({carry:1,tier:'expert'});assert.equal(view(s).charter.seals,3);
 s=run(s,'survey');const reveal=view(s).actualRivals;assert.ok(reveal);denied(s,'survey');s=run(s,'rechart',{entryId:'rechart'});denied(s,'rechart',{entryId:'rechart'});assert.equal(view(s).charter.seals,1);
 assert.deepEqual(view(s).actualRivals,reveal);s=run(s,'choose-doctrine',{doctrine:'logistics'});s=lock(s);const cfg=view(s).activeConfig;assert.equal(cfg.entryId,'rechart');
 s=run(s,'begin-front');const original=s.active.payload;s=run(s,'finish-front',{payload:terminal(s,'defeated')});assert.equal(view(s).phase,'defeated');assert.equal(view(s).receipts.length,0);s=run(s,'retry-front');assert.equal(s.active.payload,original);assert.deepEqual(view(s).activeConfig,cfg);assert.equal(view(s).charter.seals,1);assert.equal(view(s).attempts,1);
 const restored=model.restore(model.serialize(s));assert.deepEqual(view(restored).activeConfig,cfg);assert.equal(view(restored).charter.seals,1);
 s=run(s,'withdraw-theatre');assert.equal(view(s).charter.seals,3);assert.equal(view(s).receipts.length,0);assert.equal(view(s).attempts,0);
});
test('branch consequences and prior verified receipt forecast; Refit is one paid non-stat action',()=>{
 let s=opening();assert.equal(view(s).phase,'branch-choice');assert.equal(view(s).branchOptions.length,2);assert.equal(view(s).receipts.length,2);
 const checkpoint=copy(view(s).openingCheckpoint);s=run(s,'choose-branch',{branch:'anchor'});assert.ok(view(s).legalDoctrines.includes('expansion'));
 s=run(s,'refit',{doctrine:'expansion'});denied(s,'refit',{doctrine:'basic'});assert.equal(view(s).charter.seals,1);
 s=run(s,'survey');assert.equal(view(s).charter.seals,0);assert.ok(view(s).rivalForecast.every(f=>f.reason==='Earlier neutral expansion exposed supply'));assert.ok(view(s).actualRivals.every(f=>f.rivals.copper.policy==='cut'));
 denied(s,'rechart',{entryId:'rechart'});s=lock(s);s=win(win(s));assert.equal(view(s).operationId,'climax');assert.equal(view(s).selectedEntry,'anchor');assert.deepEqual(model.checkpoint(s),checkpoint);assert.equal(view(s).charter.seals,0);
});
test('complete both real branch itineraries; alternate replay from immutable checkpoint omits opener/climax',()=>{
 for(const branch of ['anchor','passage']){
  const s=full(branch),c=model.completion(s);assert.equal(c.frontCount,7);assert.equal(c.branch,branch);assert.equal(c.ticks,16800);assert.equal(c.signatureCount,7);assert.equal(view(s).receipts[4].config.entryId,branch);
  const prior=model.serialize(s),alt=branch==='anchor'?'passage':'anchor';let a=model.initAlternate(c.checkpoint,alt,branch);assert.equal(view(a).operationId,alt);assert.equal(view(a).receipts.length,0);assert.equal(view(a).frontId,WEFT.operations[alt].fronts[0]);
  a=lock(a);a=win(win(a));const ac=model.completion(a);assert.equal(ac.frontCount,2);assert.equal(ac.branch,alt);assert.equal(ac.ticks,4800);assert.equal(model.serialize(s),prior);assert.equal(model.restore(model.serialize(a)).context.path,'alternate');
  assert.throws(()=>model.initAlternate(c.checkpoint,branch,branch));
 }
});
test('terminal transition and compact receipts reject forged configuration, backwards progress and tampered history',()=>{
 let s=model.init({tier:'standard'});s=run(s,'choose-doctrine',{doctrine:'basic'});s=lock(s);s=run(s,'begin-front');
 const forged=JSON.parse(terminal(s));forged.config.seed++;denied(s,'finish-front',{payload:JSON.stringify(forged)});
 const mid=JSON.parse(s.active.payload);mid.tick=300;mid.history=['paid'];s=run(s,'checkpoint-battle',{payload:JSON.stringify(mid)});
 denied(s,'checkpoint-battle',{payload:JSON.stringify({...mid,tick:299})});denied(s,'checkpoint-battle',{payload:terminal(s)});
 s=run(s,'finish-front',{payload:terminal(s)});assert.equal(s.active,null);assert.equal(view(s).receipts.length,1);assert.ok(!JSON.stringify(s.events).includes('fixture-paid'));
 const tampered=copy(s);tampered.events.at(-1).receipt.tick++;assert.equal(model.restore(tampered),null);
 const wrong=copy(s);wrong.events.at(-1).receipt.config.entryId='rechart';assert.equal(model.restore(wrong),null);
});
test('store requires ranked gate and exact two-tab reviewed raw identity; Practice independent',()=>{
 const mem=memory();mem.setItem('siderveil.v1.ranked','legacy');let lease=true;
 const a=fractureCampaignStore(mem,{model,readConclave:()=>rank,canWrite:()=>lease}),b=fractureCampaignStore(mem,{model,readConclave:()=>rank,canWrite:()=>lease});
 a.load('ranked');b.load('ranked');assert.equal(a.beginMain('ranked','too-hard',{tier:'expert'}).ok,false);
 const newRun=a.beginMain('ranked','main',{tier:'standard'});assert.equal(newRun.ok,true);const before=mem.getItem(FRACTURE_KEYS.ranked);
 assert.equal(b.beginMain('ranked','other',{tier:'standard'},{reviewedIdentity:null}).ok,false);assert.equal(mem.getItem(FRACTURE_KEYS.ranked),before);
 const seen=b.load('ranked').identity;let out=a.apply('ranked','main',cmd('choose-doctrine',{doctrine:'basic'}),newRun.identity);assert.equal(out.ok,true);
 assert.equal(b.beginMain('ranked','other',{tier:'standard'},{reviewedIdentity:seen}).ok,false);assert.equal(mem.getItem(FRACTURE_KEYS.ranked),out.identity);
 a.load('practice');const p=a.beginPractice('practice','p',{tier:'expert',frontId:'weft-climax-1',entryId:'passage-rechart',seed:7});assert.equal(p.ok,true);assert.equal(mem.getItem(FRACTURE_KEYS.ranked),out.identity);assert.equal(mem.getItem('siderveil.v1.ranked'),'legacy');assert.ok(!Object.hasOwn(p.value,'records'));
 lease=false;assert.equal(a.apply('ranked','main',cmd('survey'),out.identity).ok,false);assert.equal(mem.getItem(FRACTURE_KEYS.ranked),out.identity);
});
test('atomic final award, quota refusal, alternate mastery, no duplicate opener or run award',()=>{
 const mem=memory(),a=fractureCampaignStore(mem,{model,readConclave:()=>rank,canWrite:()=>true});a.load('ranked');
 let result=a.beginMain('ranked','main',{tier:'standard'});assert.equal(result.ok,true);
 const action=(type,fields)=>{result=a.apply('ranked',result.value.active.runId,cmd(type,fields),result.identity);assert.equal(result.ok,true,result.error);return result};
 const winOne=()=>{action('begin-front');const s=model.restore(result.value.active.payload);action('finish-front',{payload:terminal(s)})};
 action('choose-doctrine',{doctrine:'basic'});action('lock-operation');winOne();winOne();action('choose-branch',{branch:'anchor'});action('lock-operation');winOne();winOne();action('lock-operation');winOne();winOne();action('begin-front');
 const s=model.restore(result.value.active.payload),payload=terminal(s),before=result.identity;
 mem.quota=true;const lost=a.apply('ranked','main',cmd('finish-front',{payload}),before);assert.equal(lost.ok,false);assert.match(lost.error,/storage is full/i);assert.equal(mem.getItem(FRACTURE_KEYS.ranked),before);assert.equal(a.load('ranked').value.records.standard,undefined);
 mem.quota=false;result=a.apply('ranked','main',cmd('finish-front',{payload}),before);assert.equal(result.ok,true);assert.equal(result.value.active,null);assert.equal(result.completed.frontCount,7);assert.equal(result.value.records.standard.alternate,null);
 const main=copy(result.value.records.standard.main),stable=result.identity;assert.equal(a.apply('ranked','main',cmd('finish-front',{payload}),stable).ok,false);assert.equal(mem.getItem(FRACTURE_KEYS.ranked),stable);
 assert.equal(a.beginMain('ranked','replay',{tier:'standard'}).ok,false);
 assert.equal(a.beginAlternate('ranked','wrong',{tier:'standard',branch:'anchor'}).ok,false);
 result=a.beginAlternate('ranked','alternate',{tier:'standard',branch:'passage'});assert.equal(result.ok,true);assert.equal(view(model.restore(result.value.active.payload)).receipts.length,0);action('lock-operation');winOne();winOne();assert.equal(result.completed.frontCount,2);
 assert.deepEqual(result.value.records.standard.main,main);assert.equal(model.completion(model.restore(result.value.records.standard.alternate.payload)).branch,'passage');assert.equal(a.beginAlternate('ranked','again',{tier:'standard',branch:'passage'}).ok,false);
 assert.equal(a.load('ranked').ok,true);
});
test('corrupt bytes and stale confirmation after disappearance fail closed',()=>{
 const mem=memory(),a=fractureCampaignStore(mem,{model,readConclave:()=>rank,canWrite:()=>true}),b=fractureCampaignStore(mem,{model,readConclave:()=>rank,canWrite:()=>true});
 a.load('ranked');const x=a.beginMain('ranked','x',{tier:'standard'});b.load('ranked');assert.equal(a.abandon('ranked','x',x.identity).ok,true);
 const raw=mem.getItem(FRACTURE_KEYS.ranked);assert.equal(b.beginMain('ranked','y',{tier:'standard'},{reviewedIdentity:x.identity}).ok,false);assert.equal(mem.getItem(FRACTURE_KEYS.ranked),raw);
 b.load('ranked');assert.equal(b.beginMain('ranked','y',{tier:'standard'},{reviewedIdentity:x.identity}).ok,false);assert.equal(mem.getItem(FRACTURE_KEYS.ranked),raw);
 mem.setItem(FRACTURE_KEYS.ranked,'{bad');assert.equal(a.load('ranked').ok,false);assert.equal(a.beginMain('ranked','z',{tier:'standard'}).ok,false);assert.equal(mem.getItem(FRACTURE_KEYS.ranked),'{bad');
});

test('Practice terminal is a durable no-award result and does not modify the ranked key',()=>{
 const mem=memory(),a=fractureCampaignStore(mem,{model,readConclave:()=>null,canWrite:()=>true});mem.setItem(FRACTURE_KEYS.ranked,'{preserved-unreadable');
 a.load('practice');let r=a.beginPractice('practice','practice',{tier:'expert',frontId:'weft-climax-1',entryId:'passage-rechart'});assert.equal(r.ok,true);
 for(const action of [cmd('choose-doctrine',{doctrine:'basic'}),cmd('lock-operation'),cmd('begin-front')]){r=a.apply('practice','practice',action,r.identity);assert.equal(r.ok,true,r.error);}
 const s=model.restore(r.value.active.payload);r=a.apply('practice','practice',cmd('finish-front',{payload:terminal(s)}),r.identity);assert.equal(r.ok,true);assert.equal(r.completed.kind,'practice');assert.equal(r.value.active,null);assert.ok(!Object.hasOwn(r.value,'records'));assert.equal(mem.getItem(FRACTURE_KEYS.ranked),'{preserved-unreadable');
});
