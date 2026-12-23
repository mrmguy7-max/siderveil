import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {verifyReleaseGate} from '../tools/pages-release-guard.mjs';
const sha='a'.repeat(40), repository='mrmguy7-max/siderveil',path='.github/workflows/release-checks.yml',name='SIDERVEIL release gates';
const input={expectedSha:sha,runId:'123',repository,ref:'refs/heads/main',event:'workflow_dispatch',sha,checkout:sha};
const data={main:{ref:input.ref,object:{sha}},workflow:{path,name,id:1},run:{id:123,workflow_id:1,name,path:path+'@main',repository:{full_name:repository},head_repository:{full_name:repository},head_sha:sha,head_branch:'main',event:'push',status:'completed',conclusion:'success'},jobs:{total_count:4,jobs:['package-model','native-browser (chromium)','native-browser (webkit)','verify'].map(name=>({name,run_id:123,head_sha:sha,status:'completed',conclusion:'success'}))}};
test('exact official main release gate is accepted',()=>assert.equal(verifyReleaseGate(input,data).verifiedJobs.length,4));
for(const [label,mutate] of [
  ['short SHA',(i)=>i.expectedSha='a'],['bad run ID',(i)=>i.runId='123; echo'],
  ['branch',(i)=>i.ref='refs/heads/develop'],['dispatch SHA',(i)=>i.sha='b'.repeat(40)],
  ['checkout SHA',(i)=>i.checkout='b'.repeat(40)],['main advanced',(i,d)=>d.main.object.sha='b'.repeat(40)],
  ['wrong workflow',(i,d)=>d.run.workflow_id=2],['missing workflow IDs',(i,d)=>{delete d.workflow.id;delete d.run.workflow_id;}],['null workflow IDs',(i,d)=>{d.workflow.id=null;d.run.workflow_id=null;}],['zero workflow IDs',(i,d)=>{d.workflow.id=0;d.run.workflow_id=0;}],['malformed workflow IDs',(i,d)=>{d.workflow.id='1';d.run.workflow_id='1';}],['wrong workflow ref',(i,d)=>d.run.path=path+'@other'],['fork',(i,d)=>d.run.head_repository.full_name='other/siderveil'],
  ['PR run',(i,d)=>d.run.event='pull_request'],['wrong CI SHA',(i,d)=>d.run.head_sha='b'.repeat(40)],
  ['incomplete CI',(i,d)=>d.run.status='in_progress'],['cancelled CI',(i,d)=>d.run.conclusion='cancelled'],
  ['missing job',(i,d)=>{d.jobs.jobs.pop();d.jobs.total_count--}],['pagination',(i,d)=>d.jobs.total_count++],
  ['duplicate job',(i,d)=>d.jobs.jobs[2].name=d.jobs.jobs[1].name],['WebKit skipped',(i,d)=>d.jobs.jobs[2].conclusion='skipped'],
  ['verify failed',(i,d)=>d.jobs.jobs[3].conclusion='failure'],['other job SHA',(i,d)=>d.jobs.jobs[0].head_sha='b'.repeat(40)],
  ['other job run',(i,d)=>d.jobs.jobs[0].run_id=321]
])test('reject '+label,()=>{const i=structuredClone(input),d=structuredClone(data);mutate(i,d);assert.throws(()=>verifyReleaseGate(i,d))});
test('deployment workflow has dispatch-only exact pinned artifact and least permissions',()=>{
  const y=readFileSync(new URL('../.github/workflows/pages.yml',import.meta.url),'utf8');
  assert.match(y,/on:\n  workflow_dispatch:\n/);
  assert.doesNotMatch(y,/^  (?:push|pull_request|workflow_run|schedule):/m);
  assert.match(y,/permissions: \{\}/);
  assert.match(y,/build:\n[\s\S]*?permissions:\n      contents: read\n      actions: read\n      pages: read/);
  assert.match(y,/deploy:\n    needs: build[\s\S]*?permissions:\n      contents: read\n      pages: write\n      id-token: write/);
  assert.match(y,/path: dist\/\n          include-hidden-files: true/);
  assert.match(y,/node tools\/pages-release-guard\.mjs/);
  assert.match(y,/git diff --exit-code -- release-manifest\.json/);
  assert.match(y,/gh api --method GET repos\/mrmguy7-max\/siderveil\/git\/ref\/heads\/main/);
  assert.match(y,/name: github-pages/);
  assert.equal([...y.matchAll(/uses: [^@\n]+@([a-f0-9]{40})(?:\n|$)/g)].length,5);
  assert.doesNotMatch(y,/enablement: true|persist-credentials: true|continue-on-error:/);
});
