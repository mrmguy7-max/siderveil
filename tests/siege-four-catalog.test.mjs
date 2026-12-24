import test from 'node:test';import assert from 'node:assert/strict';import*as c from '../src/siege-catalog.mjs';
const expected=[
 ['siege-relief-theatre',5,'11803f9f98ff4357',[2085,1788,1770]],
 ['siege-null-corridor',1,'c950ecdaad3497e6',[3266,3128,2937]],
 ['siege-lost-archive',21000,'bf01ed0c662f0e87',[2911,2380,2149]],
 ['siege-crown-convergence',1,'6f846f8922e0af79',[3045,2674,2531]]
];
test('four authored Siege identities retain first pin and exact direct seeds, distinct original roots and real idle losses',()=>{
 assert.deepEqual(c.SIEGES.map(e=>[e.id,e.rankedSeed,e.mapPin.identity]),expected.map(x=>x.slice(0,3)));
 for(const [id,seed,identity,ticks]of expected){
  const entry=c.SIEGES.find(e=>e.id===id);assert(Object.isFrozen(entry));assert(c.layouts[id]&&c.labels[id]);assert(c.availableSiegeDoctrines(id).find(d=>d.id==='basic').available);
  for(const [i,tier]of ['learning','standard','expert'].entries()){
   const s=c.initSiege(id,{tier}),start=JSON.stringify(s.battle);assert.equal(s.seed,seed);assert.equal(s.mapPin.identity,identity);assert.equal(s.battle.gateOpenedTick,null);
   const roots=s.battle.map.objective.roots;for(const o of s.battle.map.factions)assert.deepEqual([...roots[o]].sort(),s.battle.map.nodes.filter(n=>n.type==='core'&&n.owner&&n.owner!==o).map(n=>n.id).sort());
   c.step(s,18000);assert.deepEqual(s.battle.result,{winner:'copper',reason:'relief-roots',tick:ticks[i]});assert(!s.result.ordinaryClear&&!s.result.signatureEarned&&!s.result.rankedEligible);assert.equal(c.serializeSiege(c.restoreSiege(c.serializeSiege(s))),c.serializeSiege(s));assert(c.retrySiege(s).ok);assert.equal(JSON.stringify(s.battle),start);
   const forged=structuredClone(s);forged.mapPin.identity='wrong';assert.equal(c.restoreSiege(forged),null)
  }
  const practice=c.initSiege(id,{mode:'practice',seed:seed+1});assert.equal(practice.seed,seed+1);assert.throws(()=>c.initSiege(id,{seed:seed+1}));assert.equal(c.restoreSiege({...practice,mode:'ranked'}),null)
 }
});
