import test from 'node:test';import assert from 'node:assert/strict';import * as b from '../src/expedition-dual-battle.mjs';import * as old from '../src/expedition-battle.mjs';
const maps={id:'dualsite-fixture',title:'Dual site',player:'teal',factions:['teal','copper'],nodes:[{id:'a',type:'core',x:0,y:500,owner:'teal',units:30},{id:'b',type:'vault',x:300,y:0,owner:'teal',units:24},{id:'c',type:'vault',x:300,y:1000,owner:'teal',units:24},{id:'d',type:'core',x:1000,y:500,owner:'copper',units:30}],edges:[{id:'a-b',from:'a',to:'b',ticks:4},{id:'a-c',from:'a',to:'c',ticks:4},{id:'c-d',from:'c',to:'d',ticks:4}],objective:{kind:'commit',sites:['b','c'],scoreGoal:10,minGarrison:3,siteGoals:{b:4,c:6}}};
const opts={ai:{teal:false,copper:false},maxTicks:500};
test('dual quota cannot be bypassed using excess capacity in one Vault',()=>{
 const s=b.init(maps,opts);assert.equal(b.quoteCommit(s,'teal','b',100).count,4);
 assert(b.submit(s,{type:'commit',owner:'teal',site:'b',pct:100}).ok);assert.equal(s.siteScores.teal.b,4);assert.equal(s.score.teal,4);assert(!b.quoteCommit(s,'teal','b',100).ok);
 b.step(s);assert.equal(s.result,null);assert.equal(b.quoteCommit(s,'teal','c',100).count,6);
 assert(b.submit(s,{type:'commit',owner:'teal',site:'c',pct:100}).ok);assert.equal(s.result,null);assert.deepEqual(b.restore(b.serialize(s)),s);b.step(s);
 assert.equal(s.result.reason,'commit');assert.equal(s.result.winner,'teal');assert.equal(s.ledger.teal.objectiveWithdrawn,10);assert(b.endReport(s).conserved);assert.deepEqual(b.restore(b.serialize(s)),s);
 const forged=structuredClone(s);forged.siteScores.teal.b=10;assert.equal(b.restore(b.serialize(forged)),null);
});
test('malformed site quotas are rejected before initial state',()=>{
 for(const siteGoals of [{b:4},{b:4,c:5},{b:0,c:10},{b:4,c:6,d:1},{b:4.5,c:5.5},[4,6],null]){const m=structuredClone(maps);m.objective.siteGoals=siteGoals;assert.throws(()=>b.init(m,opts))}
});
test('previous one-site interpreter remains unchanged and dual revision distinct',()=>{
 const m=structuredClone(maps);delete m.objective.siteGoals;const s=old.init(m,opts);assert.equal(old.quoteCommit(s,'teal','b',100).count,10);assert.equal(s.siteScores,undefined);assert.equal(b.restore(old.serialize(s)),null);
});
