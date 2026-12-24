import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
import {packPayload,unpackPayload,encodeEnvelope,decodeEnvelope} from '../src/expansion-save-codec.mjs';
import * as tr from '../src/trial-suite.mjs';import * as as from '../src/ascendant-catalog.mjs';
import {openingTrialStore} from '../src/opening-trial-store.mjs';import {ascendantStore} from '../src/ascendant-store.mjs';
const witness=JSON.parse(readFileSync(new URL('./fixtures/expansion-large-victory.json',import.meta.url),'utf8'));
const mem=(data={})=>({data,fail:false,getItem(k){return this.data[k]??null},setItem(k,v){if(this.fail){const e=new Error('quota');e.name='QuotaExceededError';throw e}this.data[k]=v}});
const size=s=>Buffer.byteLength(s),quota=1024*1024;
function execute(s,plan,api){
 for(const c of plan.orders){api.step(s,c.tick-api.b(s).tick);const q=c.type==='commit'?api.commit(s,c.owner,c.site,c.pct):api.transfer(s,c.owner,c.source,c.target,c.pct);assert(q.ok,JSON.stringify(c));assert(api.submit(s,{...c,expectedStamp:q.stamp}).ok);}
 api.step(s,plan.tick-1-api.b(s).tick);assert.equal(api.b(s).tick,plan.tick-1);assert(!api.b(s).result);
}
test('lossless bounded save codec exact Unicode, malformed data and legacy envelope',()=>{
 const raw='海📷a long exact value'.repeat(22000);const packed=packPayload(raw);assert(packed.length<raw.length/3);assert.equal(unpackPayload(packed),raw);
 assert.throws(()=>unpackPayload('~sv1:16777217:AA=='));assert.throws(()=>unpackPayload('~sv1:262144:AAAA'));assert.throws(()=>unpackPayload('~sv1:262144:gAAAAA=='));
 const old={schema:1,active:{payload:'plain raw legacy'},records:{}};assert.deepEqual(decodeEnvelope(JSON.stringify(old)),old);
 const x={...old,active:{payload:raw}};assert.deepEqual(decodeEnvelope(encodeEnvelope(x)),x);
});
test('actual Crownless Passage legacy near-cap legal receipt, quota prior bytes, retry and exact advance',()=>{
 const p=witness.trial,api={step:tr.openingStep,b:tr.trialBattle,transfer:tr.openingQuoteTransfer,commit:tr.openingQuoteCommit,submit:tr.openingSubmit},s=tr.initOpeningTrial(p.id,p.tier);api.step(s,18000);assert.equal(api.b(s).result.reason,'time-limit');
 const lost=structuredClone(tr.trialSeries(s).attempts[0]);assert(tr.openingRetryDefeat(s).ok);const series=tr.trialSeries(s);
 // Genuine pre-compaction save with the real replayable first failed battle.
 delete series.archivedAttemptCount;series.attempts=[lost];api.step(s,p.start);execute(s,p,api);
 assert.equal(api.b(s).commands.filter(x=>x.origin==='player').length,66);
 const key='siderveil.expedition.v3.trials.ranked',runId='actual-large-trial',value={schema:3,mode:'ranked',revision:20,active:{runId,id:p.id,tier:p.tier,payload:tr.serializeOpeningTrial(s)},records:{}};
 const raw=JSON.stringify(value),m=mem({[key]:raw}),db=openingTrialStore(m,{canWrite:()=>true});assert(size(raw)<quota);assert(db.load('ranked').ok);assert.equal(m.getItem(key),raw);
 api.step(s,1);const payload=tr.serializeOpeningTrial(s);assert(size(JSON.stringify({...value,active:{...value.active,payload}}))>quota);assert.equal(tr.openingTrialView(s).phase,'phase-cleared');
 m.fail=true;assert.equal(db.checkpoint('ranked',runId,payload).ok,false);assert.equal(m.getItem(key),raw);
 m.fail=false;assert(db.checkpoint('ranked',runId,payload).ok);assert(size(m.getItem(key))<quota/4);
 const loaded=openingTrialStore(m,{canWrite:()=>true});assert.equal(loaded.load('ranked').value.active.payload,payload);
 assert(tr.openingAdvance(s).ok);assert(loaded.checkpoint('ranked',runId,tr.serializeOpeningTrial(s)).ok);
 assert.equal(tr.trialSeries(s).receipts.length,1);assert.equal(tr.trialSeries(s).frontIndex,1);assert.deepEqual(loaded.load('ranked').value.records,{});
});
test('actual Ascendant six legacy losses and paid mastery persists exactly once',()=>{
 const p=witness.ascendant,api={step:as.step,b:s=>s.battle,transfer:as.quoteTransfer,commit:as.quoteObjectiveOrder,submit:as.submit};const s=as.initAscendant(p.id,{tier:p.tier,mode:'ranked'});as.step(s,18000);
 assert.equal(s.phase,'defeated');const loss=structuredClone(s.attempts[0]);assert(as.retryAscendant(s).ok);delete s.archivedAttemptCount;
 // Previous versions retained each one of these deterministic actual no-input losses.
 s.attempts=Array.from({length:6},()=>structuredClone(loss));execute(s,p,api);assert.equal(s.battle.commands.filter(x=>x.origin==='player').length,1314);
 const key='siderveil.ascendant.v1.ranked',runId='actual-large-ascendant',value={schema:1,mode:'ranked',revision:20,active:{runId,payload:as.serializeAscendant(s)},records:{}};
 const raw=JSON.stringify(value),m=mem({[key]:raw}),db=ascendantStore(m,{canWrite:()=>true,readRanked:()=>p.unlock});assert(size(raw)<quota);assert(db.load('ranked').ok);assert.equal(m.getItem(key),raw);
 as.step(s,1);assert.equal(s.phase,'won');assert(s.result.signatureEarned&&s.result.rankedEligible);const payload=as.serializeAscendant(s);assert(size(JSON.stringify({...value,active:{runId,payload}}))>quota);
 assert(db.checkpoint('ranked',runId,payload).ok);assert(size(m.getItem(key))<quota/4);
 assert(db.complete('ranked',runId).ok);const again=db.complete('ranked',runId);assert(again.ok&&again.duplicate);assert.equal(again.value.records[p.id][p.tier].signatureWins,1);
});
test('canonical retry count bounded, no stale previous losses, old history only compacts on validated retry',()=>{
 const p=witness.trial,m=mem(),db=openingTrialStore(m,{canWrite:()=>true});db.load('practice');assert(db.begin('practice',p.id,p.tier,'actual-retries').ok);const s=tr.initOpeningTrial(p.id,p.tier);
 for(let i=1;i<=3;i++){
  tr.openingStep(s,18000);const lost=tr.serializeOpeningTrial(s);assert(db.checkpoint('practice','actual-retries',lost).ok);
  assert(tr.openingRetryDefeat(s).ok);const series=tr.trialSeries(s);assert.equal(series.archivedAttemptCount,i);assert.equal(series.attempts.length,0);assert(db.checkpoint('practice','actual-retries',tr.serializeOpeningTrial(s)).ok);const bytes=m.getItem('siderveil.expedition.v3.trials.practice');assert(size(bytes)<15000);assert(!db.checkpoint('practice','actual-retries',lost).ok);
  const changed=structuredClone(s);tr.trialSeries(changed).archivedAttemptCount=i+1;assert(!db.checkpoint('practice','actual-retries',tr.serializeOpeningTrial(changed)).ok);assert.equal(m.getItem('siderveil.expedition.v3.trials.practice'),bytes);
 }
});
