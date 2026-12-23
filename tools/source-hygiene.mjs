/** Separate PUBLIC SOURCE publication gate. Private development history is not a publishable artifact. */
import {spawnSync} from 'node:child_process';import {readFile,lstat} from 'node:fs/promises';import {join,resolve} from 'node:path';import assert from 'node:assert/strict';
const root=resolve(process.argv[2]||'.'),r=spawnSync('git',['ls-files','-z'],{cwd:root,encoding:'utf8'});assert.equal(r.status,0,'Git tracked file inventory unavailable');const files=r.stdout.split('\0').filter(Boolean),findings=[];
import {inspectPublicText,isPublicSourcePath} from './public-text-policy.mjs';
for(const name of files){if(!isPublicSourcePath(name)){findings.push({name,reason:'Not an approved public source path (private journal/evidence or new unsupported category)'});continue}const p=join(root,name);if((await lstat(p)).isSymbolicLink()){findings.push({name,reason:'symlink'});continue}try{inspectPublicText(name,await readFile(p))}catch(e){findings.push({name,reason:e.message})}}
console.log(JSON.stringify({tracked:files.length,findings},null,2));if(findings.length)process.exitCode=1;
