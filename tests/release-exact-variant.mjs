import {readFile,writeFile,cp,mkdir,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {join} from 'node:path';
import assert from 'node:assert/strict';
// Test-only exact package variation: complete manifest, no source-subset rebuild.
const sha=b=>createHash('sha256').update(b).digest('hex');
const one=(s,a,b)=>{assert.equal(s.split(a).length,2,a);return s.replace(a,b)};
async function verify(dir,m){assert.equal(sha(await readFile(join(dir,'sw.js'))),m.sw);const expected=new Set(m.files.map(r=>r.name));assert.equal(expected.size,m.files.length);async function walk(d,prefix=''){const out=[];for(const e of await readdir(d,{withFileTypes:true})){assert(!e.isSymbolicLink());const name=prefix+e.name;if(e.isDirectory())out.push(...await walk(join(d,e.name),name+'/'));else {assert(e.isFile());out.push(name)}}return out}const actual=(await walk(dir)).filter(n=>n!=='sw.js'&&n!=='.nojekyll');assert.deepEqual(new Set(actual),expected);for(const r of m.files){assert(!r.name.split('/').some(x=>x==='..'||x==='.'||!x));const b=await readFile(join(dir,r.name));assert.equal(b.length,r.size,r.name);assert.equal(sha(b),r.sha256,r.name)}}
export async function makeExactVariant(source,manifest,target,label,editIndex=null){
 await verify(source,manifest);await mkdir(target,{recursive:true});await cp(source,target,{recursive:true});
 const m=structuredClone(manifest),r=m.files.find(f=>f.name==='index.html');assert(r);const previous=r.sha256,original=await readFile(join(target,'index.html'),'utf8'),text=editIndex?editIndex(original):original+'\n<!-- isolated test variant '+label+' -->\n';assert.notEqual(text,original);await writeFile(join(target,'index.html'),text);r.sha256=sha(Buffer.from(text));r.size=Buffer.byteLength(text);const old=m.version;m.version=sha(JSON.stringify(m.files)).slice(0,16);assert.notEqual(m.version,old);let sw=await readFile(join(target,'sw.js'),'utf8');sw=one(sw,"CACHE=SCOPE_CACHE+'"+old+"'","CACHE=SCOPE_CACHE+'"+m.version+"'");for(const k of ['./','./index.html'])sw=one(sw,JSON.stringify(k)+':'+JSON.stringify(previous),JSON.stringify(k)+':'+JSON.stringify(r.sha256));await writeFile(join(target,'sw.js'),sw);m.sw=sha(Buffer.from(sw));if('totalBytes' in m)m.totalBytes=m.files.reduce((n,f)=>n+f.size,0);await verify(target,m);return m;
}
