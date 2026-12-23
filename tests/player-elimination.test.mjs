import test from 'node:test';
import assert from 'node:assert/strict';
import {init,step,submit,serialize,restore,replay,endReport,hasForces,neighbors} from '../src/core.mjs';
import {authoredMaps} from '../src/progression.mjs';
import {captureCompleted,createLab} from '../src/echo-lab.mjs';
import {rebuildRewardTrace,rewardFacts} from '../src/reward-trace.mjs';
const seed=(id,d)=>Array.from([id,d,'basic'].join('|')).reduce((x,c)=>Math.imul(x^c.charCodeAt(0),16777619)>>>0,2166136261);
const send=(s,owner,source,target,pct=100)=>assert(submit(s,{type:'transfer',owner,source,target,pct}).ok);
const actual=(enabled)=>init(authoredMaps.crossroads,{seed:1316384082,difficulty:'learning',allowEliminatedSurrender:enabled});
test('exact Triune reviewer loss allows spectating or explicit deterministic surrender; dead Echo forks are unavailable',()=>{
 const s=actual(true);step(s,40);send(s,'teal','a','e',25);step(s,2650-40);
 assert.equal(s.result,null);assert(!hasForces(s,'teal'));assert(hasForces(s,'violet'));assert(hasForces(s,'copper'));assert(endReport(s).conserved);
 const before=serialize(s);assert(!submit(s,{type:'surrender',owner:'copper'}).ok);assert.equal(serialize(s),before);
 const watch=restore(before);step(watch,18000);assert.equal(watch.result.reason,'time-limit');assert.equal(watch.result.tick,18000);
 assert(submit(s,{type:'surrender',owner:'teal'}).ok);assert.deepEqual(s.result,{winner:null,reason:'eliminated',tick:2650});assert.equal(s.commands.at(-1).type,'surrender');
 assert.equal(serialize(restore(serialize(s))),serialize(s));assert.equal(serialize(replay(s)),serialize(s));assert(endReport(s).conserved);
 const done=serialize(s);assert(!submit(s,{type:'surrender',owner:'teal'}).ok);assert.equal(serialize(s),done);const fake=JSON.parse(done);fake.commands.at(-1).owner='copper';assert.equal(restore(fake),null);
 const trace=rebuildRewardTrace(s);assert.equal(trace.commands,1);assert.equal(rewardFacts(s,trace).won,false);
 const lab=createLab(captureCompleted(serialize(s)));assert.equal(lab.recorded.result.reason,'eliminated');assert(lab.recorded.playerEliminated);assert.equal(lab.decisions.length,1);assert.throws(()=>lab.forkAtTick(s.tick));assert.throws(()=>lab.forkAtTick(2648));assert(lab.forkBeforeDecision(0).start);
 const watchedLab=createLab(captureCompleted(serialize(watch)));assert(watchedLab.recorded.playerEliminated);assert.throws(()=>watchedLab.forkAtTick(2648));assert(watchedLab.forkBeforeDecision(0).start);
 const old=actual(false);step(old,40);send(old,'teal','a','e',25);step(old,2650-40);assert(!submit(old,{type:'surrender',owner:'teal'}).ok);assert.deepEqual(old.nodes,s.nodes);
 step(old,18000);assert.deepEqual(old.result,watch.result);
 const incompatible=JSON.parse(serialize(s));incompatible.rules='siderveil-campaign-core-2';assert.equal(restore(incompatible),null);
});
const node=(id,owner,units,type='core')=>({id,x:100,y:100,owner,units,type});
const edge=(from,to,ticks)=>({id:from+to,from,to,ticks});
const map=(factions=['teal','copper','violet'],objective={kind:'conquest'})=>({id:'proof',title:'Proof',player:'teal',factions,objective,nodes:[node('a','teal',10),node('b','copper',35),node('c',null,0,'forge'),...(factions.length===3?[node('d','violet',20)]:[])],edges:[edge('a','b',1),edge('a','c',4),...(factions.length===3?[edge('b','d',1)]:[])]});
const options={allowEliminatedSurrender:true,ai:{teal:false,copper:false,violet:false}};
test('empty owned site and surviving flight are eligible, including recapture after losing last Core',()=>{
 const s=init(map(),options);send(s,'teal','a','c');assert.equal(s.nodes[0].units,0);assert(hasForces(s,'teal'));
 send(s,'copper','b','a');step(s,1);assert.equal(s.nodes[0].owner,'copper');assert(hasForces(s,'teal'));assert.equal(s.result,null);const flight=serialize(s);assert(!submit(s,{type:'surrender',owner:'teal'}).ok);assert.equal(serialize(s),flight);assert.equal(serialize(restore(serialize(s))),serialize(s));
 step(s,3);assert.equal(s.nodes[2].owner,'teal');assert(!s.result);assert(hasForces(s,'teal'));assert(endReport(s).conserved);
 const empty=map();empty.nodes[0].units=0;const z=init(empty,options);assert(!z.result);assert(!submit(z,{type:'surrender',owner:'teal'}).ok);step(z,20);assert(z.nodes[0].units>0);
});
test('actual final winner and hold objective remain truthful, and policy is explicit and human only',()=>{
 const two=init(map(['teal','copper']),options);send(two,'copper','b','a');step(two,1);assert.deepEqual(two.result,{winner:'copper',reason:'conquest',tick:1});
 const hold=init(map(['teal','copper','violet'],{kind:'hold',nodes:['c'],ticks:100}),options);send(hold,'copper','b','a');step(hold,1);assert.equal(hold.result,null);assert(submit(hold,{type:'surrender',owner:'teal'}).ok);assert.deepEqual(hold.result,{winner:null,reason:'eliminated',tick:1});assert(endReport(hold).conserved);
 for(const invalid of [null,0,'true',{}])assert.throws(()=>init(map(),{...options,allowEliminatedSurrender:invalid}));
 assert.throws(()=>init(map(),{...options,ai:{...options.ai,teal:{difficulty:'standard'}}}));
 const global=init(map(),{...options,allowEliminatedSurrender:false});send(global,'copper','b','a');step(global,1);assert(!global.result);
});
test('126 exact sparse three-faction seeds: player result ends at true elimination only, no false winner',()=>{
 let count=0,shortened=0;
 for(const id of ['crossroads','orbitfall','crown-stars'])for(const difficulty of ['expert','standard','learning']){
  const m=authoredMaps[id],base=enabled=>init(m,{seed:seed(id,difficulty),difficulty,allowEliminatedSurrender:enabled}),root=m.nodes.find(n=>n.owner===m.player).id;
  for(const target of neighbors(base(false),root))for(const pct of [100,50,25])for(const start of [40,100]){
   const a=base(false),b=base(true);for(const s of [a,b]){step(s,start);send(s,m.player,root,target,pct)}while(!b.result&&hasForces(b,m.player))step(b,1);step(a,b.tick-a.tick);
   assert.deepEqual(a.nodes,b.nodes);assert.deepEqual(a.packets,b.packets);assert.deepEqual(a.commands,b.commands);assert.deepEqual(a.ledger,b.ledger);assert(endReport(b).conserved);
   if(!b.result){assert(!a.result);assert(!hasForces(b,m.player));assert(submit(b,{type:'surrender',owner:m.player}).ok);assert.equal(b.result.reason,'eliminated');assert.equal(b.result.winner,null);shortened++}else assert.deepEqual(b.result,a.result);
   assert.equal(serialize(restore(serialize(b))),serialize(b));assert.equal(serialize(replay(b)),serialize(b));count++;
  }
 }
 assert.equal(count,126);assert(shortened>=4);console.log({count,shortened});
});
