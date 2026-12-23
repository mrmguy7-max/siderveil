import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
const repo='mrmguy7-max/siderveil';
const path='.github/workflows/release-checks.yml';
const jobNames=['package-model','native-browser (chromium)','native-browser (webkit)','verify'];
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
  assert.deepEqual(jobs.jobs.map(j=>j.name).sort(),[...jobNames].sort(),'Missing, extra or duplicate required jobs');
  for(const job of jobs.jobs){
    assert.equal(String(job.run_id),input.runId,'Job CI run mismatch');
    assert.equal(job.head_sha,input.expectedSha,'Job head SHA mismatch');
    assert.equal(job.status,'completed',job.name+' incomplete');
    assert.equal(job.conclusion,'success',job.name+' not successful');
  }
  return {sha:input.expectedSha,runId:input.runId,verifiedJobs:jobNames};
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
