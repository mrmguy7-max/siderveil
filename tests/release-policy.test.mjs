import test from 'node:test';import assert from 'node:assert/strict';
import {compareAscii,inspectPublicText,isPublicSourcePath} from '../tools/public-text-policy.mjs';
const dummy=['client','_secret',' = ','"','fixture'.repeat(4),'"'].join('');
for(const name of ['tests/fixture.test.mjs','.github/workflows/fixture.yml','tools/build.mjs','src/app.mjs'])test('all public text uses credential policy: '+name,()=>assert.throws(()=>inspectPublicText(name,dummy),e=>e.message==='Potential credential in '+name&&!e.message.includes(dummy)));
test('CSS external resources and protocol-relative imports rejected without network',()=>{
 for(const s of ['.a{background:url(https://example.invalid/fixture.png)}','@import "//example.invalid/a.css";','.a{background:url(\'file:///x\')}'])assert.throws(()=>inspectPublicText('src/ui.css',s),/External CSS resource/);
 inspectPublicText('src/ui.css','.a{background:url(./assets/a.png)}');
 assert.throws(()=>inspectPublicText('index.html','<style>.a{background:url(https://example.invalid/a.png)}</style>'),/External CSS resource/);
});
test('runtime resource URLs rejected, documented action/license links not treated as network requests',()=>{
 assert.throws(()=>inspectPublicText('src/app.mjs','fetch("https://example.invalid/x")'),/Remote runtime resource/);
 inspectPublicText('vendor/EVENTEMITTER3-LICENSE.md','License: https://opensource.org/licenses/MIT');
 inspectPublicText('.github/workflows/release-checks.yml','name: Gate\n# https://docs.github.com/actions');
});
test('exact source allowlist across gates',()=>{
 for(const n of ['tools/public-text-policy.mjs','tests/release-browser.mjs','tests/scaffold.test.mjs','vendor/EVENTEMITTER3-LICENSE.md','.github/workflows/pages.yml'])assert(isPublicSourcePath(n),n);
 for(const n of ['tools/unreviewed.mjs','tests/browser.mjs','src/subfolder/x.mjs','assets/extras.txt','vendor/unreviewed.js','WORK-'+'JOURNAL.md'])assert(!isPublicSourcePath(n),n);
});
test('ASCII order is locale-independent for manifest path alphabet',()=>{
 const paths=['vendor/phaser.min.js','src/z.mjs','src/a_b.mjs','src/ab.mjs','src/a-b.mjs','assets/A.svg','assets/a.svg'];
 assert.deepEqual(paths.slice().sort(compareAscii),['assets/A.svg','assets/a.svg','src/a-b.mjs','src/a_b.mjs','src/ab.mjs','src/z.mjs','vendor/phaser.min.js']);
 const prior=String.prototype.localeCompare;try{String.prototype.localeCompare=()=>{throw Error('Locale comparator not permitted')};assert.deepEqual(paths.slice().sort(compareAscii),paths.slice().sort())}finally{String.prototype.localeCompare=prior}
});
test('actual source hygiene and immutable export reject same synthetic controls',async()=>{
 const {mkdtemp,copyFile,mkdir,writeFile,rm}=await import('node:fs/promises'),{tmpdir}=await import('node:os'),{join,resolve}=await import('node:path'),{spawnSync}=await import('node:child_process');
 const d=await mkdtemp(join(tmpdir(),'sv-public-policy-'));const run=(cmd,args)=>spawnSync(cmd,args,{cwd:d,encoding:'utf8'});
 try{
  assert.equal(run('git',['init','-q']).status,0);
  await mkdir(join(d,'src'));await mkdir(join(d,'tests'));
  await writeFile(join(d,'tests','fixture.test.mjs'),dummy);
  await writeFile(join(d,'src','sample.css'),'.a{background:url(https://example.invalid/a.png)}');
  assert.equal(run('git',['add','.']).status,0);
  assert.equal(run('git',['-c','user.name=Fixture','-c','user.email=fixture@example.invalid','commit','-qm','Synthetic controls']).status,0);
  const commit=run('git',['rev-parse','HEAD']).stdout.trim(),h=run(process.execPath,[resolve('tools/source-hygiene.mjs'),d]);
  assert.equal(h.status,1);const findings=JSON.parse(h.stdout).findings;assert.equal(findings.length,2);assert(!h.stdout.includes(dummy));
  const result=run(process.execPath,[resolve('tools/public-export.mjs'),'plan',d,commit,join(d,'plan.json')]);assert.equal(result.status,1);const blocked=JSON.parse(result.stdout).blocked;assert.equal(blocked.length,2);assert(!result.stdout.includes(dummy));
 }finally{await rm(d,{recursive:true,force:true})}
});
test('only enumerated archived Trial runtime module paths are allowed',()=>{assert(isPublicSourcePath('src/trials/opening-trial-api-surrender-r2.mjs'));assert(isPublicSourcePath('src/trials/src/expedition-series-trial-surrender.mjs'));assert(!isPublicSourcePath('src/trials/unreviewed.mjs'));assert(!isPublicSourcePath('src/trials/src/unreviewed.mjs'));});

test('runtime UTF-8 text integrity rejects Windows code-page corruption without rejecting real glyphs',()=>{for(const v of ['\u00E2\u20AC\u201D','\u00E2\u02DC\u2026','\u00C2\u00B7','\u00C3\u2014','\uFFFD'])assert.throws(()=>inspectPublicText('src/shell.mjs',v),/Mojibake/);inspectPublicText('src/shell.mjs','\u2014 \u2605 \u00B7 \u00D7');});
