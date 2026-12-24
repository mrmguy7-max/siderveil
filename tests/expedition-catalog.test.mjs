import test from 'node:test';import assert from 'node:assert/strict';import * as e from '../src/expedition-catalog.mjs';import * as pilot from '../src/expedition.mjs';
test('actual authored Null registry uses approved roles, objective and immutable front pins',()=>{
 const row=e.EXPEDITIONS.find(x=>x.id==='null-meridian-proto');assert.deepEqual(row.fronts,['null-proto-ring','null-proto-quota','null-proto-hold']);assert.deepEqual(row.frontPins.map(x=>x.rules),['siderveil-expedition-front-1','siderveil-expedition-dual-micro-1','siderveil-expedition-front-1']);assert.deepEqual(row.rivals[0],{copper:{doctrine:'expansion',policy:'expansion'},violet:{doctrine:'fortification',policy:'cut'}});
 const a=e.initOperation(row.id,{tier:'expert'});assert.equal(a.seed,640437848);assert.equal(a.front.config.seed,31);assert.equal(a.front.map.factions.length,3);assert.deepEqual(a.front.config.doctrines,{teal:'basic',copper:'expansion',violet:'fortification'});assert.deepEqual(a.frontPin,row.frontPins[0]);e.step(a,30);assert.deepEqual(e.restoreOperation(e.serializeOperation(a)),a);assert.equal(e.availableOperationDoctrines(row.id).find(x=>x.id==='deep-anchor').available,false);
});
test('catalog delegates existing Astral saved bytes exact, no revised old map',()=>{
 const s=pilot.initOperation(undefined,{seed:31});pilot.step(s,30);assert.equal(e.serializeOperation(s),pilot.serializeOperation(s));assert.deepEqual(e.restoreOperation(e.serializeOperation(s)),s);
});
test('full authored catalog preserves pilot and explicit dual operation revisions',()=>{
 assert.equal(e.EXPEDITIONS.length,24);assert.deepEqual(e.EXPEDITIONS.map(x=>x.id),e.expeditionItineraries.map(x=>x.id));assert.equal(new Set(e.EXPEDITIONS.flatMap(x=>x.fronts)).size,59);
 assert.deepEqual(e.EXPEDITIONS.filter(x=>['astral-foundry-proto','null-meridian-proto'].includes(x.id)).map(x=>x.revision),[4,3]);
 for(const op of e.EXPEDITIONS){
  const state=e.initOperation(op.id,{tier:'expert'});assert.equal(state.seed,e.expeditionItineraries.find(x=>x.id===op.id).rankedSeed);
  assert.equal(state.front.config.allowEliminatedSurrender,true);assert.deepEqual(e.restoreOperation(e.serializeOperation(state)),state);
  for(const id of op.fronts){assert(e.expeditionLayouts[id]);assert(e.expeditionNodeLabels[id]);assert(e.metadata[id]);}
 }
});
test('only explicit affected catalog operations use the new micro interpreter',()=>{
 const affected=['null-meridian-proto','null-dead-relay','null-cold-current','null-aperture','empyrean-archive-proto','archive-exile','archive-palimpsest','archive-last-volume','sovereign-convergence-proto','sovereign-diadem','sovereign-republic','sovereign-crownless','sovereign-twin-thrones','sovereign-ascendant'];
 assert.deepEqual(e.EXPEDITIONS.filter(x=>x.frontRules?.includes('siderveil-expedition-dual-micro-1')).map(x=>x.id),affected);
 for(const row of e.EXPEDITIONS.filter(x=>x.frontRules?.includes('siderveil-expedition-dual-micro-1'))){const s=e.initOperation(row.id),old=structuredClone(s);old.revision--;assert.equal(e.restoreOperation(old),null);assert.equal(row.frontRules.filter(r=>r==='siderveil-expedition-dual-micro-1').length,1);assert.deepEqual(e.restoreOperation(e.serializeOperation(s)),s)}
});