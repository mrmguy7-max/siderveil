import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const repo='mrmguy7-max/siderveil';
const path='.github/workflows/release-checks.yml';
export const nativeReleasePlan=Object.freeze([
  {"shard":"c","name":"Actual browser release interaction, offline cache and update","script":"tests/release-browser.mjs"},
  {"shard":"a","name":"Actual PWA failure, MIME, Vary, nested scope and rollback","script":"tests/release-pwa-review.mjs"},
  {"shard":"c","name":"Actual final campaign victory, ranked and Skirmish flow","script":"tests/release-victory.mjs"},
  {"shard":"c","name":"Open every authored map and verify actual practice/ranked isolation","script":"tests/release-progression-browser.mjs"},
  {"shard":"b","name":"Real timed route, Vault and doctrine selection","script":"tests/release-timed-vault-browser.mjs"},
  {"shard":"c","name":"Actual atmospheric motion, reduced motion and fallback","script":"tests/release-atmosphere-browser.mjs"},
  {"shard":"a","name":"Actual narrow layouts","script":"tests/release-residual-layout-browser.mjs"},
  {"shard":"b","name":"Actual paid Veilstorm timed controls","script":"tests/release-residual-timed-browser.mjs"},
  {"shard":"a","name":"Actual paid Tides timed controls","script":"tests/release-residual-tides-browser.mjs"},
  {"shard":"c","name":"Actual late Crown controls","script":"tests/release-residual-crown-browser.mjs"},
  {"shard":"b","name":"Actual captured-source recovery and rival hold timer","script":"tests/release-selection-recovery.mjs"},
  {"shard":"b","name":"Actual live dispatch estimate, drag and click transaction","script":"tests/release-order-transaction-browser.mjs"},
  {"shard":"b","name":"Actual live HUD pause and speed input","script":"tests/release-live-hud-transaction-browser.mjs"},
  {"shard":"a","name":"Actual two-tab persistence, quota and recovery","script":"tests/release-persistence-browser.mjs"},
  {"shard":"a","name":"Actual player elimination in ordinary and Echo play","script":"tests/release-player-elimination-browser.mjs"},
  {"shard":"b","name":"Actual Echo exact-seed and checkpoint retry origins","script":"tests/release-echo-origin-browser.mjs"},
  {"shard":"b","name":"Actual Echo Lab opt-in, fork, compare and persistence isolation","script":"tests/release-echo-browser.mjs"},
  {"shard":"b","name":"Actual Expedition product navigation and offline persistence","script":"tests/release-expedition-browser.mjs"},
  {"shard":"a","name":"Actual opening Trial navigation, geometry and offline custody","script":"tests/release-opening-trial-browser.mjs"},
  {"shard":"b","name":"Actual custom chain builder, role and active save custody","script":"tests/release-custom-chain-browser.mjs"},
  {"shard":"a","name":"Actual Conclave chart, route custody and offline retry","script":"tests/release-conclave-browser.mjs"},
  {"shard":"c","name":"Actual expansion mode explicit offline setup retry","script":"tests/release-expansion-retry-browser.mjs"},
  {"shard":"c","name":"Actual compact expansion menu discovery","script":"tests/release-expansion-menu-browser.mjs"},
  {"shard":"b","name":"Actual selected Expedition and Trial briefing discovery","script":"tests/release-expansion-brief-browser.mjs"},
  {"shard":"c","name":"Actual expansion storage denial, quota and corrupt custody","script":"tests/release-expansion-storage-browser.mjs"},
  {"shard":"c","name":"Actual paused expansion save failure and successful retry","script":"tests/release-expansion-late-storage-browser.mjs"},
  {"shard":"a","name":"Actual terminal Trial save failure and certificate retry","script":"tests/release-terminal-trial-quota-browser.mjs"},
  {"shard":"b","name":"Actual all prestige map layouts and offline custody","script":"tests/release-prestige-browser.mjs"},
  {"shard":"a","name":"Actual prestige natural defeat and exact retry","script":"tests/release-prestige-loss-browser.mjs"},
  {"shard":"c","name":"Actual shared expansion compact selected, paid and paused controls","script":"tests/release-compact-shared-browser.mjs"},
  {"shard":"c","name":"Actual expansion live timing, pause, terminal and retry custody","script":"tests/release-copy-clock-browser.mjs"},
  {"shard":"b","name":"Actual expansion cross-tab custody and stale review rejection","script":"tests/release-expansion-lease-browser.mjs"},
  {"shard":"c","name":"Actual expansion changed active-run replacement review","script":"tests/release-active-review-browser.mjs"},
  {"shard":"b","name":"Actual Trial mode-switch terminal result and durable retry","script":"tests/release-trial-result-mode-browser.mjs"},
  {"shard":"c","name":"Actual Custom stale draft and play confirmation custody","script":"tests/release-custom-stale-review-browser.mjs"},
  {"shard":"a","name":"Actual legacy idle pause and visible save controls","script":"tests/release-legacy-idle-pause-browser.mjs"},
  {"shard":"a","name":"Actual cold legacy large-save terminal quota and advance recovery","script":"tests/release-expansion-large-save-browser.mjs"},
  {"shard":"a","name":"Actual Fracture normal-rate repeat selection clear and custody","script":"tests/release-fracture-selection-browser.mjs"},
  {"shard":"b","name":"Actual shared expansion singular paid transfer and reserve","script":"tests/release-expansion-singular-browser.mjs"},
  {"shard":"b","name":"Actual living Fracture Atlas, planning and paid save","script":"tests/release-fracture-atlas-browser.mjs"},
  {"shard":"a","name":"Actual adaptive Atlas layout fixture geometry","script":"tests/release-fracture-atlas-layout-browser.mjs"},
  {"shard":"c","name":"Actual Fracture ranked defeat and pinned retry","script":"tests/release-fracture-atlas-ranked-browser.mjs"},
  {"shard":"a","name":"Actual Chronicle reward discovery and direct navigation","script":"tests/release-chronicle-browser.mjs"},
  {"shard":"c","name":"Actual Echo archive replacement, quota and replay custody","script":"tests/release-echo-archive-browser.mjs"},
  {"shard":"a","name":"Actual optional Glass adaptive rival, offline and Echo custody","script":"tests/release-glass-adaptive-browser.mjs"},
  {"shard":"c","name":"Actual Fracture Act I maps, branch and earned reward custody","script":"tests/release-fracture-act-browser.mjs"},
  {"shard":"b","name":"Actual Chronicle selected tier and singular capture reports","script":"tests/release-minor-polish-browser.mjs"},
  {"shard":"a","name":"Actual Chronicle offline document navigation and earned custody","script":"tests/release-chronicle-offline-browser.mjs"},
  {"shard":"b","name":"Actual Fracture Practice code first press and singular report","script":"tests/release-fracture-practice-polish-browser.mjs"},
  {"shard":"a","name":"Actual Chronicle all progression tiers and offline navigation","script":"tests/release-chronicle-tier-browser.mjs"},
  {"shard":"c","name":"Actual compact Fracture review alignment and focus custody","script":"tests/release-fracture-review-scroll-browser.mjs"},
  {"shard":"b","name":"Actual Expedition briefing entry and return scroll custody","script":"tests/release-expedition-brief-scroll-browser.mjs"},
  {"shard":"a","name":"Actual First Light Learning reserve and legacy replay custody","script":"tests/release-first-light-learning-browser.mjs"},
  {"shard":"a","name":"Actual standalone installation controls and app identity","script":"tests/release-install-ui-browser.mjs"},
  {"shard":"a","name":"Actual living home artwork, centered fresh and returning controls","script":"tests/release-home-living-browser.mjs"},
  {"shard":"b","name":"Actual first-use campaign quick guide, launch and paid resume","script":"tests/release-first-use-campaign-browser.mjs"},
  {"shard":"c","name":"Actual ordinary browser Back, active custody and Accord home route","script":"tests/release-shell-history-browser.mjs"},
  {"shard":"b","name":"Actual optional interactive tutorial paid capture and reinforcement","script":"tests/release-tutorial-browser.mjs"},
  {"shard":"b","name":"Actual first-frame renderer geometry before art and resize","script":"tests/release-renderer-initial-browser.mjs"},
  {"shard":"c","name":"Actual spatial primary, durable receipt and offline cross-engine gate","script":"tests/release-spatial-durable-browser.mjs"},
  {"shard":"c","name":"Actual Normal campaign progression, paid Continue and first reward","script":"tests/release-spatial-act24-browser.mjs"}
].map(Object.freeze));
export const nativeEngines=Object.freeze(['chromium','webkit']);
export const nativeShards=Object.freeze(['a','b','c']);
export const releaseJobNames=Object.freeze(['package-model',...nativeEngines.flatMap(engine=>nativeShards.map(shard=>`native-browser (${engine}, ${shard})`)),'verify']);
export function verifyInputs({expectedSha,runId,repository,ref,event,sha,checkout}){
  assert.match(expectedSha,/^[a-f0-9]{40}$/,'Expected full SHA-1');
  assert.match(runId,/^[1-9][0-9]{0,19}$/,'Expected numeric CI run ID');
  assert.equal(repository,repo,'Wrong repository');
  assert.equal(ref,'refs/heads/main','Only main may deploy');
  assert.equal(event,'workflow_dispatch','Only manual deployment');
  assert.equal(sha,expectedSha,'Dispatch SHA mismatch');
  if(checkout!==undefined)assert.equal(checkout,expectedSha,'Checkout SHA mismatch');
}
export function verifyReleaseGate(input,{main,workflow,run,jobs}){
  verifyInputs(input);
  assert.equal(main.ref,'refs/heads/main','Main ref mismatch');
  assert.equal(main.object?.sha,input.expectedSha,'Main advanced');
  assert.equal(workflow.path,path,'Wrong CI workflow');
  assert.equal(workflow.name,'SIDERVEIL release gates','Wrong CI workflow name');
  assert.equal(String(run.id),input.runId,'CI run ID mismatch');
  assert(Number.isSafeInteger(workflow.id)&&workflow.id>0&&Number.isSafeInteger(run.workflow_id)&&run.workflow_id>0,'Invalid CI workflow ID');
  assert.equal(run.workflow_id,workflow.id,'Wrong CI workflow ID');
  assert.equal(run.name,workflow.name,'Run workflow name mismatch');
  assert([path,path+'@main',path+'@refs/heads/main'].includes(run.path),'Run workflow path mismatch');
  assert.equal(run.repository?.full_name,repo,'Run repository mismatch');
  assert.equal(run.head_repository?.full_name,repo,'Run head repository mismatch');
  assert.equal(run.head_sha,input.expectedSha,'CI head SHA mismatch');
  assert.equal(run.head_branch,'main','CI head branch mismatch');
  assert(['push','workflow_dispatch'].includes(run.event),'PR or unapproved event');
  assert.equal(run.status,'completed','CI not completed');
  assert.equal(run.conclusion,'success','CI not successful');
  assert.equal(jobs.total_count,jobs.jobs?.length,'Incomplete job listing');
  assert.deepEqual(jobs.jobs.map(j=>j.name).sort(),[...releaseJobNames].sort(),'Missing, extra or duplicate required jobs');
  for(const job of jobs.jobs){
    assert.equal(String(job.run_id),input.runId,'Job CI run mismatch');
    assert.equal(job.head_sha,input.expectedSha,'Job head SHA mismatch');
    assert.equal(job.status,'completed',job.name+' incomplete');
    assert.equal(job.conclusion,'success',job.name+' not successful');
  }
  // Job success alone cannot attest that a conditional shard script actually ran.
  for(const engine of nativeEngines){
    for(const shard of nativeShards){
      const job=jobs.jobs.find(j=>j.name===`native-browser (${engine}, ${shard})`);
      assert(Array.isArray(job.steps),'Missing native step evidence');
      for(const item of nativeReleasePlan){
        const found=job.steps.filter(step=>step.name===item.name);
        if(item.shard===shard){assert.equal(found.length,1,'Missing or duplicate required native step: '+item.name);assert.equal(found[0].status,'completed',item.name+' incomplete');assert.equal(found[0].conclusion,'success',item.name+' not successful');}
        else {assert(found.length<=1,'Duplicate unassigned native step: '+item.name);assert(found.every(step=>step.conclusion==='skipped'),'Native step ran on wrong shard: '+item.name);}
      }
    }
  }
  return {sha:input.expectedSha,runId:input.runId,verifiedJobs:releaseJobNames};
}
function cli(){
  const cmd=(name,args)=>{const result=spawnSync(name,args,{encoding:'utf8',maxBuffer:4*1024*1024});assert.equal(result.status,0,'Required command failed: '+name);return result.stdout.trim()};
  const input={expectedSha:process.env.EXPECTED_SHA,runId:process.env.VERIFIED_RUN_ID,repository:process.env.GITHUB_REPOSITORY,ref:process.env.GITHUB_REF,event:process.env.GITHUB_EVENT_NAME,sha:process.env.GITHUB_SHA,checkout:cmd('git',['rev-parse','HEAD'])};
  verifyInputs(input);
  const api=suffix=>JSON.parse(cmd('gh',['api','--method','GET','repos/'+repo+'/'+suffix]));
  const data={main:api('git/ref/heads/main'),workflow:api('actions/workflows/release-checks.yml'),run:api('actions/runs/'+input.runId),jobs:api('actions/runs/'+input.runId+'/jobs?filter=latest&per_page=100')};
  console.log(JSON.stringify(verifyReleaseGate(input,data)));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)cli();
