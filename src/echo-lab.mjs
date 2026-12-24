import {initForRules,step,submit,quoteTransfer,serialize,restore,view,replay,endReport,hasForces} from "./ordinary-battle-engine.mjs";
import {knownOrdinaryMap} from "./ordinary-map-variants.mjs";
import {parseEchoArchive} from "./echo-archive-envelope.mjs";

export const RECORD_KEY="siderveil.echo.lab.v1";
export const ECHO_SCHEMA=1;
const schema=ECHO_SCHEMA,maxBytes=1024*1024,maxCache=8;
const bytes=s=>new TextEncoder().encode(s).length;
const clone=x=>JSON.parse(JSON.stringify(x));
const canon=x=>Array.isArray(x)?x.map(canon):x&&typeof x==="object"?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canon(x[k])])):x;
const eq=(a,b)=>JSON.stringify(canon(a))===JSON.stringify(canon(b));
function checkBattle(raw){
 if(typeof raw!=="string"||bytes(raw)>maxBytes)throw Error("Recording too large or unreadable.");
 const s=restore(raw);if(!s)throw Error("Recording uses incompatible or invalid game rules. Original retained.");
 if(!s.result)throw Error("Only completed battles can be recorded.");
 if(!knownOrdinaryMap(s.map,s.config.difficulty,eq))throw Error("Recording map revision differs. Original retained.");
 if(s.commands.some(c=>c.origin==="player"&&c.owner!==s.map.player))throw Error("Not a player-owned recording.");
 let rebuilt;try{rebuilt=replay(s)}catch{throw Error("Recording command history cannot be replayed.");}
 if(!eq(JSON.parse(serialize(rebuilt)),JSON.parse(serialize(s))))throw Error("Recording does not match its replay; original retained.");
 return s;
}
export function captureCompleted(raw,{sourceBuild=null}={}){
 const s=checkBattle(raw);
 if(sourceBuild!==null&&(typeof sourceBuild!=="string"||sourceBuild.length>128))throw Error("Invalid build provenance.");return Object.freeze({schema,kind:"echo-record",sourceBuild,mapId:s.map.id,battle:raw});
}
export function loadRecord(record){
 if(!record||record.schema!==schema||record.kind!=="echo-record"||typeof record.battle!=="string")throw Error("Unsupported recording format.");
 if(record.sourceBuild!==null&&(typeof record.sourceBuild!=="string"||record.sourceBuild.length>128))throw Error("Invalid build provenance.");
 if(Object.keys(record).length!==5||Object.keys(record).some(k=>!["schema","kind","sourceBuild","mapId","battle"].includes(k)))throw Error("Unsupported recording fields.");
 if(bytes(JSON.stringify(record))>maxBytes)throw Error("Recording exceeds the local Echo Lab storage budget.");
 const s=checkBattle(record.battle);if(record.mapId!==s.map.id)throw Error("Recording map mismatch.");
 return s;
}
export function saveRecording(store,record,{replace=false}={}){
 // The only persistent key ever touched by Echo Lab. Never remove/replace
 // ranked or ordinary practice. Prototype intentionally caps one opt-in record.
 loadRecord(record);const raw=JSON.stringify(record);if(bytes(raw)>maxBytes)throw Error("Recording exceeds the local Echo Lab storage budget.");
 const current=store.getItem(RECORD_KEY);let archive=false;try{archive=JSON.parse(current)?.kind==="echo-archive";}catch{}if(archive)throw Error("Use individual Echo archive controls.");if(current!==null&&current!==raw&&!replace)throw Error("One recording is already kept. Remove it or explicitly replace it.");store.setItem(RECORD_KEY,raw);if(store.getItem(RECORD_KEY)!==raw)throw Error("Unable to verify saved Echo Lab recording.");return bytes(raw);
}
export function deleteRecording(store){const current=store.getItem(RECORD_KEY);if(current!==null){let archive=false;try{archive=JSON.parse(current)?.kind==="echo-archive";}catch{}if(archive)throw Error("Use individual Echo archive controls.");}store.removeItem(RECORD_KEY);return store.getItem(RECORD_KEY)===null;}
export function readRecording(store,{id=null}={}){
 const raw=store.getItem(RECORD_KEY);if(raw===null)return null;
 try{const entries=parseEchoArchive(raw),candidates=id===null?[...entries].reverse():entries.filter(e=>e.id===id);for(const entry of candidates){try{const r=JSON.parse(entry.raw);loadRecord(r);return r;}catch{}}throw Error(id===null?'No compatible kept recording.':'The selected recording is unavailable.');}catch(e){throw Error("Saved Echo Lab recording unavailable. Original bytes retained. "+e.message);}
}
function summary(s){
 const rep=endReport(s),o=s.map.player;

 return {tick:s.tick,seconds:s.tick/20,result:clone(s.result),player:o,playerEliminated:!hasForces(s,o),ownUnits:rep.by[o].garrison+rep.by[o].inTransit,captures:rep.by[o].captures,generated:rep.by[o].generated,losses:rep.by[o].losses,conserved:rep.conserved};
}
export function createLab(record){
 const completed=loadRecord(record),original=record.battle,commands=completed.commands.filter(x=>x.origin==="player"),cache=new Map();let activeStart=null;
 function rebuild(tick,count){
  if(!Number.isSafeInteger(tick)||tick<0||tick>completed.tick||!Number.isSafeInteger(count)||count<0||count>commands.length)throw Error("Checkpoint outside recorded battle.");
  const key=tick+"/"+count;if(cache.has(key)){const entry=cache.get(key);cache.delete(key);cache.set(key,entry);return restore(entry.raw)}
  // Only reuse a known-good earlier physical state and compatible player prefix.
  // At a single tick, before/after multiple decisions remain distinct.
  let nearest=null;for(const entry of cache.values())if(entry.tick<=tick&&entry.count<=count&&(!nearest||entry.tick>nearest.tick||entry.tick===nearest.tick&&entry.count>nearest.count))nearest=entry;
  const s=nearest?restore(nearest.raw):initForRules(completed.rules,completed.map,completed.config);
  if(!s)throw Error("Cached checkpoint incompatible.");
  for(const c of commands.slice(nearest?.count??0,count)){
   if(c.tick>tick||c.tick<s.tick||s.result)throw Error("Invalid checkpoint command chronology.");
   step(s,c.tick-s.tick);if(!submit(s,c).ok)throw Error("Saved decision no longer accepted.");
  }
  step(s,tick-s.tick);if(s.tick!==tick)throw Error("Replay ended before selected checkpoint.");
  const raw=serialize(s);cache.set(key,{tick,count,raw});while(cache.size>maxCache)cache.delete(cache.keys().next().value);return restore(raw)
 }
 const countAt=tick=>commands.filter(c=>c.tick<=tick).length;
 const checkpoint=(tick)=>rebuild(tick,countAt(tick));
 const beforeDecision=index=>{
  if(!Number.isSafeInteger(index)||index<0||index>=commands.filter(c=>c.type==='transfer').length)throw Error("Select an actual recorded decision.");
  return rebuild(commands[index].tick,index);
 };
 function branchFrom(s){
  if(!s||s.result||s.tick>=completed.tick||!hasForces(s,s.map.player))throw Error("Choose a decision before this battle ended.");
  // Detached clone retains actual command prefix, event history, AI RNG, config.
  let branch=restore(serialize(s));if(!branch)throw Error("Checkpoint incompatible.");
  const start=serialize(branch),originalBytes=serialize(completed);activeStart=start;
 
 return {originTick:branch.tick,mode:"unranked-echo",start,view:()=>view(branch),summary:()=>summary(branch),serialized:()=>serialize(branch),
   quote:(source,target,pct)=>quoteTransfer(branch,branch.map.player,source,target,pct),
   send:(source,target,pct)=>{const q=quoteTransfer(branch,branch.map.player,source,target,pct);if(!q.ok)return q;return submit(branch,{type:"transfer",owner:branch.map.player,source,target,pct,expectedStamp:q.stamp});},
   advance:n=>{if(!Number.isSafeInteger(n)||n<0||n>72000)throw Error("Invalid advance.");step(branch,n);return summary(branch)},
   compare:()=>({recorded:summary(completed),fork:summary(branch),recordingUnchanged:serialize(completed)===originalBytes})};
 }

 function compareCompleted(raw){
  if(!activeStart)throw Error("No active Echo Lab practice branch.");
  const start=restore(activeStart),played=checkBattle(raw);
  if(!start||played.rules!==start.rules||played.tick<start.tick||!eq(played.map,start.map)||!eq(played.config,start.config)||!eq(played.commands.slice(0,start.commands.length),start.commands)||played.commands.slice(start.commands.length).some(c=>c.tick<start.tick))throw Error("Completed battle did not descend from this Echo checkpoint.");
  return {recorded:summary(completed),fork:summary(played),recordingUnchanged:record.battle===original};
 }
 return {
  compareCompleted, recorded:summary(completed),
  decisions:commands.filter(c=>c.type==='transfer').map((c,index)=>({index,tick:c.tick,source:clone(c.source),target:c.target,pct:c.pct})),
  timeline:[...new Set([0,completed.tick,...commands.map(c=>c.tick),...completed.events.filter(e=>e.kind==="capture").map(e=>e.tick)])].sort((a,b)=>a-b),
  inspect:tick=>{const s=checkpoint(tick);return {view:view(s),summary:summary(s),serialized:serialize(s)}},
  inspectDecision:index=>{const s=beforeDecision(index);return {view:view(s),summary:summary(s),serialized:serialize(s)}},
  forkAtTick:tick=>branchFrom(checkpoint(tick)),
  forkBeforeDecision:i=>branchFrom(beforeDecision(i)),
  restartExactSeed:()=>branchFrom(initForRules(completed.rules,completed.map,completed.config)),
  cacheStats:()=>({count:cache.size,bytes:[...cache.values()].reduce((a,s)=>a+bytes(s.raw),0),limit:maxCache}),
  original:()=>original
 };
}
