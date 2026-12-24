import test from 'node:test';import assert from 'node:assert/strict';
import * as engine from '../src/ordinary-battle-engine.mjs';
import * as legacy from '../src/core.mjs';
import {canonicalActiveBattle,validateActiveShape,rankedOptions} from '../src/ordinary-active.mjs';
import {authoredMaps} from '../src/progression.mjs';
import {captureCompleted,createLab,loadRecord,readRecording,RECORD_KEY} from '../src/echo-lab.mjs';
import {readEchoArchive,saveEchoArchiveRecording,openEchoArchiveRecording} from '../src/echo-archive.mjs';
const map=authoredMaps['glass-reservoir'],tier='standard',cfg=rankedOptions(map.id,tier,'basic'),opt={...cfg,ai:{teal:false,copper:{difficulty:tier,policy:'expansion'}}};
const active=(b,kind='practice',policy='default')=>({kind,mapId:b.map.id,difficulty:b.config.difficulty,doctrine:b.config.doctrines.teal,seed:b.config.seed,practicePolicy:policy,paused:true,speed:1,battle:engine.serialize(b)});
const record={version:1,kind:'ranked',stars:{'ember-loom':{standard:3}}};
function dispatch(b,src,target,pct=50){const q=engine.quoteTransfer(b,'teal',src,target,pct);assert.ok(q.ok);assert.ok(engine.submit(b,{type:'transfer',owner:'teal',source:src,target,pct,expectedStamp:q.stamp}).ok);}
test('canonical active uses exact legacy rules and rank remains legacy only',()=>{
 const a=legacy.init(map,cfg);dispatch(a,'home-l','inlet-l');engine.step(a,99);const raw=active(a,'ranked');
 assert.equal(engine.rulesFor(a),engine.LEGACY_RULES);assert(validateActiveShape(raw,'ranked',record));
 assert.deepEqual(canonicalActiveBattle(raw,'ranked',record).battle,a);
 const b=engine.initForRules(engine.GLASS_RULES,map,opt);dispatch(b,'home-l','inlet-l');engine.step(b,99);
 const practice=active(b,'practice','adaptive-expansion');assert(validateActiveShape(practice,'practice',{}));assert.deepEqual(canonicalActiveBattle(practice,'practice',{}).battle,b);
 assert.equal(validateActiveShape({...practice,kind:'ranked'},'ranked',record),false);
 assert.equal(canonicalActiveBattle({...practice,practicePolicy:'expansion'},'practice',{}),null);
 assert.equal(canonicalActiveBattle({...raw,kind:'practice',practicePolicy:'adaptive-expansion'},'practice',{}),null);
 assert.equal(engine.restore({...b,rules:'unrecognized'}),null);
});
test('new rule requires explicit Glass exact map, standard/expert, 70% and real player',()=>{
 for(const bad of [{...opt,difficulty:'learning'},{...opt,supplyPercent:50},{...opt,ai:{teal:false,copper:{difficulty:tier,policy:'cut'}}},{...opt,ai:{teal:{policy:'defensive'},copper:{policy:'expansion'}}}])assert.throws(()=>engine.initForRules(engine.GLASS_RULES,map,bad));
 assert.throws(()=>engine.initForRules(engine.GLASS_RULES,authoredMaps.fork,opt));assert.throws(()=>engine.initForRules(engine.GLASS_RULES,{...map,title:'Other'},opt));
 assert.equal(engine.init(map,opt).rules,engine.LEGACY_RULES);
 const a=engine.init(map,opt),b=engine.initForRules(engine.GLASS_RULES,map,opt);
 assert.deepEqual(a.config,b.config);assert.deepEqual(a.nodes,b.nodes);assert.deepEqual(a.map,b.map);
});
test('completed recording / restart and paid fork preserve actual rule pins and bytes',()=>{
 for(const rule of [engine.LEGACY_RULES,engine.GLASS_RULES]){
 const b=engine.initForRules(rule,map,opt);dispatch(b,'home-l','inlet-l');engine.step(b,100);dispatch(b,'inlet-l','guard-l');engine.step(b,18000);
 const rec=captureCompleted(engine.serialize(b));const lab=createLab(rec);
 assert.deepEqual(loadRecord(rec),b);assert.equal(lab.original(),rec.battle);
 const before=JSON.parse(lab.inspectDecision(1).serialized);assert.equal(before.rules,rule);
 const restart=lab.restartExactSeed();assert.equal(JSON.parse(restart.start).rules,rule);assert(restart.send('home-l','sill-l',50).ok);restart.advance(18000);
 assert.equal(lab.compareCompleted(restart.serialized()).recordingUnchanged,true);assert.equal(lab.original(),rec.battle);
 }
});

test('mixed-rule archive keeps exact legacy bytes, selected and latest valid public reader, actual independent forks',()=>{const storeMap=new Map(),store={getItem:k=>storeMap.get(k)??null,setItem:(k,v)=>storeMap.set(k,String(v)),removeItem:k=>storeMap.delete(k)};const records=[];for(const rule of [engine.LEGACY_RULES,engine.GLASS_RULES]){const b=engine.initForRules(rule,map,opt);dispatch(b,'home-l','inlet-l');engine.step(b,100);dispatch(b,'inlet-l','guard-l');engine.step(b,18000);records.push(captureCompleted(engine.serialize(b)));}const legacyRaw=JSON.stringify(records[0],null,2);store.setItem(RECORD_KEY,legacyRaw);assert.equal(readRecording(store).battle,records[0].battle);saveEchoArchiveRecording(store,records[1],{expected:legacyRaw,origin:'practice',newId:()=> 'adaptive'});const saved=store.getItem(RECORD_KEY);assert.equal(JSON.parse(saved).records[0].raw,legacyRaw);assert.equal(readEchoArchive(store).items.length,2);assert.equal(readEchoArchive(store).items[1].rivalLabel,'Adaptive rival');assert.equal(readRecording(store).battle,records[1].battle);assert.equal(readRecording(store,{id:'legacy'}).battle,records[0].battle);for(const [i,id] of ['legacy','adaptive'].entries()){const l=createLab(openEchoArchiveRecording(store,id,saved)),rule=i?engine.GLASS_RULES:engine.LEGACY_RULES;const branch=l.restartExactSeed();assert.equal(JSON.parse(branch.start).rules,rule);assert(branch.send('home-l','sill-l',50).ok);branch.advance(18000);assert(l.compareCompleted(branch.serialized()).recordingUnchanged);assert.equal(store.getItem(RECORD_KEY),saved);}const corrupt=JSON.parse(saved);corrupt.records[1].raw=JSON.stringify({...records[1],schema:99});store.setItem(RECORD_KEY,JSON.stringify(corrupt));assert.equal(readRecording(store).battle,records[0].battle);assert.throws(()=>readRecording(store,{id:'adaptive'}));});
