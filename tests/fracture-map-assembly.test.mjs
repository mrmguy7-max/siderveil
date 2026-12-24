import test from 'node:test';import assert from 'node:assert/strict';
import {FRACTURE_THEATRES,FRACTURE_FRONT_BRIEFS} from '../src/fracture-campaign-catalog.mjs';
import {assembleFractureMaps,FRONTS,labels,layouts,frontTheatreIds,mapTheatreIds} from '../src/fracture-maps.mjs';
import {createFractureBattleAdapter} from '../src/fracture-battle-adapter.mjs';
test('actual authored aggregate matches catalogue entries and validates clean interpreter initial states',()=>{
 const expected=FRACTURE_THEATRES.flatMap(t=>Object.values(t.operations).flatMap(o=>o.fronts));assert.deepEqual([...expected].sort(),FRONTS.map(f=>f.id).sort());
 assert.equal(FRACTURE_FRONT_BRIEFS.length,FRONTS.length);for(const f of FRONTS){const b=FRACTURE_FRONT_BRIEFS.find(x=>x.id===f.id);assert.equal(b?.title,f.title);assert.equal(b?.brief,f.brief);}
 const a=createFractureBattleAdapter(FRONTS);let count=0;
 for(const f of FRONTS)for(const e of f.entries)for(const tier of ['learning','standard','expert']){
  const rivals=Object.fromEntries(Object.entries(e.rivalPackages).map(([owner,opts])=>[owner,opts[0]])),cfg={frontId:f.id,tier,seed:1,doctrine:'basic',entryId:e.id,rivals};
  const s=a.initFront(f.id,{tier,seed:1,doctrine:'basic',entryId:e.id,rivals}),raw=a.serializeFront(s),v=a.inspectFront(raw,cfg);assert.ok(v.ok);assert.equal(v.tick,0);assert.equal(v.phase,'battle');
  assert.equal(mapTheatreIds[e.map.id],frontTheatreIds[f.id]);assert.ok(labels[e.map.id]);assert.ok(layouts[e.map.id]);count++;
 }
 console.log('actual clean init count',count);assert.equal(count,Object.keys(mapTheatreIds).length*3);
});
test('assembler rejects duplicate front/map/metadata or missing itinerary without fixed theatre count',()=>{
 const packs=[{fronts:FRONTS,labels,layouts}];assert.equal(assembleFractureMaps(FRACTURE_THEATRES,packs).FRONTS.length,FRONTS.length);
 assert.throws(()=>assembleFractureMaps(FRACTURE_THEATRES,[...packs,packs[0]]));
 assert.throws(()=>assembleFractureMaps(FRACTURE_THEATRES.slice(0,1),packs));
 const future={id:'future',operations:{opener:{id:'opener',fronts:['future-front']}}},f={id:'future-front',entries:[{id:'default',map:{id:'future-map',nodes:[{id:'home'}]}}]};
 const out=assembleFractureMaps([...FRACTURE_THEATRES,future],[...packs,{fronts:[f],labels:{'future-map':{home:'Home'}},layouts:{'future-map':{}}}]);
 assert.equal(out.frontTheatreIds['future-front'],'future');assert.equal(out.mapTheatreIds['future-map'],'future');
});
import {availableLoadouts} from '../src/expedition-split-loadouts.mjs';
test('immutable authored metadata cache preserves role compatibility and outward mutation isolation',()=>{
 const owned=structuredClone(FRONTS),a=createFractureBattleAdapter(owned),same=(x,y)=>JSON.stringify(x)===JSON.stringify(y);
 for(const f of FRONTS){
  const expected=e=>availableLoadouts(e.map).filter(d=>e.rules.includes('split')||typeof d==='string');
  const before=a.frontFor(f.id),all=a.availableFrontLoadouts(f.id);
  assert.deepEqual(all,expected(f.entries[0]).filter(d=>f.entries.every(e=>expected(e).some(x=>same(x,d)))));
  for(const e of f.entries){const choices=a.availableFrontLoadouts(f.id,e.id);assert.deepEqual(choices,expected(e));choices.splice(0);assert.deepEqual(a.availableFrontLoadouts(f.id,e.id),expected(e));}
  const changed=a.frontFor(f.id);changed.entries[0].mapPin.identity='mutated';changed.enemyOwners.length=0;changed.entryIds.length=0;all.length=0;
  assert.deepEqual(a.frontFor(f.id),before);assert.ok(a.availableFrontLoadouts(f.id).length>0);
 }
 owned[0].entries[0].map.nodes[0].type='vault';owned[0].entries[0].rivalPackages={};owned[0].id='renamed';
 assert.equal(a.frontFor(FRONTS[0].id).id,FRONTS[0].id);assert.equal(a.frontFor('renamed'),null);assert.deepEqual(a.availableFrontLoadouts('unknown'),[]);assert.deepEqual(a.availableFrontLoadouts(FRONTS[0].id,'unknown'),[]);
});
