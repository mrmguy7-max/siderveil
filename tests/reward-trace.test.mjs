import test from 'node:test';import assert from 'node:assert/strict';
import {init,step,quoteTransfer,submit,serialize,restore} from '../src/core.mjs';
import {makeRewardTrace,observeRewardTick,dispatchEvidence,observeRewardDispatch,rebuildRewardTrace,rewardFacts} from '../src/reward-trace.mjs';
test('accepted real reinforcement records trace, invalid command does not; restored replay reproduces exact trace',()=>{
 const s=init('tutorial',{seed:3405895217,difficulty:'learning'}),t=makeRewardTrace(s);
 const dispatch=(a,b,p)=>{const q=quoteTransfer(s,s.map.player,a,b,p),ev=dispatchEvidence(s,q),r=submit(s,{type:'transfer',owner:s.map.player,source:a,target:b,pct:p,expectedStamp:q.stamp});observeRewardDispatch(t,ev,r,s);return r;};
 const tick=n=>{for(let i=0;i<n;i++){step(s);observeRewardTick(t,s);}};
 assert(!dispatch('a','e',100).ok);assert.equal(t.commands,0);
 assert(dispatch('a','b',100).ok);tick(56);assert.equal(s.nodes.find(x=>x.id==='b').owner,'teal');
 assert(dispatch('b','c',100).ok);tick(32);assert(dispatch('a','b',100).ok);
 tick(14);const restored=restore(serialize(s));assert.deepEqual(rebuildRewardTrace(restored),t);assert.equal(rewardFacts(restored,t).reinforcedCount,1);
});
