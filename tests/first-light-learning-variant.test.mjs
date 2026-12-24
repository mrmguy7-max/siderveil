import test from 'node:test';import assert from 'node:assert/strict';
import * as core from '../src/core.mjs';import {authoredMaps,MAP_IDS,TIERS} from '../src/progression.mjs';
import {freshOrdinaryMap,knownOrdinaryMap,FIRST_LIGHT_LEARNING_MAP,FIRST_LIGHT_LEARNING_REVISION} from '../src/ordinary-map-variants.mjs';
import {rankedOptions,rankedAllowed,canonicalActiveBattle,validateActiveShape} from '../src/ordinary-active.mjs';
import {recordVictory,storage} from '../src/storage.mjs';
import {rebuildRewardTrace,rewardFacts} from '../src/reward-trace.mjs';
import {evaluateCampaignStars} from '../src/reward-spec.mjs';
import {bestAtOrAbove} from '../src/progression.mjs';import {captureCompleted,createLab,RECORD_KEY} from '../src/echo-lab.mjs';
import {saveEchoArchiveRecording,openEchoArchiveRecording,readEchoArchive} from '../src/echo-archive.mjs';
const old=authoredMaps.tutorial,revised=FIRST_LIGHT_LEARNING_MAP,cfg=rankedOptions('tutorial','learning','basic'),record={version:1,kind:'ranked',stars:{},active:null};
const send=(s,a,b,pct=100)=>{const q=core.quoteTransfer(s,'teal',a,b,pct);if(!q.ok||q.count<2)return false;assert(core.submit(s,{type:'transfer',owner:'teal',source:a,target:b,pct,expectedStamp:q.stamp}).ok);return true};
const active=s=>({kind:'ranked',mapId:s.map.id,difficulty:s.config.difficulty,doctrine:'basic',seed:s.config.seed,paused:true,speed:1,battle:core.serialize(s)});
function completed(map){const s=core.init(map,cfg);send(s,'a','b');while(!s.result){core.step(s,1);if(s.tick%35===0){send(s,'b','c');send(s,'a','b')}}return s}
test('Learning-only revision is immutable; exactly six visible units, no other map or rule changes',()=>{
 const expected=JSON.parse(JSON.stringify(old));expected.nodes.find(n=>n.id==='a').units=30;expected.revision=FIRST_LIGHT_LEARNING_REVISION;
 assert.deepEqual(revised,expected);assert(Object.isFrozen(revised)&&Object.isFrozen(revised.nodes[0]));
 for(const id of MAP_IDS)for(const tier of TIERS){assert.equal(freshOrdinaryMap(id,tier),id==='tutorial'&&tier==='learning'?revised:authoredMaps[id]);assert(knownOrdinaryMap(authoredMaps[id],tier));}
 assert(knownOrdinaryMap(revised,'learning'));assert(!knownOrdinaryMap(revised,'standard'));assert(!knownOrdinaryMap(revised,'expert'));assert(!knownOrdinaryMap({...revised,revision:'unknown'},'learning'));
});
test('legacy and new paid active rank restore/replay exact, progress preserved, forged variant rejected',()=>{
 for(const map of [old,revised]){const s=core.init(map,cfg);assert(send(s,'a','b'));core.step(s,40);const r=canonicalActiveBattle(active(s),'ranked',record);assert(r);assert.deepEqual(r.battle,s);assert.deepEqual(core.replay(s),s);assert(rankedAllowed(s,record));assert(core.endReport(s).conserved);}
 const altered=JSON.parse(JSON.stringify(revised));altered.nodes[0].units=31;const bad=core.init(altered,cfg);assert.equal(canonicalActiveBattle(active(bad),'ranked',record),null);
 const standard=core.init(revised,rankedOptions('tutorial','standard','basic'));assert.equal(canonicalActiveBattle(active(standard),'ranked',record),null);
 assert.deepEqual(record.stars,{});
});
test('actual old/new completed record lineage and mixed archive bytes retained; old/new stars share same map',()=>{
 const oldBattle=completed(old),newBattle=completed(revised);assert.equal(oldBattle.result.winner,'teal');assert.equal(newBattle.result.winner,'teal');
 const oldRecord=captureCompleted(core.serialize(oldBattle)),newRecord=captureCompleted(core.serialize(newBattle));
 const oldBytes=JSON.stringify(oldRecord,null,2),mem=new Map([[RECORD_KEY,oldBytes]]),store={getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,String(v)),removeItem:k=>mem.delete(k)};
 saveEchoArchiveRecording(store,newRecord,{expected:oldBytes,newId:()=>'learning-revision',savedAt:42,origin:'ranked'});const archive=store.getItem(RECORD_KEY);assert.equal(JSON.parse(archive).records[0].raw,oldBytes);assert.equal(readEchoArchive(store).items.length,2);
 for(const [id,map]of [['legacy',old],['learning-revision',revised]]){const lab=createLab(openEchoArchiveRecording(store,id));const fork=lab.restartExactSeed();assert.deepEqual(JSON.parse(fork.start).map,map);assert(fork.send('a','b',50).ok);fork.advance(18000);assert(lab.compareCompleted(fork.serialized()).recordingUnchanged);assert.equal(store.getItem(RECORD_KEY),archive);}
 const first=recordVictory(record,'tutorial','learning',3,{ticks:oldBattle.tick}),second=recordVictory(first,'tutorial','learning',1,{ticks:newBattle.tick});assert.equal(second.stars.tutorial.learning,3);assert.equal(second.records.tutorial.learning.wins,2);
});

test('read-only shared campaign eligibility retains genuine earned clear with either active revision',()=>{
 const won=completed(old),award=evaluateCampaignStars('tutorial',rewardFacts(won,rebuildRewardTrace(won)));assert.equal(award.stars,3);
 const earned=recordVictory(record,'tutorial','learning',award.stars,{ticks:won.tick});
 const read=(s)=>{const raw=JSON.stringify({...earned,active:active(s)}),mem=new Map([['siderveil.v1.ranked',raw]]);
 const db=storage({getItem:k=>mem.get(k)??null,setItem(){assert.fail('read-only write')},removeItem(){assert.fail('read-only delete')}},{canWrite:()=>false,validateActive:validateActiveShape});
 const result=db.load('ranked');assert.equal(mem.get('siderveil.v1.ranked'),raw);return {result,blocked:db.blocked.has('ranked')};};
 for(const map of [old,revised]){const s=core.init(map,cfg);assert(send(s,'a','b'));core.step(s,73);const {result,blocked}=read(s);assert(!blocked);assert.deepEqual(result.stars,earned.stars);assert.equal(result.records.tutorial.learning.wins,1);assert.equal(MAP_IDS.filter(id=>bestAtOrAbove(result,id,'learning')>0).length,1);for(const t of ['standard','expert'])assert.equal(MAP_IDS.filter(id=>bestAtOrAbove(result,id,t)>0).length,0);}
 for(const tier of ['standard','expert']){const s=core.init(revised,rankedOptions('tutorial',tier,'basic'));assert(read(s).blocked);}
});
