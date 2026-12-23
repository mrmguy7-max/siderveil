import test from 'node:test';import assert from 'node:assert/strict';
import {init,step,submit,quoteTransfer,view,serialize,restore,replay,endReport,MAPS,ROLE_STATS} from '../src/core.mjs';
import {DOCTRINE_TREE,availableDoctrines} from '../src/doctrines.mjs';
const nodes=[{id:'a',type:'core',owner:'teal',units:60,x:100,y:100},{id:'b',type:'forge',owner:'teal',units:20,x:200,y:100},{id:'c',type:'relay',owner:'teal',units:16,x:300,y:100},{id:'d',type:'vault',owner:'teal',units:80,x:400,y:100},{id:'e',type:'forge',owner:'teal',units:0,x:400,y:300},{id:'f',type:'core',owner:'copper',units:60,x:700,y:100},{id:'g',type:'bastion',owner:null,units:20,x:550,y:300}];
const edges=[['a','b'],['b','c'],['c','d'],['d','f'],['f','g'],['g','e']].map(([from,to])=>({id:from+'-'+to,from,to,ticks:100}));
const map={id:'vault-probe',title:'Vault probe',player:'teal',factions:['teal','copper'],objective:{kind:'conquest'},nodes,edges};
const make=(d='basic',difficulty='standard')=>init(map,{difficulty,doctrines:{teal:d},ai:{teal:false,copper:false},seed:1});
const node=(s,id)=>view(s).nodes.find(n=>n.id===id);
const send=(s,o,a,b,pct=100)=>submit(s,{type:'transfer',owner:o,source:a,target:b,pct});
test('doctrine tree explicit unlock, one choice only, no absent-role misleading selection',()=>{
 assert.equal(DOCTRINE_TREE.length,7);assert.deepEqual(availableDoctrines(0,map).filter(x=>x.available).map(x=>x.id),['basic']);
 assert.equal(availableDoctrines(1,map).filter(x=>x.available).length,4);assert.equal(availableDoctrines(2,map).filter(x=>x.available).length,6);assert.equal(availableDoctrines(3,map).filter(x=>x.available).length,7);
 assert(!availableDoctrines(4,MAPS.fork).find(x=>x.id==='deep-anchor').available);assert.throws(()=>make(['logistics','echo-root']));
});
test('Echo Root softens cut by +10 points but slower relay; same exact stats each AI difficulty',()=>{
 for(const difficulty of ['learning','standard','expert']){
 const a=make('basic',difficulty),b=make('echo-root',difficulty);assert.equal(quoteTransfer(a,'teal','c','d',50).eta,85);assert.equal(quoteTransfer(b,'teal','c','d',50).eta,95);
 step(a,100);step(b,100);assert.equal(node(a,'e').growthPercent,70);assert.equal(node(b,'e').growthPercent,80);
 step(a,200);step(b,200);assert(node(b,'e').units>node(a,'e').units);assert(endReport(b).conserved)
 }
});
test('Open Crucible connected production +0.15 but lower cap; no faster isolated Forge',()=>{
 const a=make(),b=make('open-crucible');assert.equal(node(b,'b').rate,1500);assert.equal(node(b,'b').cap,35);assert.equal(node(b,'e').rate,1350);assert.equal(node(b,'e').cap,35);
 step(a,200);step(b,200);assert(node(b,'b').units>node(a,'b').units);step(a,600);step(b,600);assert.equal(node(a,'b').units,45);assert.equal(node(b,'b').units,35)
});
test('Vault staging 105 cap with slow .7 growth, reinforcement above cap legal; Deep Anchor pays travel cost, restore uses packet owner even if source taken',()=>{
 const a=make(),b=make('deep-anchor');assert.deepEqual(ROLE_STATS.vault,{rate:700,cap:105,defense:1000});assert.equal(node(b,'d').defense,1100);assert.equal(quoteTransfer(a,'teal','d','f',50).eta,100);assert.equal(quoteTransfer(b,'teal','d','f',50).eta,110);
 assert(send(b,'teal','d','f',100).ok);assert(send(b,'copper','f','d',100).ok);step(b,100);assert.equal(node(b,'d').owner,'copper');assert.deepEqual(restore(serialize(b)),b);step(b,10);assert(endReport(b).conserved);assert.equal(serialize(replay(b)),serialize(b));
 step(a,1000);assert.equal(node(a,'d').units,105);assert(send(a,'teal','c','d',100).ok);step(a,85);assert(node(a,'d').units>105);assert(endReport(a).conserved)
});

test('Deep Anchor real fixed paid attack resisted, but delayed outbound capture misses deadline',()=>{
 function scenario(attack){
 const map={id:'anchor-probe',title:'Anchor probe',player:'teal',factions:['teal','copper'],objective:{kind:'hold',nodes:['b'],ticks:100},
 nodes:[{id:'a',type:'core',x:100,y:100,owner:'teal',units:30},{id:'b',type:attack?'vault':'bastion',x:300,y:100,owner:attack?'teal':'copper',units:attack?20:10},{id:'c',type:attack?'core':'vault',x:500,y:100,owner:attack?'copper':'teal',units:attack?0:30},{id:'d',type:'core',x:700,y:100,owner:'copper',units:30}],
 edges:[{id:'a-b',from:'a',to:'b',ticks:100},{id:'b-c',from:'b',to:'c',ticks:100},{id:'c-d',from:'c',to:'d',ticks:100}]};return map}
 // Same 24 hostile units arrive t100; target grows23 so plain loses but 1.1 defense costs26.
 for(const [doctrine,expected]of [['basic','copper'],['deep-anchor','teal']]){
 // Rebuild with real paid starting inventory, never mutate runtime quantities.
 const m=scenario(true);m.nodes.find(n=>n.id==='c').units=24;const x=init(m,{ai:{teal:false,copper:false},doctrines:{teal:doctrine}});
 assert(send(x,'copper','c','b',100).ok);step(x,100);assert.equal(node(x,'b').owner,expected);assert(endReport(x).conserved);
 }
 // Same 30-unit paid assault vs held objective across a Vault outbound edge.
 for(const [doctrine,winner]of [['basic',null],['deep-anchor','copper']]){
 const s=init(scenario(false),{ai:{teal:false,copper:false},doctrines:{teal:doctrine}});
 assert(send(s,'teal','c','b',100).ok);step(s,100);assert.equal(s.result?.winner??null,winner);assert(endReport(s).conserved)
 }
});
