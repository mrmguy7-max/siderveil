/** Propose and export an exact reviewed public source tree, without private Git
 * history, development journals, evidence or private independent oracles. No
 * remote action. Confirm approval of the complete plan before export. */
import {spawnSync} from 'node:child_process';import {readFile,writeFile,mkdir,readdir,lstat} from 'node:fs/promises';import {dirname,join,resolve,relative,isAbsolute} from 'node:path';import {createHash} from 'node:crypto';import assert from 'node:assert/strict';
const [mode,repoArg,commit,planArg,outArg]=process.argv.slice(2),repo=resolve(repoArg||'.'),planPath=resolve(planArg||'');
assert(['plan','export'].includes(mode)&&/^[a-f0-9]{40}$/i.test(commit)&&planArg,'Usage: plan|export repo FULL_COMMIT plan.json [empty output]');
const git=(...args)=>{const x=spawnSync('git',args,{cwd:repo,maxBuffer:64*1024*1024});if(x.status!==0)throw Error('Git object operation failed: '+args[0]);return x.stdout};
assert.equal(git('rev-parse',commit+'^{commit}').toString().trim(),commit);
const sha=b=>createHash('sha256').update(b).digest('hex');
import {inspectPublicText,isPublicSourcePath} from './public-text-policy.mjs';
const entries=git('ls-tree','-rz',commit).toString().split('\0').filter(Boolean).map(x=>{const i=x.indexOf('\t'),[mode,type,object]=x.slice(0,i).split(' ');return {mode,type,object,name:x.slice(i+1)}});
const byName=new Map(entries.map(x=>[x.name,x]));
function bytes(row){assert(row&&row.type==='blob'&&['100644','100755'].includes(row.mode)&&isPublicSourcePath(row.name)&&!row.name.split('/').includes('..'),'Disallowed public tree entry '+row?.name);const data=git('cat-file','blob',row.object);inspectPublicText(row.name,data);return data}
if(mode==='plan'){
 const included=[],excluded=[],blocked=[];
 for(const row of entries){if(!isPublicSourcePath(row.name)){excluded.push(row.name);continue}try{const data=bytes(row);included.push({name:row.name,gitBlob:row.object,sha256:sha(data),size:data.length})}catch(e){blocked.push({name:row.name,reason:e.message})}}
 const plan={sourceCommit:commit,files:included,excluded,blocked,treeDigest:sha(JSON.stringify(included))};await writeFile(planPath,JSON.stringify(plan,null,2)+'\n');console.log(JSON.stringify({sourceCommit:commit,files:included.length,excluded:excluded.length,blocked,treeDigest:plan.treeDigest},null,2));if(blocked.length)process.exitCode=1
}else{
 assert(outArg,'Empty export directory required');const out=resolve(outArg);const rel=relative(repo,out);assert(rel&&isAbsolute(out)&&rel.startsWith('..'),'Export must be outside private source repository');
 const plan=JSON.parse(await readFile(planPath,'utf8'));assert.equal(plan.sourceCommit,commit);assert.deepEqual(plan.blocked,[],'Resolve blocked paths before public export');assert.equal(sha(JSON.stringify(plan.files)),plan.treeDigest,'Plan digest mismatch');
 // Full planned set derived deterministically from immutable source; no arbitrary additions.
 assert.deepEqual(plan.files.map(x=>x.name),entries.filter(x=>isPublicSourcePath(x.name)).map(x=>x.name),'Plan does not match exact approved public tree policy');
 for(const n of ['index.html','expeditions.html','trials.html','custom.html','conclave.html','siege.html','ascendant.html','fracture.html','chronicle.html','tutorial.html','src/app.mjs','spatial-v1/index.html','spatial-v1/pilot-ui.mjs','spatial-v1/durable-receipt-store.mjs','assets/icon-192.png','assets/icon-512.png','vendor/phaser.min.js','vendor/PHASER-LICENSE.md','vendor/EVENTEMITTER3-LICENSE.md','package.json','package-lock.json','release-manifest.json','tools/build.mjs','tools/release-check.mjs','tools/pages-release-guard.mjs','tools/public-text-policy.mjs','.github/workflows/release-checks.yml','.github/workflows/pages.yml'])assert(plan.files.some(f=>f.name===n),'Required public file missing '+n);
 try{assert(!(await lstat(out)).isSymbolicLink(),'Export root symlink');assert.equal((await readdir(out)).length,0,'Export directory not empty')}catch(e){if(e.code!=='ENOENT')throw e;await mkdir(out,{recursive:true})}
 for(const row of plan.files){const blob=byName.get(row.name),data=bytes(blob);assert.equal(blob.object,row.gitBlob);assert.equal(sha(data),row.sha256,'Exact public blob mismatch '+row.name);assert.equal(data.length,row.size);const destination=join(out,row.name);await mkdir(dirname(destination),{recursive:true});await writeFile(destination,data,{flag:'wx'});}
 console.log(JSON.stringify({sourceCommit:commit,exportedFiles:plan.files.length,treeDigest:plan.treeDigest,privateHistoryCopied:false},null,2))
}
