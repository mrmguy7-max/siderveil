import test from 'node:test';import assert from 'node:assert/strict';import * as base from '../src/expedition-battle.mjs';import * as dual from '../src/expedition-dual-battle.mjs';import * as pilot from '../src/expedition.mjs';import * as catalog from '../src/expedition-catalog.mjs';import {createExpeditionSeries} from '../src/expedition-series.mjs';
const n=(id,type,x,y,owner,units)=>({id,type,x,y,owner,units});
const e=(from,to,ticks)=>({id:from+'-'+to,from,to,ticks});
const fixture=(kind='circuit')=>({id:kind==='commit'?'surrender-quota':'surrender-circuit',title:'Public surrender fixture',player:'teal',factions:['teal','copper','violet'],nodes:[n('a','core',0,500,'teal',20),n('b',kind==='commit'?'vault':'relay',300,0,null,1),n('c','core',400,500,'copper',100),n('d','core',1000,500,'violet',30),n('e',kind==='commit'?'vault':'relay',700,0,null,1)],edges:[e('a','b',100),e('a','c',2),e('c','d',80),e('b','e',100),e('e','d',80)],objective:kind==='commit'?{kind,sites:['b','e'],scoreGoal:10,minGarrison:1,siteGoals:{b:4,e:6}}:{kind,nodes:['b','e'],scoreGoal:100,periodTicks:20}});
const opts={ai:{teal:false,copper:false,violet:false},allowEliminatedSurrender:true,maxTicks:500};
const attack={type:'transfer',owner:'copper',source:'c',target:'a',pct:100};
for(const [name,engine,m] of [['base',base,fixture()],['dual',dual,fixture('commit')]]){
 test(name+' real zero force player watches and explicit surrender replay/restore',()=>{
  const s=engine.init(m,opts);assert(engine.submit(s,attack).ok);engine.step(s,2);assert(!engine.hasForces(s,'teal'));assert.equal(s.result,null);
  engine.step(s,20);assert.equal(s.result,null);assert(engine.hasForces(s,'copper')&&engine.hasForces(s,'violet'));
  assert(engine.submit(s,{type:'surrender',owner:'teal'}).ok);assert.deepEqual(s.result,{winner:null,reason:'eliminated',tick:22});assert.equal(s.commands.at(-1).type,'surrender');assert(engine.endReport(s).conserved);assert.deepEqual(engine.replay(s),s);assert.deepEqual(engine.restore(engine.serialize(s)),s);
 });
 test(name+' live fleet remains actionable, surrendered command rejected, recapture restores control',()=>{
  const s=engine.init(m,opts);assert(engine.submit(s,{type:'transfer',owner:'teal',source:'a',target:'b',pct:100}).ok);assert(engine.submit(s,attack).ok);engine.step(s,2);
  assert(!s.nodes.some(n=>n.owner==='teal'));assert(s.packets.some(p=>p.owner==='teal'));assert(engine.hasForces(s,'teal'));const before=engine.serialize(s);assert(!engine.submit(s,{type:'surrender',owner:'teal'}).ok);assert.equal(engine.serialize(s),before);
  engine.step(s,98);assert.equal(s.nodes.find(n=>n.id==='b').owner,'teal');assert.equal(s.result,null);assert.deepEqual(engine.restore(engine.serialize(s)),s);
 });
 test(name+' surrogate flag disabled and natural resolution still valid',()=>{
  const two=fixture(name==='dual'?'commit':'circuit');two.factions=['teal','copper'];two.nodes.find(n=>n.id==='d').owner=null;
  const s=engine.init(two,{...opts,ai:{teal:false,copper:false}});assert(engine.submit(s,attack).ok);engine.step(s,2);assert.deepEqual(s.result,{winner:'copper',reason:'conquest',tick:2});assert.deepEqual(engine.restore(engine.serialize(s)),s);
  assert.throws(()=>engine.init(m,{...opts,ai:{teal:{policy:'expansion'},copper:false,violet:false}}));
 });
}
test('actual wrappers human opt-in, surrogate unchanged, prior private revision refuses',()=>{
 for(const [api,id,rev] of [[pilot,'astral-foundry-proto',4],[catalog,'null-meridian-proto',3]]){
  const s=api.initOperation(id);assert.equal(s.revision,rev);assert.equal(s.front.config.allowEliminatedSurrender,true);assert.deepEqual(api.restoreOperation(api.serializeOperation(s)),s);
  const bot=api.initOperation(id,{playerPolicy:'expansion'});assert.equal(bot.front.config.allowEliminatedSurrender,false);
  const prior=structuredClone(s);prior.revision--;prior.front.config.allowEliminatedSurrender=false;assert.equal(api.restoreOperation(api.serializeOperation(prior)),null);
 }
});
test('real prior operation victory retained after optional surrender on next dual front',()=>{
 const first=fixture();first.id='surrender-first';first.nodes.find(n=>n.id==='b').owner='teal';first.objective={kind:'circuit',nodes:['b'],scoreGoal:1,periodTicks:20};
 const second=fixture('commit'),series=createExpeditionSeries({maps:[first,second],operations:[{id:'surrender-operation',revision:1,title:'Surrender operation',fronts:[first.id,second.id],rivals:[{copper:{doctrine:'basic',policy:'cut'},violet:{doctrine:'basic',policy:'defensive'}},{copper:{doctrine:'basic',policy:'cut'},violet:{doctrine:'basic',policy:'defensive'}}]}]});
 const s=series.initOperation('surrender-operation',{tier:'learning'});series.step(s,20);assert.equal(s.phase,'between');assert.equal(s.receipts.length,1);const firstReceipt=structuredClone(s.receipts[0]);assert(series.advanceFront(s).ok);assert.equal(s.front.rules,dual.RULES);assert.equal(s.front.config.allowEliminatedSurrender,true);
 assert(!series.submit(s,attack).ok);for(let i=0;i<5000&&s.phase==='battle'&&dual.hasForces(s.front,'teal');i++)series.step(s,1);assert(s.front.commands.some(c=>c.origin==='ai'&&c.owner==='copper'));assert(!dual.hasForces(s.front,'teal'));assert.equal(s.phase,'battle');assert.equal(s.front.result,null);
 assert(series.submit(s,{type:'surrender',owner:'teal'}).ok);assert.equal(s.phase,'defeated');assert.equal(s.receipts.length,1);assert.deepEqual(s.receipts[0],firstReceipt);assert.equal(s.result,null);assert.equal(s.attempts.length,1);assert.equal(s.attempts[0].result.reason,'eliminated');assert(s.attempts[0].report.conserved);assert.deepEqual(series.restoreOperation(series.serializeOperation(s)),s);
 assert(series.retryFront(s).ok);assert.equal(s.receipts.length,1);assert.deepEqual(s.receipts[0],firstReceipt);assert.equal(s.front.tick,0);assert.equal(s.phase,'battle');
});

