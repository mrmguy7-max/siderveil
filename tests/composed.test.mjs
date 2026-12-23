import test from 'node:test';import assert from 'node:assert/strict';
import {init,step,submit,quoteTransfer,edgePreview,view,serialize,restore,replay,endReport} from '../src/core.mjs';
const N=(id,type,owner,units,x)=>({id,type,owner,units,x,y:500});
const E=(from,to,ticks,window)=>({id:from+'-'+to,from,to,ticks,...(window?{window}:{})});
const m={id:'composition',title:'Composition',player:'teal',factions:['teal','copper'],objective:{kind:'conquest'},nodes:[N('a','core','teal',40,100),N('b','vault','teal',45,300),N('c','relay','copper',75,500),N('d','core','copper',40,700)],edges:[E('a','b',80),E('b','c',100,{period:240,fastDuration:40,fastTicks:61,offset:0}),E('c','d',100)]};
const opts={seed:17,ai:{teal:false,copper:false},doctrines:{teal:'deep-anchor',copper:'echo-root'}};
test('timed phase and owner doctrine compose before one exact ceiling; both sides actual quote, old departure owner retained after source capture',()=>{
 const s=init(m,opts);
 assert.equal(edgePreview(s,'b','c').eta,68);assert.equal(edgePreview(s,'c','b').eta,58);
 assert.equal(edgePreview(s,'b','c').nextEta,110);assert.equal(edgePreview(s,'c','b').nextEta,95);
 assert.equal(quoteTransfer(s,'teal','b','c',100).eta,68);assert.equal(quoteTransfer(s,'copper','c','b',100).eta,58);
 assert(submit(s,{type:'transfer',owner:'teal',source:'b',target:'c',pct:100}).ok);assert(submit(s,{type:'transfer',owner:'copper',source:'c',target:'b',pct:100}).ok);
 step(s,40);assert.equal(edgePreview(s,'b','c').eta,110);assert.equal(view(s).packets.find(p=>p.owner==='teal').arrivalTick,68);
 step(s,18);assert.equal(view(s).nodes.find(n=>n.id==='b').owner,'copper');assert.equal(edgePreview(s,'b','c').eta,100);
 const saved=restore(serialize(s));assert.deepEqual(saved,s);step(saved,10);step(s,10);assert.deepEqual(saved,s);
 assert.equal(view(s).nodes.find(n=>n.id==='c').owner,'teal');assert(endReport(s).conserved);assert.equal(serialize(replay(s)),serialize(s));
});
test('combined rules version refuses older experimental saves, never silently mixes future ETA',()=>{
 const s=init(m,opts);for(const rules of ['siderveil-slice-3','siderveil-doctrine-experiment-1','siderveil-timed-edge-experiment-1','siderveil-threeway-experiment-1']){const bad=JSON.parse(serialize(s));bad.rules=rules;assert.equal(restore(bad),null)}
});
