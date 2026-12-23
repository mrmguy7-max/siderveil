import test from 'node:test';
import assert from 'node:assert/strict';
import {MAPS,ROLE_STATS,init,quoteTransfer,submit,legalOrders,neighbors,step,view,serialize,restore,replay,endReport,nodeStats,supplyStatus} from '../src/core.mjs';
const N=(id,type,owner,units,x=100,y=100)=>({id,type,owner,units,x,y});
const E=(from,to,ticks=20)=>({id:from+'-'+to,from,to,ticks});
const O=({factions=['teal','copper'],nodes,edges})=>({id:'fixture',title:'Fixture',factions,player:factions[0],objective:{kind:'conquest'},nodes,edges});
const opt={ai:{teal:false,copper:false,violet:false},seed:42,maxTicks:10000};
const get=(s,id)=>s.nodes.find(n=>n.id===id);
const order=(s,owner,source,target,pct=100)=>submit(s,{type:'transfer',owner,source,target,pct});
const conserved=s=>assert(endReport(s).conserved,JSON.stringify(endReport(s).by));
test('three authored layouts, deterministic initial state, native-independent normalized map and no dangling links',()=>{
 for(const id of Object.keys(MAPS)){
  const s=init(id,opt);assert.equal(s.tick,0);assert.equal(s.map.nodes.length,s.nodes.length);assert.deepEqual(view(s).edges,s.map.edges);
  assert(legalOrders(s,'teal').length>0);conserved(s);assert.equal(serialize(init(id,opt)),serialize(s));assert.deepEqual(restore(serialize(s)),s)
 }
 assert.deepEqual(Object.values(MAPS).map(x=>x.nodes.length),[5,9,13]);
});
test('strict quotes use actual count, minimum one, Relay shorter ETA, stale and impossible submissions no mutation',()=>{
 const s=init('fork',opt),before=serialize(s);assert.equal(quoteTransfer(s,'teal','a','b',25).count,6);
 for(const c of [
 {type:'transfer',owner:'teal',source:'a',target:'h',pct:50},
 {type:'transfer',owner:'copper',source:'a',target:'b',pct:50},
 {type:'transfer',owner:'teal',source:'a',target:'b',pct:10},
 {type:'transfer',owner:'teal',source:['a','a'],target:'b',pct:25},
 {type:'transfer',owner:'teal',source:['a','h'],target:'b',pct:50}
 ]){assert(!submit(s,c).ok);assert.equal(serialize(s),before)}
 const q=quoteTransfer(s,'teal','a','b',50);assert.equal(q.count,13);step(s,1);const stale=serialize(s);
 assert(!submit(s,{...q,type:'transfer',expectedStamp:q.stamp}).ok);assert.equal(serialize(s),stale);
 const mini=init(O({nodes:[N('a','relay','teal',1),N('b','forge',null,1),N('c','core','copper',5)],edges:[E('a','b',7),E('b','c')]}),opt);
 const p=order(mini,'teal','a','b',25);assert.equal(p.count,1);assert.equal(p.eta,6);assert.equal(get(mini,'a').units,0);conserved(mini);
});
test('atomic multi-source order snapshots each paid amount and prevents half-valid command',()=>{
 const s=init(O({nodes:[N('a','core','teal',11),N('b','forge','teal',9),N('d','relay',null,0),N('c','core','copper',10)],edges:[E('a','d',2),E('b','d',4),E('d','c')]}),opt);
 const q=quoteTransfer(s,'teal',['b','a'],'d',50);assert.equal(q.count,9);assert.deepEqual(q.transfers.map(x=>[x.source,x.count,x.arrivalTick]),[['a',5,2],['b',4,4]]);
 const rejected=serialize(s);assert(!order(s,'teal',['a','c'],'d',50).ok);assert.equal(serialize(s),rejected);
 assert(order(s,'teal',['b','a'],'d',50).ok);assert.equal(get(s,'a').units,6);assert.equal(get(s,'b').units,5);
 step(s,4);assert.equal(get(s,'d').owner,'teal');assert.equal(get(s,'d').units,9);conserved(s)
});
test('friendly arrival reinforces before simultaneous hostile, distinct attackers cancel, tie no faction-ID advantage',()=>{
 const map=O({factions:['teal','copper','violet'],nodes:[N('a','core','teal',20),N('b','core','copper',16),N('c','core','violet',6),N('d','bastion','teal',10)],edges:[E('a','d',1),E('b','d',1),E('c','d',1)]});
 const s=init(map,opt);
 order(s,'teal','a','d',50);order(s,'copper','b','d');order(s,'violet','c','d');
 step(s,1);assert.equal(get(s,'d').owner,'teal');assert.equal(get(s,'d').units,14);conserved(s);
 const tie=init(O({factions:['teal','copper','violet'],nodes:[N('a','core','teal',8),N('b','core','copper',4),N('c','core','violet',4),N('d','relay',null,1)],edges:[E('a','d',1),E('b','d',1),E('c','d',1)]}),opt);
 for(const [o,id]of [['teal','a'],['copper','b'],['violet','c']])order(tie,o,id,'d');
 step(tie,1);assert.equal(get(tie,'d').owner,null);assert.equal(get(tie,'d').units,1);conserved(tie)
});
test('neutral exact defense tie remains neutral zero, no mid-edge clashes, opposite packets use authored travel',()=>{
 const s=init(O({nodes:[N('a','core','teal',15),N('b','bastion',null,10),N('c','core','copper',20)],edges:[E('a','b',1),E('b','c')]}),opt);
 order(s,'teal','a','b');step(s,1);assert.equal(get(s,'b').owner,null);assert.equal(get(s,'b').units,0);conserved(s);
 const d=init(O({nodes:[N('a','core','teal',10),N('b','core','copper',10)],edges:[E('a','b',10)]}),opt);
 order(d,'teal','a','b');order(d,'copper','b','a');step(d,5);assert.equal(d.packets.length,2);assert(d.packets.every(p=>p.count===10));
 step(d,5);assert.equal(get(d,'a').owner,'copper');assert.equal(get(d,'b').owner,'teal');assert.equal(d.result,null);conserved(d)
});
test('D=0 exact grace boundary with fixed remainder 99/100/101, 50/70/100 matched policies',()=>{
 const map=O({nodes:[N('a','core','teal',20),N('b','relay',null,0),N('c','forge','teal',0),N('d','core','copper',20)],edges:[E('a','b',100),E('b','c'),E('c','d')]});
 for(const p of [50,70,100]){
  const s=init(map,{...opt,supplyPercent:p});const c=get(s,'c');assert.equal(c.disconnectedSince,0);
  step(s,99);assert.equal(supplyStatus(s,c),'grace');assert.equal(c.units,6);assert.equal(c.remainder,1365000);
  step(s,1);assert.equal(supplyStatus(s,c),'isolated');assert.equal(c.units,6);assert.equal(c.remainder,1500000);
  step(s,1);assert.equal(c.remainder,1500000+1350*p);assert.equal(c.units,6);conserved(s)
 }
 const reconnect=init(map,opt);order(reconnect,'teal','a','b',25);step(reconnect,100);
 assert.equal(get(reconnect,'b').owner,'teal');assert.equal(supplyStatus(reconnect,get(reconnect,'c')),'connected');assert.equal(get(reconnect,'c').disconnectedSince,null);
 step(reconnect,1);assert.equal(get(reconnect,'c').remainder,1635000);conserved(reconnect)
});
test('actual conquest cuts owned network without killing units, alternate supply roots recover, no insta-core loss',()=>{
 const s=init(O({nodes:[N('a','core','teal',5),N('b','relay','teal',1),N('c','forge','teal',12),N('d','core','copper',30)],edges:[E('a','b',1),E('b','c',1),E('d','b',1),E('d','a',1)]}),opt);
 order(s,'copper','d','b',50);step(s,1);
 assert.equal(get(s,'b').owner,'copper');assert.equal(get(s,'c').owner,'teal');assert.equal(get(s,'c').units,12);assert.equal(get(s,'c').disconnectedSince,1);
 assert(s.events.some(e=>e.kind==='cut'&&e.node==='c'));step(s,100);assert.equal(supplyStatus(s,get(s,'c')),'isolated');assert.equal(s.result,null);
 order(s,'copper','d','a',100);step(s,1);assert.equal(get(s,'a').owner,'copper');assert.equal(get(s,'c').owner,'teal');assert.equal(s.result,null);
 assert(order(s,'teal','c','b',50).ok);conserved(s);
 const alt=init(O({nodes:[N('a','core','teal',5),N('b','relay','teal',1),N('c','forge','teal',12),N('d','core','copper',18),N('e','core','teal',1)],edges:[E('a','b',1),E('b','c',1),E('c','e',1),E('d','b',1)]}),opt);
 order(alt,'copper','d','b');step(alt,1);assert.equal(supplyStatus(alt,get(alt,'c')),'connected');conserved(alt)
});
test('soft capacity, over-cap friendly arrivals and neutral no growth; doctrine sidegrades precise',()=>{
 const base=O({nodes:[N('a','core','teal',190),N('b','forge','teal',44),N('c','bastion','teal',3),N('d','core','copper',100)],edges:[E('a','b',1),E('b','c'),E('c','d')]});
 const s=init(base,{...opt,doctrines:{teal:'fortification'}});assert.equal(nodeStats(s,get(s,'c')).defense,1650);assert.equal(nodeStats(s,get(s,'c')).rate,400);
 order(s,'teal','a','b',25);step(s,1);assert.equal(get(s,'b').units,91);step(s,400);assert.equal(get(s,'b').units,91);assert.equal(get(s,'b').remainder,0);
 const l=init(base,{...opt,doctrines:{teal:'logistics'}});assert.equal(nodeStats(l,get(l,'b')).rate,1215);
 const x=init(base,{...opt,doctrines:{teal:'expansion'}});assert.equal(nodeStats(x,get(x,'a')).cap,55);conserved(s)
});
test('save/restore in transit, exact compatibility rejection, replay equality including actual seeded AI',()=>{
 const s=init('fork',{ai:{teal:false,copper:{difficulty:'standard',policy:'cut'}},seed:7,maxTicks:3000});
 order(s,'teal','a','b',75);step(s,25);const a=serialize(s);const clone=restore(a);assert(clone);assert.deepEqual(clone,s);
 step(s,50);step(clone,50);assert.equal(serialize(s),serialize(clone));
 const candidate=legalOrders(s,'teal')[0];if(candidate)submit(s,{...candidate,type:'transfer'});
 step(s,700);assert.equal(serialize(replay(s)),serialize(s));conserved(s);
 for(const mutate of [q=>q.schema=2,q=>q.rules='future',q=>q.nodes[0].units=-2,q=>q.ledger.teal.initial++,q=>q.packets.push({id:0}),q=>q.nodes[0].connected=!q.nodes[0].connected]){
  const x=JSON.parse(a);mutate(x);assert.equal(restore(x),null)
 }
});
test('same stats across AI difficulty, deterministic repeat and partition of fixed ticks',()=>{
 for(const difficulty of ['learning','standard','expert']){
  const s=init('crossroads',{ai:{teal:{difficulty,policy:'cut'},copper:{difficulty,policy:'expansion'},violet:{difficulty,policy:'defensive'}},seed:111,maxTicks:2000}),t=restore(s);
  assert.deepEqual(nodeStats(s,get(s,'a')),ROLE_STATS.core);
  step(s,1000);for(let i=0;i<10;i++)step(t,100);assert.equal(serialize(s),serialize(t));conserved(s)
 }
});

test('authored hold win exactly 400 elapsed ticks, resets on takeover at deadline and works without connected supply',()=>{
 let map=O({nodes:[N('a','core','teal',24),N('b','relay',null,0),N('c','core','copper',80)],edges:[E('a','b',1),E('b','c',1)]});
 map.objective={kind:'hold',nodes:['b'],ticks:400};
 const s=init(map,opt);
 order(s,'teal','a','b',50);step(s,1);assert.equal(get(s,'b').owner,'teal');assert.equal(view(s).objective.heldTicks.teal,0);
 step(s,399);assert.equal(view(s).objective.heldTicks.teal,399);assert.equal(s.result,null);
 order(s,'copper','c','b');step(s,1);assert.equal(get(s,'b').owner,'copper');assert.equal(view(s).objective.heldTicks.teal,0);assert.equal(view(s).objective.heldTicks.copper,0);assert.equal(s.result,null);
 step(s,399);assert.equal(s.result,null);step(s,1);assert.deepEqual(s.result,{winner:'copper',reason:'hold',tick:801});assert.equal(serialize(replay(s)),serialize(s));assert(restore(s));conserved(s);
 map=O({nodes:[N('a','core','teal',5),N('b','relay',null,5),N('c','forge','teal',0),N('d','core','copper',20)],edges:[E('a','b'),E('b','c'),E('c','d')]});
 map.objective={kind:'hold',nodes:['c'],ticks:400};
 const isolated=init(map,opt);step(isolated,399);assert.equal(supplyStatus(isolated,get(isolated,'c')),'isolated');assert.equal(isolated.result,null);step(isolated,1);assert.equal(isolated.result.winner,'teal');assert.equal(isolated.result.reason,'hold');conserved(isolated)
});
test('authored mirrored fork and three-way rotation preserve local roles, neutral costs and travel times',()=>{
 for(const [id,permutation] of [
  ['fork',{a:'h',h:'a',b:'f',f:'b',c:'g',g:'c',d:'d',e:'e',i:'i'}],
  ['crossroads',{a:'b',b:'c',c:'a',d:'h',h:'g',g:'d',e:'f',f:'m',m:'e',i:'j',j:'k',k:'i',l:'l'}]
 ]){
  const m=MAPS[id];
  for(const n of m.nodes){const q=m.nodes.find(q=>q.id===permutation[n.id]);assert(q,id+n.id);assert.equal(q.type,n.type);assert.equal(q.units,n.units)}
  for(const e of m.edges){const q=m.edges.find(q=>q.from===permutation[e.from]&&q.to===permutation[e.to]||q.to===permutation[e.from]&&q.from===permutation[e.to]);assert(q,id+e.id);assert.equal(q.ticks,e.ticks)}
 }
});

test('actual AI commands replay legally through public submit with AI disabled, including coordinated multi-source and conquest finish',()=>{
 let group=0,wins=0;
 for(const seed of [1204,1321,9240]){
  const opts={seed,maxTicks:7200,ai:{teal:{difficulty:'standard',policy:'expansion'},copper:{difficulty:'standard',policy:'defensive'},violet:{difficulty:'standard',policy:'cut'}}};
  const s=init('crossroads',opts);step(s,7200);assert(s.result);if(s.result.winner)wins++;
  const t=init('crossroads',{...opts,ai:{teal:false,copper:false,violet:false}});
  for(const c of s.commands){assert.equal(c.origin,'ai');step(t,c.tick-t.tick);assert(submit(t,c).ok,'AI actual order publicly legal');if(Array.isArray(c.source)&&c.source.length>1)group++}
  step(t,s.tick-t.tick);assert.deepEqual(view(t),view(s));assert.deepEqual(endReport(t),endReport(s));assert.equal(serialize(replay(s)),serialize(s));conserved(t);
 }
 assert(group>0,'actual coordinated attack observed');assert(wins>0,'real 3-way conquest can finish');
});
test('equal starting mirrored fork uses real staging and can break a contested front without hidden force',()=>{
 let capture=0,finished=0,groups=0;
 for(const seed of [1204,1321,9240]){
  const s=init('fork',{seed,maxTicks:7200,ai:{teal:{policy:'expansion'},copper:{policy:'defensive'}}});
  while(!s.result)step(s,20);
  capture+=s.events.filter(e=>e.kind==='capture'&&e.from!==null).length;
  groups+=s.commands.filter(c=>Array.isArray(c.source)&&c.source.length>1).length;
  finished+=Number(!!s.result.winner);conserved(s)
 }
 assert(capture>0&&groups>0&&finished>0,'actual paid/legal transfers are able to break mirror contest')
});
