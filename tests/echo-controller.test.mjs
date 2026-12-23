import {make} from "./release-echo-fixture.mjs";import assert from "node:assert/strict";
import {captureCompleted,loadRecord,createLab,saveRecording,readRecording,deleteRecording,RECORD_KEY} from "../src/echo-lab.mjs";
import {restore,serialize,quoteTransfer,submit,step} from "../src/core.mjs";
const raw=serialize(make("main")),record=captureCompleted(raw,{sourceBuild:"da9373914d3507a939f5ceb56a244da0be7069bc"}),lab=createLab(record);
const canon=x=>Array.isArray(x)?x.map(canon):x&&typeof x==="object"?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canon(x[k])])):x;
const eq=(a,b)=>assert.deepEqual(canon(JSON.parse(a)),canon(JSON.parse(b)));
const rows=[];
function test(id,fn){fn();rows.push(id)}
test("mixed-order bounded nearest cache equals fresh reconstruction",()=>{
 const picks=[70,0,350,70,518,140,70,517,35,1,210,400,3,70];
 for(let i=0;i<picks.length;i++){const t=picks[i],fresh=createLab(record),a=lab.inspect(t),b=fresh.inspect(t);eq(a.serialized,b.serialized);const index=(i*7)%lab.decisions.length;eq(lab.inspectDecision(index).serialized,fresh.inspectDecision(index).serialized);assert(lab.cacheStats().count<=8)}
});
test("normal gameplay controller state from fork.start compares actual completed branch",()=>{
 const start=lab.forkBeforeDecision(1),battle=restore(start.start);assert(battle);
 function paid(source,target,pct){const q=quoteTransfer(battle,battle.map.player,source,target,pct);if(q.ok&&q.count>=2)return submit(battle,{type:"transfer",owner:battle.map.player,source,target,pct,expectedStamp:q.stamp}).ok;return false}
 assert(paid("b","c",25));paid("a","b",25);
 while(!battle.result&&battle.tick<6000){step(battle,35);if(battle.result)break;paid("b","c",25);paid("a","b",25)}
 assert(battle.result);const compare=lab.compareCompleted(serialize(battle));assert.equal(compare.recorded.result.winner,"teal");assert.equal(compare.fork.result.winner,"copper");assert(compare.recordingUnchanged);assert(compare.fork.conserved);
 const unrelated=createLab(record);assert.throws(()=>unrelated.compareCompleted(serialize(battle)));assert.throws(()=>lab.compareCompleted(start.start));eq(lab.inspect(518).serialized,raw);
});
test("reject completed real match not descending from selected prefix",()=>{
 lab.forkBeforeDecision(2);const weak=serialize(make("weak"));assert.throws(()=>lab.compareCompleted(weak));
});
test("reject actual alternate command before selected checkpoint even with same earlier prefix",()=>{
 const earlier=lab.forkAtTick(69),battle=restore(earlier.start),q=quoteTransfer(battle,battle.map.player,"a","b",25);assert(q.ok);assert(submit(battle,{type:"transfer",owner:battle.map.player,source:"a",target:"b",pct:25,expectedStamp:q.stamp}).ok);
 while(!battle.result&&battle.tick<6000){step(battle,35);if(battle.result)break;for(const [source,target] of [["b","c"],["a","b"]]){const q=quoteTransfer(battle,battle.map.player,source,target,25);if(q.ok&&q.count>=2)submit(battle,{type:"transfer",owner:battle.map.player,source,target,pct:25,expectedStamp:q.stamp})}}
 assert(battle.result);lab.forkBeforeDecision(1);assert.throws(()=>lab.compareCompleted(serialize(battle)));
});
test("explicit opt-in storage failure does not remove preexisting recording or other saves",()=>{
 const mem=new Map([["siderveil.v1.ranked","ranked-before"],["siderveil.v1.practice","practice-before"]]),store={getItem:k=>mem.get(k)??null,setItem(k,v){mem.set(k,String(v))},removeItem:k=>mem.delete(k)};
 saveRecording(store,record);const before=store.getItem(RECORD_KEY);const bad={...store,setItem(){throw Error("quota")}};const weak=captureCompleted(serialize(make("weak")));
 assert.throws(()=>saveRecording(bad,weak,{replace:true}));assert.equal(store.getItem(RECORD_KEY),before);assert.equal(store.getItem("siderveil.v1.ranked"),"ranked-before");assert.equal(store.getItem("siderveil.v1.practice"),"practice-before");assert.equal(readRecording(store).battle,raw);assert(deleteRecording(store));
});
console.log(JSON.stringify({passed:rows},null,2));

test("tampered provenance and oversized envelopes reject symmetrically with original bytes retained",()=>{
 const mem=new Map(),store={getItem:k=>mem.get(k)??null,setItem:(k,v)=>mem.set(k,v),removeItem:k=>mem.delete(k)};
 for(const bad of [{...record,sourceBuild:{x:1}},{...record,sourceBuild:"x".repeat(129)},{...record,padding:"x".repeat(1024*1024)},{...record,sourceBuild:"x".repeat(1024*1024)}]){const raw=JSON.stringify(bad);store.setItem(RECORD_KEY,raw);assert.throws(()=>loadRecord(bad));assert.throws(()=>readRecording(store));assert.equal(store.getItem(RECORD_KEY),raw);assert.throws(()=>saveRecording(store,bad,{replace:true}));assert.equal(store.getItem(RECORD_KEY),raw);}
 const padded=JSON.stringify(record)+" ".repeat(1024*1024);store.setItem(RECORD_KEY,padded);assert.throws(()=>readRecording(store));assert.equal(store.getItem(RECORD_KEY),padded);
});
