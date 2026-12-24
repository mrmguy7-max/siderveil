import test from 'node:test';import assert from 'node:assert/strict';import * as old from '../src/expedition-dual-battle.mjs';import * as micro from '../src/expedition-dual-micro-battle.mjs';import {maps as cohort,metadata as cmeta} from '../src/foundry-null-qualified-data.mjs';import {maps as archive,metadata as ameta} from '../src/empyrean-archive-qualified-study.mjs';
const maps=[...cohort,...archive],meta={...cmeta,...ameta};
const derive=(s,id)=>{let h=s>>>0;for(const c of id)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const opts=(m,tier,seed)=>({difficulty:tier,seed:derive(seed,m.id),doctrines:{teal:'basic',...meta[m.id].rivalDoctrines},ai:{copper:{policy:'expansion'}},allowEliminatedSurrender:true});
for(const [id,tier,seed,tick] of [['null-proto-quota','standard',640437848,1838],['null-6-b','standard',1,1576],['archive-proto-quota','learning',1,1690]])test('actual idle tiny quota finishes legally: '+id,()=>{
 const m=maps.find(m=>m.id===id),a=old.init(m,opts(m,tier,seed)),b=micro.init(m,opts(m,tier,seed));old.step(a,18000);micro.step(b,18000);assert.equal(a.result.reason,'time-limit');assert.equal(a.result.winner,null);assert.deepEqual(b.result,{winner:'copper',reason:'commit',tick});
 assert.deepEqual(b.siteScores.copper,m.objective.siteGoals);assert.equal(b.ledger.copper.objectiveWithdrawn,m.objective.scoreGoal);assert(micro.endReport(b).conserved);assert.deepEqual(micro.replay(b),b);assert.deepEqual(micro.restore(micro.serialize(b)),b);assert.equal(micro.restore(old.serialize(a)),null);
});
test('ordinary single aggregate and larger quotas unchanged before any tiny completion opportunity',()=>{
 const base=maps.find(m=>m.id==='null-proto-quota');
 for(const mode of ['aggregate','single','larger']){
  const m=structuredClone(base);
  if(mode==='aggregate')delete m.objective.siteGoals;
  if(mode==='single'){delete m.objective.siteGoals;m.objective.sites=[m.objective.sites[0]]}
  if(mode==='larger'){m.objective.siteGoals=Object.fromEntries(m.objective.sites.map(x=>[x,200]));m.objective.scoreGoal=400}
  const a=old.init(m,opts(m,'standard',640437848)),b=micro.init(m,opts(m,'standard',640437848));old.step(a,1000);micro.step(b,1000);b.rules=a.rules;assert.deepEqual(b,a);
 }
});
