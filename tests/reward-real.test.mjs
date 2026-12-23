import test from 'node:test';import assert from 'node:assert/strict';
import {authoredMaps} from '../src/progression.mjs';
import {init,step,quoteTransfer,submit,neighbors,nodeStats,supplyStatus,serialize,restore} from '../src/core.mjs';
import {chooseAI} from '../src/ai.mjs';
import {makeRewardTrace,observeRewardTick,dispatchEvidence,observeRewardDispatch,rebuildRewardTrace,rewardFacts} from '../src/reward-trace.mjs';
import {evaluateCampaignStars} from '../src/reward-spec.mjs';
import {recordVictory} from '../src/storage.mjs';
const policies=['expansion','cut','defensive'];
function paidTrial(seed,seat,policy){
 const map={...authoredMaps['twin-halos'],player:seat};
 const ai=Object.fromEntries(map.factions.map(o=>[o,o===seat?false:{difficulty:'learning',policy:policies[(seed+map.factions.indexOf(o))%3]}]));
 const s=init(map,{difficulty:'learning',seed,ai,maxTicks:7200}), trace=makeRewardTrace(s);let rng=seed*179+71,next=0,paid=0;
 const get=(s,id)=>s.nodes.find(n=>n.id===id);
 while(!s.result){
  if(s.tick>=next){
   const choice=chooseAI(s,seat,{difficulty:'expert',policy},rng,{quoteTransfer,neighbors,node:get,stats:nodeStats,growthPercent:(s,n)=>supplyStatus(s,n)==='isolated'?s.config.supplyPercent:100});
   rng=choice.rng;next=s.tick+Math.max(20,choice.interval);
   if(choice.command){const c=choice.command,q=quoteTransfer(s,seat,c.source,c.target,c.pct),e=dispatchEvidence(s,q);if(q.ok){const r=submit(s,{...c,expectedStamp:q.stamp});assert(r.ok);assert(observeRewardDispatch(trace,e,r,s));paid++;}}
  }
  step(s,1);observeRewardTick(trace,s);
 }
 assert(paid>0&&s.result.winner===seat,'Real paid win required');
 const saved=restore(serialize(s));assert(saved);const rebuilt=rebuildRewardTrace(saved);assert.deepEqual(rebuilt,trace);
 const facts=rewardFacts(saved,rebuilt),award=evaluateCampaignStars(map.id,facts);return {s,award,facts,paid};
}
test('real legal paid Twin Halos victories earn distinct 1/2/3 with exact trace replay',()=>{
 const fixtures=[[24,'teal','expansion',1],[11,'teal','cut',2],[11,'copper','expansion',3]];
 let record={version:1,kind:'ranked',stars:{},active:null};
 for(const [seed,seat,policy,expected] of fixtures){const x=paidTrial(seed,seat,policy);assert.equal(x.award.stars,expected);record=recordVictory(record,'twin-halos','learning',x.award.stars,{ticks:x.s.tick});}
 assert.equal(record.stars['twin-halos'].learning,3);assert.equal(record.records['twin-halos'].learning.wins,3);assert.equal(record.stars['twin-halos'].expert,undefined);
});
