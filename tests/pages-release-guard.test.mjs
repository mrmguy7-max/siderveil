import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {verifyReleaseGate,nativeReleasePlan,nativeEngines,nativeShards,releaseJobNames} from '../tools/pages-release-guard.mjs';
const sha='a'.repeat(40), repository='mrmguy7-max/siderveil',path='.github/workflows/release-checks.yml',name='SIDERVEIL release gates';
const input={expectedSha:sha,runId:'123',repository,ref:'refs/heads/main',event:'workflow_dispatch',sha,checkout:sha};
const data={main:{ref:input.ref,object:{sha}},workflow:{path,name,id:1},run:{id:123,workflow_id:1,name,path:path+'@main',repository:{full_name:repository},head_repository:{full_name:repository},head_sha:sha,head_branch:'main',event:'push',status:'completed',conclusion:'success'},jobs:{total_count:8,jobs:releaseJobNames.map(name=>({name,run_id:123,head_sha:sha,status:'completed',conclusion:'success',...(name.startsWith('native-browser (')?{steps:nativeReleasePlan.map(item=>({name:item.name,status:'completed',conclusion:name.endsWith(', '+item.shard+')')?'success':'skipped'}))}:{})}))}};
test('exact official main release gate is accepted',()=>assert.equal(verifyReleaseGate(input,data).verifiedJobs.length,8));
for(const [label,mutate] of [
  ['short SHA',(i)=>i.expectedSha='a'],['bad run ID',(i)=>i.runId='123; echo'],
  ['branch',(i)=>i.ref='refs/heads/develop'],['dispatch SHA',(i)=>i.sha='b'.repeat(40)],
  ['checkout SHA',(i)=>i.checkout='b'.repeat(40)],['main advanced',(i,d)=>d.main.object.sha='b'.repeat(40)],
  ['wrong workflow',(i,d)=>d.run.workflow_id=2],['missing workflow IDs',(i,d)=>{delete d.workflow.id;delete d.run.workflow_id;}],['null workflow IDs',(i,d)=>{d.workflow.id=null;d.run.workflow_id=null;}],['zero workflow IDs',(i,d)=>{d.workflow.id=0;d.run.workflow_id=0;}],['malformed workflow IDs',(i,d)=>{d.workflow.id='1';d.run.workflow_id='1';}],['wrong workflow ref',(i,d)=>d.run.path=path+'@other'],['fork',(i,d)=>d.run.head_repository.full_name='other/siderveil'],
  ['PR run',(i,d)=>d.run.event='pull_request'],['wrong CI SHA',(i,d)=>d.run.head_sha='b'.repeat(40)],
  ['incomplete CI',(i,d)=>d.run.status='in_progress'],['cancelled CI',(i,d)=>d.run.conclusion='cancelled'],
  ['missing job',(i,d)=>{d.jobs.jobs.pop();d.jobs.total_count--}],['pagination',(i,d)=>d.jobs.total_count++],
  ['duplicate job',(i,d)=>d.jobs.jobs[2].name=d.jobs.jobs[1].name],['WebKit shard skipped',(i,d)=>d.jobs.jobs.find(j=>j.name==='native-browser (webkit, b)').conclusion='skipped'],
  ['verify failed',(i,d)=>d.jobs.jobs.find(j=>j.name==='verify').conclusion='failure'],['other job SHA',(i,d)=>d.jobs.jobs[0].head_sha='b'.repeat(40)],
  ['other job run',(i,d)=>d.jobs.jobs[0].run_id=321],
  ['native missing step list',(i,d)=>delete d.jobs.jobs[1].steps],
  ['native required step skipped',(i,d)=>d.jobs.jobs[1].steps.find(x=>x.conclusion==='success').conclusion='skipped'],
  ['native required step absent',(i,d)=>{const j=d.jobs.jobs[1];j.steps.splice(j.steps.findIndex(x=>x.conclusion==='success'),1)}],
  ['native required step duplicate',(i,d)=>{const j=d.jobs.jobs[1];j.steps.push(structuredClone(j.steps.find(x=>x.conclusion==='success')))}],
  ['native wrong shard success',(i,d)=>d.jobs.jobs[1].steps.find(x=>x.conclusion==='skipped').conclusion='success'],
  ['native required step incomplete',(i,d)=>d.jobs.jobs[1].steps.find(x=>x.conclusion==='success').status='in_progress']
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

// Frozen command set from the complete pre-sharding native workflow. Every engine must run all once.
const originalNativeCommands=["release-browser","release-pwa-review","release-victory","release-progression-browser","release-timed-vault-browser","release-atmosphere-browser","release-residual-layout-browser","release-residual-timed-browser","release-residual-tides-browser","release-residual-crown-browser","release-selection-recovery","release-order-transaction-browser","release-live-hud-transaction-browser","release-persistence-browser","release-player-elimination-browser","release-echo-origin-browser","release-echo-browser","release-expedition-browser","release-opening-trial-browser","release-custom-chain-browser","release-conclave-browser","release-expansion-retry-browser","release-expansion-menu-browser","release-expansion-brief-browser","release-expansion-storage-browser","release-expansion-late-storage-browser","release-terminal-trial-quota-browser","release-prestige-browser","release-prestige-loss-browser","release-compact-shared-browser","release-copy-clock-browser","release-expansion-lease-browser","release-active-review-browser","release-trial-result-mode-browser","release-custom-stale-review-browser","release-legacy-idle-pause-browser","release-expansion-large-save-browser"].map(x=>'tests/'+x+'.mjs');
const additionalNativeCommands=["release-fracture-selection-browser", "release-expansion-singular-browser", "release-fracture-atlas-browser", "release-fracture-atlas-layout-browser", "release-fracture-atlas-ranked-browser", "release-chronicle-browser", "release-echo-archive-browser", "release-glass-adaptive-browser", "release-fracture-act-browser", "release-minor-polish-browser", "release-chronicle-offline-browser", "release-fracture-practice-polish-browser", "release-chronicle-tier-browser", "release-fracture-review-scroll-browser", "release-expedition-brief-scroll-browser", "release-first-light-learning-browser", "release-install-ui-browser", "release-home-living-browser", "release-first-use-campaign-browser", "release-shell-history-browser", "release-tutorial-browser", "release-renderer-initial-browser", "release-spatial-durable-browser", "release-spatial-act24-browser"].map(x=>'tests/'+x+'.mjs');
const workflowText=()=>readFileSync(new URL('../.github/workflows/release-checks.yml',import.meta.url),'utf8');
function validateNativeShards(y){
  const native=y.split('  native-browser:\n')[1].split('  verify:\n')[0];
  assert.match(native,/name: native-browser \(\$\{\{ matrix.engine \}\}, \$\{\{ matrix.shard \}\}\)/);
  assert.match(native,/fail-fast: false\n      matrix:\n        engine: \[chromium, webkit\]\n        shard: \[a, b, c\]\n    runs-on: ubuntu-24.04/);
  assert.match(native,/env:\n      SIDERVEIL_REQUIRE_INTEGRITY: '1'/);
  assert.match(native,/id: native_package[\s\S]*?node tools\/build.mjs[\s\S]*?node tools\/release-check.mjs .[\s\S]*?git diff --exit-code -- release-manifest.json/);
  assert.match(native,/name: siderveil-native-\$\{\{ matrix.engine \}\}-\$\{\{ matrix.shard \}\}/);
  assert.doesNotMatch(native,/continue-on-error:|exclude:|include:|max-parallel:/);
  assert.equal(originalNativeCommands.length,37);assert.equal(additionalNativeCommands.length,24);const expected=[...originalNativeCommands,...additionalNativeCommands];assert.equal(expected.length,61);assert.deepEqual(nativeReleasePlan.map(x=>x.script),expected);
  const stepPattern=/      - name: ([^\n]+)\n        if: \$\{\{ !cancelled\(\) && steps.native_package.outcome == 'success' && matrix.shard == '([abc])' \}\}\n((?:        env:\n(?:          [^\n]+\n)+)?)        run: node (tests\/release-[^\s]+\.mjs) \$\{\{ matrix.engine \}\}/g;
  const rows=[...native.matchAll(stepPattern)].map(x=>({name:x[1],shard:x[2],script:x[4],env:x[3]}));
  assert.equal(rows.length,expected.length);assert.deepEqual(rows.map(({env,...row})=>row),nativeReleasePlan);
  const all=[...native.matchAll(/        run: node (tests\/release-[^\s]+\.mjs) \$\{\{ matrix.engine \}\}/g)].map(x=>x[1]);assert.deepEqual(all,expected);
  for(const row of rows){if(row.script==='tests/release-browser.mjs')assert.equal(row.env,"        env:\n          SIDERVEIL_REQUIRE_SCOPE: '1'\n          SIDERVEIL_REQUIRE_INTEGRITY: '1'\n");else if(row.script==='tests/release-glass-adaptive-browser.mjs')assert.equal(row.env,"        env:\n          GLASS_TERMINAL: '1'\n");else assert.equal(row.env,'');}
  for(const engine of nativeEngines){const selected=nativeShards.flatMap(shard=>rows.filter(x=>x.shard===shard).map(x=>x.script));assert.deepEqual([...selected].sort(),[...expected].sort(),engine+' exact native command coverage');assert.equal(new Set(selected).size,expected.length);}
  assert.match(y,/verify:\n    if: \$\{\{ always\(\) \}\}\n    needs: \[package-model, native-browser\]/);assert.match(y,/NATIVE_STATUS: \$\{\{ needs.native-browser.result \}\}\n        run: test "\$PACKAGE_STATUS" = success && test "\$NATIVE_STATUS" = success/);
}
test('native matrix preserves all original 37 and adds exact twenty-four commands per engine across three fatal shards',()=>validateNativeShards(workflowText()));
for(const [name,mutate] of [
  ['missing command',x=>x.replace('node tests/release-browser.mjs','node tests/release-omit.mjs')],
  ['wrong shard',x=>x.replace("matrix.shard == 'a'","matrix.shard == 'b'")],
  ['missing engine',x=>x.replace('engine: [chromium, webkit]','engine: [chromium]')],
  ['missing shard',x=>x.replace('shard: [a, b, c]','shard: [a, b]')],
  ['weakened fatal step',x=>x.replace('        run: node tests/release-browser.mjs','        continue-on-error: true\n        run: node tests/release-browser.mjs')],
  ['skipped aggregate',x=>x.replace('needs: [package-model, native-browser]','needs: [package-model]')],
  ['artifact collision',x=>x.replace('siderveil-native-${{ matrix.engine }}-${{ matrix.shard }}','siderveil-native-${{ matrix.engine }}')],
  ['lost scope check',x=>x.replace("SIDERVEIL_REQUIRE_SCOPE: '1'","SIDERVEIL_REQUIRE_SCOPE: '0'")],
  ['lost adaptive terminal proof',x=>x.replace("GLASS_TERMINAL: '1'","GLASS_TERMINAL: '0'")]
])test('reject sharding mutation '+name,()=>assert.throws(()=>validateNativeShards(mutate(workflowText()))));
