import test from 'node:test';import assert from 'node:assert/strict';import * as b from '../src/expedition-battle.mjs';import * as o from '../src/expedition.mjs';import * as old from '../src/core.mjs';
const n=(id,type,x,owner,units)=>({id,type,x,y:500,owner,units});
const e=(from,to,ticks=3)=>({id:from+'-'+to,from,to,ticks});
const fixture=kind=>({id:'objective-fixture',title:'Objective fixture',factions:['teal','copper'],player:'teal',nodes:[n('a','core',0,'teal',30),n('b',kind==='commit'?'vault':'relay',300,'teal',24),n('c',kind==='commit'?'vault':'relay',700,'copper',24),n('d','core',1000,'copper',30)],edges:[e('a','b'),e('b','c'),e('c','d')],objective:kind==='commit'?{kind,sites:['b','c'],scoreGoal:10,minGarrison:3}:{kind,nodes:['b','c'],scoreGoal:2,periodTicks:20}});
const opts={ai:{teal:false,copper:false},maxTicks:500};
test('Circuit exact intervals and simultaneous score tie',()=>{
 const s=b.init(fixture('circuit'),opts);b.step(s,19);assert.deepEqual(s.score,{teal:0,copper:0});assert.deepEqual(s.partial,{b:19,c:19});
 b.step(s);assert.deepEqual(s.score,{teal:1,copper:1});b.step(s,19);assert.equal(s.result,null);b.step(s);assert.deepEqual(s.result,{winner:null,reason:'draw-score',tick:40});assert(b.endReport(s).conserved);assert.deepEqual(b.restore(b.serialize(s)),s);
});
test('paid commitment exact debit, stale quote, pending threshold and simultaneous tie',()=>{
 const s=b.init(fixture('commit'),opts),q=b.quoteCommit(s,'teal','b',50);assert.equal(q.count,10);const before=s.nodes[1].units;assert(b.submit(s,{type:'commit',owner:'teal',site:'b',pct:50,expectedStamp:q.stamp}).ok);assert.equal(s.nodes[1].units,before-10);assert.equal(s.result,null);assert.equal(s.ledger.teal.objectiveWithdrawn,10);assert.deepEqual(b.restore(b.serialize(s)),s);
 const snapshot=b.serialize(s);assert(!b.submit(s,{type:'commit',owner:'teal',site:'b',pct:50,expectedStamp:q.stamp}).ok);assert.equal(b.serialize(s),snapshot);
 assert(b.submit(s,{type:'commit',owner:'copper',site:'c',pct:50}).ok);b.step(s);assert.deepEqual(s.result,{winner:null,reason:'draw-score',tick:1});assert(b.endReport(s).conserved);assert.deepEqual(b.restore(b.serialize(s)),s);
});
test('legacy interpreter remains unchanged for legacy battle, prototype API separate',()=>{
 const a=old.init('tutorial',{seed:4}),z=old.serialize(a);assert.deepEqual(old.restore(z),a);assert.equal(old.RULES,'siderveil-campaign-core-3');assert.notEqual(b.RULES,old.RULES);assert.equal(b.restore(z),null);
});
test('operation active roundtrip, forged receipt rejected and wrong-phase controls blocked',()=>{
 const s=o.initOperation(undefined,{tier:'learning',seed:1,playerPolicy:'expansion'});o.step(s,100);const restored=o.restoreOperation(o.serializeOperation(s));assert.deepEqual(restored,s);assert(!o.advanceFront(s).ok);assert(!o.retryFront(s).ok);const x=structuredClone(s);x.frontIndex=2;assert.equal(o.restoreOperation(x),null);
});

test('role-relevant named rivals and disabled irrelevant player doctrine',()=>{const list=o.availableOperationDoctrines();assert.deepEqual(list.find(d=>d.id==='fortification').missingFronts,['exp-proto-circuit']);assert(!list.find(d=>d.id==='fortification').available);assert.throws(()=>o.initOperation(undefined,{doctrine:'fortification'}));assert.equal(o.initOperation().front.config.doctrines.copper,'echo-root')});
