import test from 'node:test';
import assert from 'node:assert/strict';
import {init,step,submit,quoteTransfer,serialize,restore,replay,endReport,RULES} from '../src/core.mjs';
import {authoredMaps,MAP_IDS,TIERS} from '../src/progression.mjs';
function seedFor(id,diff,doc='basic'){let x=2166136261;for(const c of id+'|'+diff+'|'+doc)x=Math.imul(x^c.charCodeAt(0),16777619)>>>0;return x}
test('all 72 default idle campaigns resolve by actual legal battle, including former ten stalemates',()=>{
 for(const tier of TIERS)for(const id of MAP_IDS){
  const map=authoredMaps[id],s=init(map,{difficulty:tier,seed:seedFor(id,tier)});
  step(s,18000);assert.notEqual(s.result?.reason,'time-limit',id+'/'+tier);
  assert(endReport(s).conserved);assert.equal(serialize(restore(serialize(s))),serialize(s));assert.equal(serialize(replay(s)),serialize(s));
 }
});
test('quiet decisive endgames are faction-label/order invariant and use real paid public orders',()=>{
 const map=authoredMaps['lattice-riven'], opts={difficulty:'expert',seed:seedFor(map.id,'expert'),ai:{teal:false,copper:{difficulty:'expert',policy:'expansion'}}};
 const a=init(map,opts);step(a,18000);
 const ren=o=>o==='teal'?'amber':o==='copper'?'zinc':o;
 const b=init({...map,player:ren(map.player),factions:map.factions.map(ren).reverse(),nodes:map.nodes.map(n=>({...n,owner:ren(n.owner)}))},{...opts,ai:{amber:false,zinc:opts.ai.copper}});
 step(b,18000);assert.equal(b.result.tick,a.result.tick);assert.equal(b.result.winner,ren(a.result.winner));
 assert.deepEqual(a.commands.map(c=>({...c,owner:ren(c.owner)})),b.commands);
 assert.deepEqual(a.nodes.map(n=>({...n,owner:ren(n.owner)})),b.nodes);
 const p=init(map,{...opts,ai:{teal:false,copper:false}});
 for(const c of a.commands){step(p,c.tick-p.tick);assert(submit(p,c).ok)}step(p,a.tick-p.tick);
 for(const key of ['nodes','packets','events','ledger','result'])assert.deepEqual(p[key],a[key]);
});
test('explicit malformed fraction and difficulty reject atomically, only omitted defaults',()=>{
 const s=init('tutorial',{ai:{teal:false,copper:false}}),base=serialize(s);
 for(const pct of [null,'50',[50],{},true,0]){const c={type:'transfer',owner:'teal',source:'a',target:'b',pct};assert(!quoteTransfer(s,c.owner,c.source,c.target,pct).ok);assert(!submit(s,c).ok);assert.equal(serialize(s),base)}
 assert.equal(submit(s,{type:'transfer',owner:'teal',source:'a',target:'b'}).total,12);
 for(const difficulty of [null,['learning'],{},1,true]){assert.throws(()=>init('tutorial',{difficulty}));assert.throws(()=>init('tutorial',{ai:{copper:{difficulty}}}));const t=JSON.parse(base);t.config.difficulty=difficulty;assert.equal(restore(t),null);const u=JSON.parse(serialize(init('tutorial')));u.config.ai.copper.difficulty=difficulty;assert.equal(restore(u),null)}
 assert.equal(init('tutorial').config.difficulty,'standard');assert.equal(RULES,'siderveil-campaign-core-3');
 const old=JSON.parse(base);old.rules='siderveil-campaign-core-1';assert.equal(restore(old),null);
});
test('custom map pooled garrisons and large in-flight packets are conserved and exactly restorable',()=>{
 const m={id:'pooled',title:'Pooled units',factions:['teal','copper'],player:'teal',objective:{kind:'conquest'},nodes:[{id:'a',type:'core',x:100,y:100,owner:'teal',units:1e6},{id:'b',type:'core',x:500,y:500,owner:'teal',units:1e6},{id:'c',type:'core',x:900,y:900,owner:'copper',units:1e6}],edges:[{id:'ab',from:'a',to:'b',ticks:10},{id:'bc',from:'b',to:'c',ticks:10}]};
 const s=init(m,{ai:{teal:false,copper:false}});
 assert(submit(s,{type:'transfer',owner:'teal',source:'a',target:'b',pct:100}).ok);step(s,10);assert.equal(s.nodes[1].units,2e6);assert.equal(serialize(restore(serialize(s))),serialize(s));
 assert(submit(s,{type:'transfer',owner:'teal',source:'b',target:'c',pct:100}).ok);assert.equal(s.packets[0].count,2e6);assert.equal(serialize(restore(serialize(s))),serialize(s));step(s,10);
 assert.equal(s.result.winner,'teal');assert(endReport(s).conserved);assert.equal(serialize(restore(serialize(s))),serialize(s));assert.equal(serialize(replay(s)),serialize(s));
 const tamper=JSON.parse(serialize(s));tamper.nodes[1].units=9e6;assert.equal(restore(tamper),null);
});
