import test from 'node:test';import assert from 'node:assert/strict';import {createConclaveSeries} from '../src/conclave-series.mjs';import {RULES} from '../src/expedition-battle.mjs';import * as actual from '../src/conclave-catalog.mjs';
const map=(id,objective)=>({id,title:id,player:'teal',factions:['teal','copper'],objective,nodes:[{id:'home',type:'core',owner:'teal',units:100,x:100,y:100},{id:'relay',type:'relay',owner:'teal',units:1,x:150,y:150},{id:'rival',type:'core',owner:'copper',units:1,x:200,y:100}],edges:[{id:'home-relay',from:'home',to:'relay',ticks:1},{id:'home-rival',from:'home',to:'rival',ticks:1}]});
const routes=['signal','supply'],maps=routes.flatMap(id=>['opening','follow','signature','fallback'].map((k,i)=>map(id+'-'+k,i===0?{kind:'circuit',nodes:['relay'],scoreGoal:1,periodTicks:20}:{kind:'conquest'})));
const f=id=>({mapId:id,rules:RULES,rivals:{copper:{doctrine:'basic',policy:'expansion'}}});
const operations=[{id:'test-conclave',title:'Test',revision:1,rankedSeed:2,routes:routes.map(id=>({id,title:id,disclosedConsequence:'Visible branch consequence',opening:f(id+'-opening'),follow:f(id+'-follow'),capstones:{signature:f(id+'-signature'),fallback:f(id+'-fallback')},signatureReason:'circuit'}))}];
const c=createConclaveSeries({operations,maps});
const win=(s,api=c)=>{assert(api.submit(s,{type:'transfer',owner:'teal',source:'home',target:'rival',pct:100}).ok);api.step(s,1)};
for(const variant of ['signature','fallback'])test('real opening chooses '+variant+', then exact route receipts, mode and custody',()=>{
 const s=c.initOperation('test-conclave',{routeId:'signal'});assert.equal(s.capstoneVariant,null);assert.equal(c.operationView(s).route.id,'signal');
 const before=c.serializeOperation(s);assert(!c.submit(s,{type:'transfer',owner:'copper',source:'rival',target:'home',pct:100}).ok);assert.equal(c.serializeOperation(s),before);assert(!c.advanceFront(s).ok);
 if(variant==='signature')c.step(s,20);else win(s);assert.equal(s.capstoneVariant,variant);assert.equal(s.phase,'between');assert.equal(s.receipts[0].result.reason,variant==='signature'?'circuit':'conquest');assert.equal(c.serializeOperation(c.restoreOperation(c.serializeOperation(s))),c.serializeOperation(s));
 assert(c.advanceFront(s).ok);win(s);assert(c.advanceFront(s).ok);assert.equal(s.front.map.id,'signal-'+variant);win(s);assert.equal(s.phase,'complete');assert.equal(s.result.signatureEarned,variant==='signature');assert(s.result.rankedEligible);assert.equal(c.serializeOperation(c.restoreOperation(c.serializeOperation(s))),c.serializeOperation(s));
 for(const mutate of [x=>x.routeId='supply',x=>x.capstoneVariant=variant==='signature'?'fallback':'signature',x=>x.receipts[0].result.reason='circuit-x',x=>x.mode='practice',x=>x.frontPin.id='wrong']){const x=structuredClone(s);mutate(x);assert.equal(c.restoreOperation(x),null)}
});
test('actual authored branch mode/role and idle defeated retry keep one run identity',()=>{
 const id='conclave-war-pilot',s=actual.initOperation(id,{routeId:'supply',tier:'learning'}),initial=JSON.stringify(s.front);
 assert.throws(()=>actual.initOperation(id,{routeId:'supply',seed:1}));assert.throws(()=>actual.initOperation(id,{routeId:'none'}));
 const practice=actual.initOperation(id,{routeId:'supply',mode:'practice',seed:2});const forged=structuredClone(practice);forged.mode='ranked';assert.equal(actual.restoreOperation(forged),null);
 assert.equal(actual.operationView(practice).mode,'practice');assert.equal(actual.CONCLAVES[0].routes.length,2);assert(actual.availableRouteDoctrines(id,'supply').find(d=>d.id==='basic').available);
 actual.step(s,18000);assert.equal(s.phase,'defeated');assert.equal(s.receipts.length,0);assert.equal(s.attempts.length,1);assert.equal(s.capstoneVariant,null);assert.equal(actual.serializeOperation(actual.restoreOperation(actual.serializeOperation(s))),actual.serializeOperation(s));assert(actual.retryFront(s).ok);assert.equal(JSON.stringify(s.front),initial);assert.equal(s.attempts.length,0);assert.equal(s.archivedAttemptCount,1);assert.equal(s.routeId,'supply');
});
