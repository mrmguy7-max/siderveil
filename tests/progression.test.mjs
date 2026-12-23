import test from 'node:test';import assert from 'node:assert/strict';
import {MAP_IDS,DOCTRINES,completedSector,sectorCards,isUnlocked,bestAtOrAbove,doctrineAvailable,objectiveText,objectiveHud,resultDescription,authoredMaps,nodeLabel,displayView} from '../src/progression.mjs';
import {recordVictory,storage} from '../src/storage.mjs';
const fresh=()=>({version:1,kind:'ranked',stars:{},active:null});
test('higher clears unlock lower content, never synthesize stars',()=>{
 let r=fresh();assert(isUnlocked(r,MAP_IDS[0],'expert'));assert(!isUnlocked(r,MAP_IDS[1],'learning'));
 r=recordVictory(r,MAP_IDS[0],'expert',2,{ticks:4200});
 assert(isUnlocked(r,MAP_IDS[1],'expert'));assert(isUnlocked(r,MAP_IDS[1],'standard'));assert(isUnlocked(r,MAP_IDS[1],'learning'));
 assert.equal(r.stars[MAP_IDS[0]].learning,undefined);assert.equal(r.stars[MAP_IDS[0]].standard,undefined);assert.equal(bestAtOrAbove(r,MAP_IDS[0],'learning'),2);
 assert(sectorCards(r,'learning').flatMap(s=>s.maps).find(m=>m.mapId===MAP_IDS[0]).stars===0);
 r=recordVictory(r,MAP_IDS[0],'learning',1,{ticks:7000});
 assert.equal(r.stars[MAP_IDS[0]].learning,1);assert.equal(r.stars[MAP_IDS[0]].expert,2);
 assert.equal(r.records[MAP_IDS[0]].expert.bestTicks,4200);assert.equal(r.records[MAP_IDS[0]].learning.bestTicks,7000);
 r=recordVictory(r,MAP_IDS[0],'expert',3,{ticks:1800});assert.equal(r.records[MAP_IDS[0]].expert.wins,2);assert.equal(r.records[MAP_IDS[0]].expert.bestTicks,1800);assert.equal(r.stars[MAP_IDS[0]].expert,3);
});
test('a lower-tier clear never unlocks higher maps; previously cleared maps replay',()=>{
 let r=recordVictory(fresh(),MAP_IDS[0],'learning',1);
 assert(!isUnlocked(r,MAP_IDS[1],'expert'));assert(isUnlocked(r,MAP_IDS[1],'learning'));
 r=recordVictory(r,MAP_IDS.at(-1),'standard',1);assert(isUnlocked(r,MAP_IDS.at(-1),'standard'));assert(isUnlocked(r,MAP_IDS.at(-1),'learning'));
});
test('Practice all authored scenarios, no fabricated record or unlock',()=>{
 const r=fresh();const cards=sectorCards(r,'expert',true).flatMap(x=>x.maps);assert.equal(cards.length,MAP_IDS.length);assert(cards.every(m=>!m.locked&&m.stars===0&&m.record===null));assert(doctrineAvailable(r,'basic'));assert(!doctrineAvailable(r,'logistics'));assert(doctrineAvailable(r,'logistics',true));assert.deepEqual(r.stars,{});
});
test('old v1 exact stars preserved without invented win count or time',()=>{
 const old=recordVictory(fresh(),MAP_IDS[0],'standard',2);const m=new Map([['siderveil.v1.ranked',JSON.stringify(old)]]);const db=storage({getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)});
 assert.deepEqual(db.load('ranked'),old);assert.equal(db.load('ranked').records,undefined);
 const a=recordVictory(old,MAP_IDS[0],'standard',2,{ticks:4200});assert(db.write('ranked',a));assert.equal(db.load('ranked').records[MAP_IDS[0]].standard.wins,1);
});
test('objective teaching derived from actual model data',()=>{
 const m=authoredMaps.tutorial;assert.match(objectiveText(m),/20 seconds/);assert.match(objectiveText(m),/First Light Relay/i);
 const view={...m,nodes:m.nodes.map(n=>m.objective.nodes.includes(n.id)?{...n,owner:'teal'}:n),objective:{...m.objective,heldTicks:{teal:100}}};assert.match(objectiveHud(view),/5\/20s/);
 assert.match(objectiveText(authoredMaps.crossroads),/all rival/);
});

test('doctrine sector progression, actual role eligibility and no fabricated Vault use',()=>{
 let r=fresh();const first=sectorCards(r,'learning')[0].maps;for(const m of first)r=recordVictory(r,m.mapId,'expert',2);
 assert.equal(completedSector(r),1);assert(doctrineAvailable(r,'logistics',false,'tutorial'));assert(!doctrineAvailable(r,'fortification',false,'tutorial'));assert(!doctrineAvailable(r,'echo-root',false,'tutorial'));assert(doctrineAvailable(r,'echo-root',true,'tutorial'));assert(!doctrineAvailable(r,'deep-anchor',true,'tutorial'));assert(DOCTRINES.some(d=>d.id==='deep-anchor'));
 const second=sectorCards(r,'learning')[1].maps;for(const m of second)r=recordVictory(r,m.mapId,'standard',1);
 assert.equal(completedSector(r),2);assert(doctrineAvailable(r,'echo-root',false,'tutorial'));assert(doctrineAvailable(r,'open-crucible',false,'tutorial'));assert(!doctrineAvailable(r,'deep-anchor',false,'crossroads'));
});
test('known legacy incompatible active is archived byte-identically; actual stars retained',()=>{
 const ranked=recordVictory(fresh(),'tutorial','learning',2,{ticks:4000});ranked.active={kind:'ranked',battle:JSON.stringify({rules:'siderveil-slice-3',packets:[{id:5}]})};const bytes=JSON.stringify(ranked);
 const m=new Map([['siderveil.v1.ranked',bytes]]);const db=storage({getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)});
 const now=db.load('ranked');assert.equal(now.active,null);assert.deepEqual(now.stars,ranked.stars);assert.deepEqual(now.records,ranked.records);assert.equal(m.get('siderveil.v1.legacy-ranked-siderveil-slice-3'),bytes);assert(!db.blocked.has('ranked'));assert(db.write('ranked',now));
});

test('all current player-facing site labels are unique and do not mutate saved map',()=>{
 for(const map of Object.values(authoredMaps)){const before=JSON.stringify(map);const labels=map.nodes.map(n=>nodeLabel(map.id,n));assert.equal(new Set(labels).size,map.nodes.length);assert(labels.every(label=>!/[a-z]-[lr0-2]$/i.test(label)));const rendered=displayView({mapId:map.id,nodes:map.nodes});assert.deepEqual(rendered.nodes.map(n=>n.displayLabel),labels);assert.equal(JSON.stringify(map),before);}
});

test('actual authored hold HUD accurately distinguishes one, two and three required sites',()=>{
 const goals=Object.values(authoredMaps).filter(m=>m.objective?.kind==='hold');assert(goals.some(m=>m.objective.nodes.length===3));for(const m of goals){const n=m.objective.nodes.length,h=objectiveHud({...m,mapId:m.id,objective:{...m.objective,heldTicks:{[m.player]:0}}});if(n===3)assert.match(h,/all 3 marked sites/);if(n===2)assert.match(h,/both marked nodes/);if(n===1)assert(!/both|all 3/.test(h));}
});

test('hold HUD identifies actual rival, own faction, unheld, contested and multi-faction results',()=>{
 const m=authoredMaps.tutorial,o=m.objective;const make=(owner,ticks=0)=>({...m,mapId:m.id,nodes:m.nodes.map(n=>o.nodes.includes(n.id)?{...n,owner}:n),objective:{...o,heldTicks:{teal:owner==='teal'?ticks:0,copper:owner==='copper'?ticks:0}}});
 assert.match(objectiveHud(make('copper',383)),/Copper 19.1\/20s/);assert.match(objectiveHud(make('teal',100)),/Teal \(you\) 5\/20s/);assert.match(objectiveHud(make(null)),/Unheld 0\/20s/);assert.match(objectiveHud(make('copper')),/Copper 0\/20s/);
 assert.match(resultDescription({...make('copper',400),result:{winner:'copper',reason:'hold'}}),/Copper won by holding First Light Relay continuously for 20 seconds/);
 const three=authoredMaps['three-seals'];const contested={...three,mapId:three.id,nodes:three.nodes.map(n=>three.objective.nodes.includes(n.id)?{...n,owner:n.id===three.objective.nodes[0]?'teal':'copper'}:n),objective:{...three.objective,heldTicks:{teal:0,copper:0}}};assert.match(objectiveHud(contested),/all 3 marked sites · Contested 0\/15s/);
 assert.match(resultDescription({...contested,result:{winner:null,reason:'time-limit'}}),/Draw.*time limit/);assert.match(resultDescription({...authoredMaps.crossroads,result:{winner:'violet',reason:'conquest'}}),/Violet won by eliminating/);
});

test('player elimination is distinguished from a global draw or rival win',()=>{assert.match(resultDescription({result:{winner:null,reason:'eliminated'}}),/All your sites and fleets were lost.*rivals still contest/);});
