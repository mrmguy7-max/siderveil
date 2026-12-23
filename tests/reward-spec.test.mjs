import test from 'node:test';import assert from 'node:assert/strict';
import {REWARD_SPECS,evaluateCampaignStars} from '../src/reward-spec.mjs';
import {MAP_IDS} from '../src/progression.mjs';
test('actual paid Twin Halos Learning win receipts demonstrate one, two, three stars',()=>{
 // Compact real model receipts from independent reward-rich 864 trial corpus; not synthetic awards.
 const rows=[
  {seed:24,seat:'teal',won:true,reason:'conquest',initialForce:28,generatedForce:302,remainingForce:82,cuts:0},
  {seed:11,seat:'teal',won:true,reason:'conquest',initialForce:28,generatedForce:348,remainingForce:82,cuts:1},
  {seed:11,seat:'copper',won:true,reason:'conquest',initialForce:28,generatedForce:290,remainingForce:114,cuts:1}
 ];
 assert.deepEqual(rows.map(r=>evaluateCampaignStars('twin-halos',r)),[
  {stars:1,reserve:false,tactical:false},{stars:2,reserve:false,tactical:true},{stars:3,reserve:true,tactical:true}
 ]);
});
test('same victory can earn either independent bonus; ties/draw/loss never earn stars',()=>{
 const base={won:true,reason:'hold',initialForce:24,generatedForce:76,remainingForce:35,goalsReinforced:0};
 assert.deepEqual(evaluateCampaignStars('tutorial',base),{stars:2,reserve:true,tactical:false});
 assert.deepEqual(evaluateCampaignStars('tutorial',{...base,remainingForce:34,goalsReinforced:1}),{stars:2,reserve:false,tactical:true});
 for(const reason of ['draw-empty','time-limit'])assert.equal(evaluateCampaignStars('tutorial',{...base,reason,goalsReinforced:5}).stars,0);
 assert.equal(evaluateCampaignStars('tutorial',{...base,won:false,goalsReinforced:5}).stars,0);
 assert.equal(evaluateCampaignStars('tutorial',{...base,remainingForce:34.9}).reserve,false);
});
test('every authored map has its own exact calibrated criteria; Lonely initial isolation only',()=>{
 assert.deepEqual([...Object.keys(REWARD_SPECS)].sort(),[...MAP_IDS].sort());const base={won:true,reason:'hold',initialForce:10,generatedForce:90,remainingForce:60,restoredStart:true,initialIsolatedEvents:0,isolated:4};
 assert.equal(evaluateCampaignStars('lonely-star',base).stars,3);assert.equal(evaluateCampaignStars('lonely-star',{...base,initialIsolatedEvents:1}).stars,2);
});
