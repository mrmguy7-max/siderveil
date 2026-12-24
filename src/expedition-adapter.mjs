import {sameArchiveCount} from './failed-attempt-history.mjs';
import {EXPEDITIONS,initOperation,operationView,restoreOperation,serializeOperation,advanceFront,retryFront} from './expedition-catalog.mjs';
// These IDs are custody keys, not cryptographic proofs. Actual complete receipt bytes are
// compared in the transition validator and restored by the trusted expedition interpreter.
const stable=x=>JSON.stringify(x);
function identity(value){const s=stable(value);let a=2166136261,b=0x9e3779b9;for(let i=0;i<s.length;i++){a=Math.imul(a^s.charCodeAt(i),16777619);b=Math.imul(b^s.charCodeAt(i),2246822519);}return (a>>>0).toString(16).padStart(8,'0')+(b>>>0).toString(16).padStart(8,'0');}
const runConfig=s=>({id:s.id,revision:s.revision,tier:s.tier,seed:s.seed,doctrine:s.doctrine,rivalPolicy:s.rivalPolicy,playerPolicy:s.playerPolicy});
export function historicalSpec(id,revision){const known={'astral-foundry-proto':[1,2,3],'null-meridian-proto':[1,2],'null-dead-relay':[1],'null-cold-current':[1],'null-aperture':[1],'empyrean-archive-proto':[1],'archive-exile':[1],'archive-palimpsest':[1],'archive-last-volume':[1]};if(!known[id]?.includes(revision))return null;const e=EXPEDITIONS.find(x=>x.id===id);return e?{...e,revision,frontCount:e.fronts.length,historicalPrivate:true}:null;}
export function specFor(id,revision,{historical=false}={}){const e=EXPEDITIONS.find(x=>x.id===id&&x.revision===revision);return e?{...e,frontCount:e.fronts.length}:historical?historicalSpec(id,revision):null;}
export function inspectOperation(payload){const s=restoreOperation(payload);if(!s)return null;const v=operationView(s),initial=initOperation(s.id,s),receiptIds=s.receipts.map(r=>identity(r));return {id:s.id,revision:s.revision,tier:s.tier,frontIndex:s.frontIndex,frontCount:v.frontCount,phase:s.phase,startIdentity:identity(runConfig(s)),receiptIds,rankEligible:s.playerPolicy===null&&s.seed===(specFor(s.id,s.revision).rankedSeed??1)&&s.rivalPolicy===(specFor(s.id,s.revision).rankedSeed===undefined?'expansion':null),initial:serializeOperation(s)===serializeOperation(initial),...(s.phase==='complete'&&v.result?.winner===s.front.map.player?{terminal:{won:true,receipt:identity({receipts:s.receipts,result:s.result}),stars:1,ticks:s.result.ticks}}:{})};}
function prefix(a,b){return a.length<=b.length&&a.every((v,i)=>stable(v)===stable(b[i]));}
export function validateTransition(previous,next){const a=restoreOperation(previous),b=restoreOperation(next);if(!a||!b||stable(runConfig(a))!==stable(runConfig(b))||!prefix(a.receipts,b.receipts)||(a.phase!=='defeated'&&(!prefix(a.attempts,b.attempts)||!sameArchiveCount(a,b))))return false;
 if(serializeOperation(a)===serializeOperation(b))return true;
 if(a.phase==='complete')return false;
 if(a.phase==='between'){if(!advanceFront(a).ok)return false;return serializeOperation(a)===serializeOperation(b);}
 if(a.phase==='defeated'){if(!retryFront(a).ok)return false;return serializeOperation(a)===serializeOperation(b);}
 const receiptDelta=b.receipts.length-a.receipts.length,attemptDelta=b.attempts.length-a.attempts.length,validPhase=b.phase==='battle'?receiptDelta===0&&attemptDelta===0:b.phase==='defeated'?receiptDelta===0&&attemptDelta===1:['between','complete'].includes(b.phase)?receiptDelta===1&&attemptDelta===0:false;return validPhase&&a.frontIndex===b.frontIndex&&a.front.tick<=b.front.tick&&prefix(a.front.commands,b.front.commands)&&prefix(a.front.events,b.front.events);
}
