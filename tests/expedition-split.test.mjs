import test from 'node:test';import assert from 'node:assert/strict';import*as b from '../src/expedition-split-sequence-battle.mjs';import*as r from '../src/expedition-split-reactive-sequence-battle.mjs';import*as old from './expedition-sequence-reference.mjs';
const map={id:'split-test',title:'Split Test',factions:['teal','copper'],player:'teal',objective:{kind:'sequence',stages:[{kind:'circuit',nodes:['relay'],scoreGoal:100,periodTicks:20},{kind:'commit',sites:['north','south'],siteGoals:{north:8,south:9},scoreGoal:17,minGarrison:5}]},nodes:[['home','core','teal',30],['relay','relay','teal',20],['forge','forge','teal',12],['north','vault','teal',30],['south','vault','teal',30],['wall','bastion',null,20],['rival','core','copper',30]].map(([id,type,owner,units],i)=>({id,type,owner,units,x:100+i*100,y:300})),edges:[['home','relay',100],['relay','forge',100],['relay','north',100],['relay','south',100],['home','wall',1],['wall','rival',100]].map(([from,to,ticks],i)=>({id:'edge-'+i,from,to,ticks}))};
const opts={ai:{teal:false,copper:false}};
for(const e of [b,r])test(e.RULES+' actual pair rounding, valid combos, real neutral combat, canonical restore',()=>{
 assert.equal(e.availableLoadouts(map).length,20);assert.equal(e.availableLoadouts(map).filter(Array.isArray).length,13);
 for(const pair of [['logistics','echo-root'],['logistics','open-crucible'],['basic','expansion'],['expansion','expansion']])assert.throws(()=>e.init(map,{...opts,doctrines:{teal:pair}}));
 const l=e.loadoutEffects(['logistics','expansion']);assert.equal(l.graceTicks,130);assert.equal(l.connectedForgeRateDelta,-68);assert.equal(l.coreCapDelta,-5);assert.equal(l.neutralDefensePercent,95);
 const s=e.init(map,{...opts,doctrines:{teal:['fortification','expansion'],copper:['echo-root','deep-anchor']}});assert.deepEqual(s.config.doctrines.teal,['expansion','fortification']);assert.equal(e.nodeStats(s,s.nodes.find(n=>n.id==='home')).cap,60);
 assert.equal(e.quoteTransfer(s,'teal','home','wall',100).count,30);assert(e.submit(s,{type:'transfer',owner:'teal',source:'home',target:'wall',pct:100}).ok);e.step(s,1);assert.equal(s.nodes.find(n=>n.id==='wall').owner,'teal');assert.equal(s.nodes.find(n=>n.id==='wall').units,1);assert.equal(e.nodeStats(s,s.nodes.find(n=>n.id==='wall')).defense,1575);assert(e.endReport(s).conserved);assert.deepEqual(e.restore(e.serialize(s)),s);
 const forged=structuredClone(s);forged.config.doctrines.teal.reverse();assert.equal(e.restore(forged),null);assert.equal(old.restore(e.serialize(s)),null);
 const t=e.init(map,{...opts,doctrines:{teal:['echo-root','deep-anchor']}});assert.equal(e.quoteTransfer(t,'teal','relay','north',50).eta,90);assert.equal(e.quoteTransfer(t,'teal','north','relay',50).eta,105);
});
test('full100 normal exact current engine behavior',()=>{
 for(const id of b.availableLoadouts(map).filter(x=>typeof x==='string')){
 const cfg={difficulty:'expert',seed:31,doctrines:{teal:id,copper:'basic'},ai:{teal:{policy:'cut'},copper:{policy:'expansion'}}},a=old.init(map,cfg),s=b.init(map,cfg);old.step(a,1000);b.step(s,1000);s.rules=a.rules;assert.deepEqual(s,a)}
});
