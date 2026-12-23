import test from 'node:test';import assert from 'node:assert/strict';
import {init,step,submit,quoteTransfer,edgePreview,view,serialize,restore,replay,endReport} from '../src/core.mjs';
const map={id:'window-probe',title:'Window probe',player:'teal',factions:['teal','copper'],objective:{kind:'hold',nodes:['b'],ticks:320},
 nodes:[{id:'a',type:'core',x:100,y:100,owner:'teal',units:50},{id:'b',type:'forge',x:500,y:100,owner:'copper',units:5},{id:'c',type:'core',x:900,y:100,owner:'copper',units:20}],
 edges:[{id:'a-b',from:'a',to:'b',ticks:180,window:{period:240,fastDuration:40,fastTicks:60,offset:0}},{id:'b-c',from:'b',to:'c',ticks:100}]};
const options={ai:{teal:false,copper:false},seed:71,maxTicks:1000};
const send=(s)=>submit(s,{type:'transfer',owner:'teal',source:'a',target:'b',pct:100});
test('precise schedule phase preview, strict malformed definition and stale quote, no impact on supply link',()=>{
 const s=init(map,options);assert.deepEqual(edgePreview(s,'a','b'),{edgeId:'a-b',eta:60,window:{fast:true,ticks:60,nextChange:40,cycle:240},nextEta:180});assert.equal(edgePreview(s,'a','c'),null);
 step(s,39);const q=quoteTransfer(s,'teal','a','b');assert.equal(q.eta,60);step(s,1);assert.equal(edgePreview(s,'a','b').eta,180);assert.equal(edgePreview(s,'a','b').window.nextChange,240);const snap=serialize(s);assert(!submit(s,{type:'transfer',owner:'teal',source:'a',target:'b',pct:50,expectedStamp:q.stamp}).ok);assert.equal(serialize(s),snap);
 const connected=structuredClone(map);connected.nodes.find(n=>n.id==='b').owner='teal';const c=init(connected,options);step(c,180);assert.equal(view(c).nodes.find(n=>n.id==='b').supply,'connected');
 for(const mod of [{period:0},{fastDuration:240},{fastTicks:180},{offset:240}]){const m=structuredClone(map);Object.assign(m.edges[0].window,mod);assert.throws(()=>init(m,options))}
});
test('transit retains committed ETA across phase changes, including save/restore/replay and Relay rounding',()=>{
 const s=init(map,options);step(s,39);assert(send(s).ok);step(s,1);assert.equal(view(s).packets[0].arrivalTick,99);assert.deepEqual(restore(serialize(s)),s);step(s,59);assert.equal(view(s).nodes.find(n=>n.id==='b').owner,'teal');assert(endReport(s).conserved);assert.equal(serialize(replay(s)),serialize(s));
 const m=structuredClone(map);m.nodes[0].type='relay';const a=init(m,options);assert.equal(edgePreview(a,'a','b').eta,51);step(a,40);assert.equal(edgePreview(a,'a','b').eta,153);
});
test('actual visible waiting decision beats immediate launch and static edge in matched paid objective',()=>{
 const outcomes=[];
 for(const type of ['static','immediate','wait']){
 const m=structuredClone(map);if(type==='static')delete m.edges[0].window;
 const s=init(m,options);step(s,180);const initial=quoteTransfer(s,'teal','a','b',100);let chosen=initial;if(type==='wait'){assert.equal(edgePreview(s,'a','b').window.nextChange,240);step(s,60);chosen=quoteTransfer(s,'teal','a','b',100);}
 assert(send(s).ok);step(s,700);assert(endReport(s).conserved);outcomes.push({type,initial:initial.arrivalTick,chosen:chosen.arrivalTick,result:s.result})
 }
 assert.equal(outcomes[0].result.winner,'copper');assert.equal(outcomes[1].result.winner,'copper');assert.equal(outcomes[2].result.winner,'teal');assert.equal(outcomes[2].chosen,300);console.log('actual waiting outcome',JSON.stringify(outcomes));
});

test('actual timed edge AI commands replay legally with same public quote/submit behavior',()=>{
 const opts={...options,ai:{teal:{policy:'expansion'},copper:{policy:'defensive'}}};const ai=init(map,opts);step(ai,1000);assert(ai.commands.length>0);assert(ai.commands.some(c=>String(c.source).includes('a')&&c.target==='b'||String(c.source).includes('b')&&c.target==='a'));
 const manual=init(map,options);for(const c of ai.commands){step(manual,c.tick-manual.tick);assert(submit(manual,c).ok)}step(manual,ai.tick-manual.tick);assert.deepEqual(view(manual),view(ai));assert.deepEqual(endReport(manual),endReport(ai));assert(endReport(ai).conserved);
});
