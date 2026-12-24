import * as b from './src/expedition-battle.mjs';
import {createExpeditionSeries} from './src/expedition-series-trial-surrender.mjs';
import {maps as own,proof} from './next-trials-authored-r8.mjs';
import {maps as peer,configs as peerCfg} from './trial-quench-rivets-final-data.mjs';
import {maps as broken,configs as brokenCfg} from './trial-refraction-qualified-data.mjs';
import {certTailTrial} from './trial-tail-surrender-proof.mjs';
const freeze=o=>{if(o&&typeof o==='object'){Object.values(o).forEach(freeze);Object.freeze(o)}return o};
const all=freeze(structuredClone([...own,...peer,...broken])),cfg=freeze(structuredClone({...peerCfg,...brokenCfg}));
const get=id=>all.find(m=>m.id===id);
const name='trial-foundry-charter',charterMaps=all.filter(m=>m.id.includes('charter'));
const chart=createExpeditionSeries({maps:charterMaps,operations:[{id:name,title:'The Release Charter',revision:1,fronts:charterMaps.map(m=>m.id),rivals:charterMaps.map(()=>({copper:{doctrine:'basic',policy:'expansion'}}))}]});
export const NEXT_TRIALS=freeze([
{id:'trial-quench-pressure-switch',unlockOperation:'foundry-quench',rankedSeed:1,goal:'Send crews through a Fast Window and take its Relay on arrival; then score there and at Quench Ledger.'},
{id:'trial-quench-guarded-casting',unlockOperation:'foundry-quench',rankedSeed:31,goal:'Fund 68 at the Vat and finish with the connected Reserve secured and at least 12 crews.'},
{id:'trial-rivets-anvil-watch',unlockOperation:'foundry-rivets',rankedSeed:1,goal:'Hold both marked sites supplied, and finish with the Reserve Vault connected and at least 8 crews.'},
{id:'trial-smithy-borrowed-gate',unlockOperation:'foundry-smithy',rankedSeed:31,goal:'Take either gate on the arrival tick of a paid Fast Window dispatch, then hold both marks.'},
{id:name,unlockOperation:'foundry-unbound',rankedSeed:31,goal:'Score from two marks; then hold both crossings and finish owning both starting cores.',frontCount:2},
{id:'trial-parallax-return',unlockOperation:'null-parallax',rankedSeed:31,goal:'Reconnect Beacon, score there and at Lens, and win the Circuit.'},
{id:'trial-cold-current-quay',unlockOperation:'null-cold-current',rankedSeed:31,goal:'Deliver 18 crews from Upper or Wharf into the connected Project before funding 70.'},
{id:'trial-refraction-broken-light',unlockOperation:'null-refraction',rankedSeed:21000,goal:'Reconnect Dark Beacon and score there, cut the rival Copper Beacon, and score at Shared Lens after that cut.'}
].map(d=>({...d,title:d.id===name?'The Release Charter':get(d.id).title,frontCount:d.frontCount??1})));
const ns='siderveil.next-trials-active.v2',def=id=>NEXT_TRIALS.find(x=>x.id===id),bad=reason=>({ok:false,reason});
const coldId='trial-cold-current-quay',coldCache=new WeakMap();
function coldCounts(state){
 if(!coldCache.has(state))coldCache.set(state,{upper:0,wharf:0});
 return coldCache.get(state);
}
function coldOpen(state){return Object.values(coldCounts(state)).some(n=>n>=18)}
function coldStep(state,dt){
 if(!Number.isInteger(dt)||dt<0||dt>18000)throw TypeError('invalid cold step');
 const counts=coldCounts(state),project=()=>state.nodes.find(n=>n.id==='project');
 for(let i=0;i<dt&&!state.result;i++){
 const arrivals=project().owner==='teal'&&project().connected?state.packets.filter(p=>p.owner==='teal'&&p.target==='project'&&p.arrivalTick===state.tick+1&&Object.hasOwn(counts,p.source)):[];
 b.step(state,1);
 if(project().owner==='teal'&&project().connected)for(const p of arrivals)counts[p.source]+=p.count;
 }
}
function restoreCold(target){
 const r=b.init(target.map,target.config);
 for(const c of target.commands.filter(c=>c.origin==='player')){
 coldStep(r,c.tick-r.tick);if(c.type==='commit'&&!coldOpen(r))return false;if(!b.submit(r,c).ok)return false;
 }
 coldStep(r,target.tick-r.tick);if(b.serialize(r)!==b.serialize(target))return false;coldCache.set(target,coldCounts(r));return true;
}
const gradeBroken=s=>{const r=b.endReport(s),e=r.events,re=e.find(x=>x.kind==='reconnected'&&x.owner==='teal'&&x.node==='dark-beacon'),cut=e.find(x=>x.kind==='cut'&&x.owner==='copper'&&x.node==='copper-beacon'),pt=e.find(x=>x.kind==='circuit-point'&&x.owner==='teal'&&x.node==='dark-beacon'&&re&&x.tick>re.tick),lens=e.find(x=>x.kind==='circuit-point'&&x.owner==='teal'&&x.node==='shared-lens'&&cut&&x.tick>cut.tick);return{pass:r.conserved&&r.result?.winner==='teal'&&r.result.reason==='circuit'&&!!pt&&!!lens,route:re&&cut?(re.tick<cut.tick?'restore':'cut'):null,re:re?.tick,cut:cut?.tick}};
const computeGrade=s=>s.map.id.includes('refraction')?gradeBroken(s):peer.some(m=>m.id===s.map.id)?certTailTrial(b.serialize(s)):proof(get(s.map.id),s);
const memo=new WeakMap(); const grade=s=>{if(!memo.has(s))memo.set(s,computeGrade(s));return memo.get(s)}; const gradeReceipt=r=>grade(b.restore(r.battle));
const status=s=>{if(s.id===name){const x=s.inner.phase;return (x==='between'||x==='complete')&&!gradeReceipt(s.inner.receipts.at(-1)).pass?'missed-signature':x==='between'?'phase-cleared':x} const x=s.inner.result;return x?grade(s.inner).pass?'complete':x.winner==='teal'?'missed-signature':'defeated':'battle'};
export function initNextTrial(id,tier='standard'){const d=def(id);if(!d)throw Error('unknown next Trial');return {namespace:ns,id,tier,inner:id===name?chart.initOperation(id,{tier,seed:d.rankedSeed}):b.init(get(id),{seed:d.rankedSeed,...cfg[id],difficulty:tier,allowEliminatedSurrender:true})}}
function rawNextView(s){const d=def(s.id);if(s.id===name){const v=chart.operationView(s.inner);return {...v,title:d.title,phase:status(s),phaseCount:2,rankedSeed:d.rankedSeed,unlockOperation:d.unlockOperation,phaseGoal:v.frontIndex?'Hold both marked crossings and finish owning both starting cores.':'Win the Circuit with actual points from at least two marked Relays.',signatureReceipts:s.inner.receipts.map(gradeReceipt)}}const front=b.view(s.inner);if(s.id===coldId)front.cold={received:{...coldCounts(s.inner)},goal:18,open:coldOpen(s.inner)};return{id:s.id,title:d.title,tier:s.tier,phase:status(s),frontIndex:0,frontCount:1,phaseCount:1,front,rankedSeed:d.rankedSeed,unlockOperation:d.unlockOperation,phaseGoal:d.goal,signatureReceipts:front.result?[grade(s.inner)]:[]}}
export function nextQuoteTransfer(s,owner,...args){if(owner!=='teal')return bad('contract-player-order-only');if(status(s)!=='battle')return bad('strict-front-not-active');return s.id===name?chart.quoteTransfer(s.inner,owner,...args):b.quoteTransfer(s.inner,owner,...args)}
export function nextQuoteCommit(s,owner,...args){if(owner!=='teal')return bad('contract-player-order-only');if(status(s)!=='battle')return bad('strict-front-not-active');if(s.id===coldId&&!coldOpen(s.inner))return bad('reinforcement-delivery-needed');return s.id===name?chart.quoteObjectiveOrder(s.inner,owner,...args):b.quoteCommit(s.inner,owner,...args)}
export function nextSubmit(s,c){if(c?.owner!=='teal')return bad('contract-player-order-only');if(status(s)!=='battle')return bad('strict-front-not-active');if(s.id===coldId&&c.type==='commit'&&!coldOpen(s.inner))return bad('reinforcement-delivery-needed');return s.id===name?chart.submit(s.inner,c):b.submit(s.inner,c)}
export function nextStep(s,ticks=1){if(status(s)==='battle'){if(s.id===coldId)coldStep(s.inner,ticks);else (s.id===name?chart.step:b.step)(s.inner,ticks);}return s}
export function nextAdvance(s){return s.id===name&&status(s)==='phase-cleared'?chart.advanceFront(s.inner):bad('strict-phase-signature-required')}
export function nextRetry(s){return s.id===name&&status(s)==='defeated'?chart.retryFront(s.inner):bad('restart-trial')}
export function nextRestart(s){return initNextTrial(s.id,s.tier)}
export function serializeNext(s){return JSON.stringify({namespace:ns,id:s.id,tier:s.tier,inner:s.id===name?chart.serializeOperation(s.inner):b.serialize(s.inner)})}
export function restoreNext(raw){try{const x=typeof raw==='string'?JSON.parse(raw):raw,d=def(x.id);if(x.namespace!==ns||!d)return null;const inner=x.id===name?chart.restoreOperation(x.inner):b.restore(x.inner),s={namespace:ns,id:x.id,tier:x.tier,inner};if(!inner)return null;const expected=initNextTrial(x.id,x.tier).inner;if(x.id===name){if(inner.id!==x.id||inner.tier!==x.tier||inner.seed!==d.rankedSeed||inner.doctrine!=='basic'||inner.rivalPolicy!==null||inner.playerPolicy!==null||inner.receipts.some(r=>r.frontIndex<inner.frontIndex&&!gradeReceipt(r).pass))return null}else if(JSON.stringify(inner.map)!==JSON.stringify(expected.map)||JSON.stringify(inner.config)!==JSON.stringify(expected.config)||inner.commands.some(c=>c.origin==='player'&&c.owner!=='teal'))return null;if(s.id===coldId&&!restoreCold(inner))return null;return s}catch{return null}}
export function nextCertificate(raw){const s=restoreNext(raw);if(!s)return{pass:false,reason:'invalid-next-trial-save'};const v=nextView(s);return{pass:v.phase==='complete'&&v.signatureReceipts.every(x=>x.pass),id:s.id,tier:s.tier,rankedSeed:v.rankedSeed,unlockOperation:v.unlockOperation,signature:v.signatureReceipts}}




export function nextView(s){const v=rawNextView(s);const noForces=v.phase==='battle'&&!v.front.nodes.some(n=>n.owner===v.front.player)&&!v.front.packets.some(p=>p.owner===v.front.player);return {...v,canSurrender:noForces,canSpectate:noForces};}
export function nextSurrender(s){const v=nextView(s);if(!v.canSurrender)return bad('surrender-unavailable');return nextSubmit(s,{type:'surrender',owner:v.front.player});}
