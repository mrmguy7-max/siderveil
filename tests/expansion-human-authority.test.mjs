import test from 'node:test';
import assert from 'node:assert/strict';
import * as exp from '../src/expedition-catalog.mjs';
import * as base from '../src/expedition-battle.mjs';
import * as dual from '../src/expedition-dual-battle.mjs';
import * as micro from '../src/expedition-dual-micro-battle.mjs';
import * as siegeBattle from '../src/expedition-siege-battle.mjs';
import * as split from '../src/expedition-split-sequence-battle.mjs';
import * as reactive from '../src/expedition-split-reactive-sequence-battle.mjs';
import * as tb from '../src/trials/src/expedition-battle.mjs';
import * as td from '../src/trials/src/expedition-dual-battle.mjs';
import * as tr from '../src/trial-suite.mjs';
import * as co from '../src/conclave-catalog.mjs';
import * as si from '../src/siege-catalog.mjs';
import * as as from '../src/ascendant-catalog.mjs';
import * as cu from '../src/custom-chain.mjs';
import {createExpeditionSeries} from '../src/expedition-series.mjs';
import {createExpeditionSeries as trialSeries} from '../src/trials/src/expedition-series-trial-surrender.mjs';
import {expeditionStore} from '../src/expedition-store.mjs';
import * as adapter from '../src/expedition-adapter.mjs';
import {openingTrialStore} from '../src/opening-trial-store.mjs';
const mem=(values={})=>({values:structuredClone(values),getItem(k){return this.values[k]??null},setItem(k,v){this.values[k]=v}});
const legal=(b,engine,owner)=>b.nodes.filter(n=>n.owner===owner&&n.units).flatMap(n=>b.map.edges.filter(e=>e.from===n.id||e.to===n.id).map(e=>({type:'transfer',owner,source:n.id,target:e.from===n.id?e.to:e.from,pct:50}))).find(c=>engine.quoteTransfer(b,c.owner,c.source,c.target,c.pct).ok);
const api=(x)=>({submit:x.submit,encode:x.serializeOperation,restore:x.restoreOperation,b:s=>s.front,step:x.step});
test('Every authored Expedition, Trial, Conclave, Siege and Ascendant opening rejects rival human orders, including deterministic injected battle state, at all tiers',()=>{
 const cases=[...exp.EXPEDITIONS.map(e=>[api(exp),tier=>exp.initOperation(e.id,{tier})]),...tr.OPENING_TRIALS.map(e=>[{submit:tr.openingSubmit,encode:tr.serializeOpeningTrial,restore:tr.restoreOpeningTrial,b:tr.trialBattle,step:tr.openingStep,trial:true},tier=>tr.initOpeningTrial(e.id,tier)]),...co.CONCLAVES.flatMap(e=>e.routes.map(r=>[api(co),tier=>co.initOperation(e.id,{tier,routeId:r.id})])),...si.SIEGES.map(e=>[{submit:si.submit,encode:si.serializeSiege,restore:si.restoreSiege,b:s=>s.battle,step:si.step},tier=>si.initSiege(e.id,{tier})]),...as.ASCENDANTS.map(e=>[{submit:as.submit,encode:as.serializeAscendant,restore:as.restoreAscendant,b:s=>s.battle,step:as.step},tier=>as.initAscendant(e.id,{tier})])];
 for(const [m,init] of cases)for(const tier of ['learning','standard','expert']){
  const s=init(tier),b=m.b(s),engine=(m.trial?[tb,td]:[base,dual,micro,siegeBattle,split,reactive]).find(e=>e.RULES===b.rules);
  assert(engine,b.rules);
  const rival=b.map.factions.filter(o=>o!==b.map.player).map(o=>legal(b,engine,o)).find(Boolean);
  assert(rival,b.map.id);const before=m.encode(s);
  assert(!m.submit(s,rival).ok,b.map.id);assert.equal(m.encode(s),before);
  assert(engine.submit(b,rival).ok);assert.equal(m.restore(m.encode(s)),null,b.map.id);
  const fresh=init(tier),human=legal(m.b(fresh),engine,b.map.player);assert(human,b.map.id);
  assert(m.submit(fresh,human).ok,b.map.id);assert.equal(m.encode(m.restore(m.encode(fresh))),m.encode(fresh),b.map.id);
 }
});
const map=id=>({id,title:id,player:'teal',factions:['teal','copper'],nodes:[{id:'home',type:'core',owner:'teal',units:100,x:100,y:100},{id:'goal',type:'relay',owner:'copper',units:1,x:500,y:100},{id:'rival',type:'core',owner:'copper',units:5,x:900,y:100}],edges:[{id:'home-goal',from:'home',to:'goal',ticks:1},{id:'goal-rival',from:'goal',to:'rival',ticks:1}],objective:{kind:'circuit',nodes:['goal'],scoreGoal:1,periodTicks:20}});
const maps=['a','b'].map(map),spec={maps,operations:[{id:'fixture-authority',title:'Fixture',revision:1,fronts:['a','b'],rivals:maps.map(()=>({copper:{doctrine:'basic',policy:'defensive'}}))}]};
for(const [series,engine,label] of [[createExpeditionSeries,base,'expedition'],[trialSeries,tb,'multi-front trial']])test(label+' rejects forged prior success and failed-attempt receipts, including chronological order',()=>{
 const m=series(spec),fresh=()=>m.initOperation('fixture-authority'),cmd={type:'transfer',owner:'teal',source:'home',target:'goal',pct:100};
 const lose=s=>{m.step(s,20);assert.equal(s.phase,'defeated');};
 const win=s=>{assert(m.submit(s,cmd).ok);m.step(s,25);assert.equal(s.phase,'between');};
 // Construct a genuine legacy full-history payload without relying on post-patch compaction behavior.
 const a=fresh();lose(a);const attempt0=a.attempts[0];assert(m.retryFront(a).ok);win(a);assert(m.advanceFront(a).ok);lose(a);const attempt1=a.attempts.at(-1);assert(m.retryFront(a).ok);
 delete a.archivedAttemptCount;a.attempts=[attempt0,attempt1];const normal=m.serializeOperation(a);assert.equal(m.serializeOperation(m.restoreOperation(normal)),normal);
 const reversed=structuredClone(a);reversed.attempts.reverse();assert.equal(m.restoreOperation(m.serializeOperation(reversed)),null);
 const invalid=structuredClone(a);invalid.attempts[0].frontIndex=-1;assert.equal(m.restoreOperation(m.serializeOperation(invalid)),null);
 const tampered=fresh();assert(engine.submit(tampered.front,legal(tampered.front,engine,'copper')).ok);lose(tampered);assert.equal(m.restoreOperation(m.serializeOperation(tampered)),null);
 const failed=structuredClone(a);failed.attempts[0]=tampered.attempts[0];assert.equal(m.restoreOperation(m.serializeOperation(failed)),null);
 const forged=fresh();assert(m.submit(forged,cmd).ok);m.step(forged,19);assert.equal(forged.phase,'battle');assert(engine.submit(forged.front,legal(forged.front,engine,'copper')).ok);m.step(forged,6);assert.equal(forged.phase,'between');assert.equal(m.restoreOperation(m.serializeOperation(forged)),null);
 const receipt=structuredClone(a);receipt.receipts[0]=forged.receipts[0];assert.equal(m.restoreOperation(m.serializeOperation(receipt)),null);
});
test('ranked Expedition and multi-front Trial stores reject replay-valid foreign-player checkpoints and cold payloads without replacing bytes',()=>{
 const tier='standard',id='astral-foundry-proto',run='authority-fixture',m=mem(),db=expeditionStore(m,{...adapter,canWrite:()=>true});
 assert(db.load('ranked').ok);const s=exp.initOperation(id,{tier}),before=exp.serializeOperation(s);assert(db.begin('ranked',run,before).ok);
 const key=Object.keys(m.values)[0],original=m.values[key];assert(base.submit(s.front,legal(s.front,base,'copper')).ok);
 const altered=exp.serializeOperation(s);assert.equal(db.checkpoint('ranked',run,altered).ok,false);assert.equal(m.values[key],original);
 const payload=JSON.parse(original);payload.active.operation=altered;const raw=JSON.stringify(payload),cold=mem({[key]:raw});assert(!expeditionStore(cold,{...adapter,canWrite:()=>true}).load('ranked').ok);assert.equal(cold.values[key],raw);
 const def=tr.OPENING_TRIALS.find(x=>x.id==='toll-and-writ'),tm=mem(),opts={canWrite:()=>true,readRanked:()=>({records:{[def.unlockOperation]:{[tier]:{wins:1,stars:1}}}})},tdb=openingTrialStore(tm,opts);
 assert(tdb.load('ranked').ok);assert(tdb.begin('ranked',def.id,tier,run).ok);
 const ts=tr.initOpeningTrial(def.id,tier),battle=tr.trialBattle(ts),eng=[tb,td].find(e=>e.RULES===battle.rules),owner=battle.map.factions.find(o=>o!==battle.map.player);assert(eng.submit(battle,legal(battle,eng,owner)).ok);
 const tk=Object.keys(tm.values)[0],tbefore=tm.values[tk],taltered=tr.serializeOpeningTrial(ts);assert(!tdb.checkpoint('ranked',run,taltered).ok);assert.equal(tm.values[tk],tbefore);
 const tenvelope=JSON.parse(tbefore);tenvelope.active.payload=taltered;const traw=JSON.stringify(tenvelope),tcold=mem({[tk]:traw});assert(!openingTrialStore(tcold,opts).load('ranked').ok);assert.equal(tcold.values[tk],traw);
});


import {maps as p} from '../src/expedition-prototype.mjs';
import {maps as n} from '../src/null-meridian-qualified-study.mjs';
import {maps as q} from '../src/foundry-null-qualified-data.mjs';
import {maps as ar} from '../src/archive-qualified-data.mjs';
import {maps as ap} from '../src/empyrean-archive-qualified-study.mjs';
import {maps as sv} from '../src/sovereign-qualified-data.mjs';
import {maps as sp} from '../src/sovereign-throne-qualified-data.mjs';
import {customChainStore} from '../src/custom-chain-store.mjs';
test('All authored Custom starting fronts reject rival human orders at all tiers, preserve legitimate opens, and retain invalid bytes',()=>{
 const catalog=cu.createCustomCatalog({operations:exp.EXPEDITIONS,maps:[...new Map([...q,...ar,...sv,...p,...n,...ap,...sp].map(m=>[m.id,m])).values()],layouts:exp.expeditionLayouts,itineraries:exp.expeditionItineraries});
 const entries=catalog.list();
 for(const [i,f] of entries.entries())for(const tier of ['learning','standard','expert']){
  const recipe={schema:1,id:'custom-authority',revision:1,name:'Authority fixture',tier,seed:0,doctrine:'basic',preset:'authored',fronts:[{id:f.id},{id:entries[(i+1)%entries.length].id}]},x=cu.validateCustomRecipe(recipe,catalog,5),s=x.initial(),b=s.front,m=x.engine,eng=[base,dual,micro].find(e=>e.RULES===b.rules);
  const rival=b.map.factions.filter(o=>o!==b.map.player).map(o=>legal(b,eng,o)).find(Boolean),human=legal(b,eng,b.map.player);assert(rival&&human,b.map.id);
  const before=m.serializeOperation(s);assert(!m.submit(s,rival).ok);assert.equal(m.serializeOperation(s),before);assert(eng.submit(b,rival).ok);const altered=m.serializeOperation(s);assert.equal(x.restore(altered),null);
  const clean=x.initial();assert(m.submit(clean,human).ok);assert.equal(m.serializeOperation(x.restore(m.serializeOperation(clean))),m.serializeOperation(clean));
  if(i===0){const storage=mem(),cfg={allowance:()=>5,canWrite:()=>true},db=customChainStore(storage,catalog,cfg);assert(db.load().ok);assert(db.saveSlot(0,recipe).ok);assert(db.begin(0,'authority').ok);
   const key=Object.keys(storage.values)[0],original=storage.values[key];assert(!db.checkpoint('authority',altered).ok);assert.equal(storage.values[key],original);
   const envelope=JSON.parse(original);envelope.active.operation=altered;const raw=JSON.stringify(envelope),cold=mem({[key]:raw});assert(!customChainStore(cold,catalog,cfg).load().ok);assert.equal(cold.values[key],raw);
  }
 }
});
test('Legal rival commits from a raw interpreter are rejected by both operation wrappers, including cold replay',()=>{
 const quota={id:'quota',title:'quota',player:'teal',factions:['teal','copper'],nodes:[{id:'home',type:'core',owner:'teal',units:30,x:100,y:100},{id:'player-site',type:'vault',owner:'teal',units:24,x:300,y:100},{id:'rival-site',type:'vault',owner:'copper',units:24,x:600,y:100},{id:'rival',type:'core',owner:'copper',units:30,x:900,y:100}],edges:[{id:'home-site',from:'home',to:'player-site',ticks:3},{id:'site-site',from:'player-site',to:'rival-site',ticks:3},{id:'site-rival',from:'rival-site',to:'rival',ticks:3}],objective:{kind:'commit',sites:['player-site','rival-site'],scoreGoal:10,minGarrison:3,siteGoals:{'player-site':4,'rival-site':6}}};
 for(const [factory,engine] of [[createExpeditionSeries,dual],[trialSeries,td]]){
  const m=factory({maps:[quota,maps[0]],operations:[{...spec.operations[0],fronts:['quota','a']}]}),s=m.initOperation('fixture-authority'),c={type:'commit',owner:'copper',site:'rival-site',pct:50};
  assert(engine.quoteCommit(s.front,c.owner,c.site,c.pct).ok);const before=m.serializeOperation(s);assert(!m.quoteObjectiveOrder(s,c.owner,c.site,c.pct).ok);assert(!m.submit(s,c).ok);assert.equal(m.serializeOperation(s),before);
  assert(engine.submit(s.front,c).ok);assert.equal(m.restoreOperation(m.serializeOperation(s)),null);
 }
});
