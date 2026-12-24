import {createVerifiedReplay} from './verified-battle-replay.mjs';
// Pure deterministic engine, 20 Hz. Runtime has no DOM, wall clock, or renderer.
import {MAPS,ROLE_STATS} from './maps.mjs';
import {chooseAI,AI_CONFIGS} from './expedition-split-reactive-ai.mjs';
import {normalizeLoadout,loadoutEffects,availableLoadouts,neutralCoefficient} from './expedition-split-loadouts.mjs';
export {loadoutEffects,availableLoadouts};
export const HZ=20,SCHEMA=1,RULES='siderveil-expedition-split-reactive-sequence-1',PCTS=Object.freeze([25,50,75,100]);
const DENOM=HZ*1000*100,MAX_UNITS=1000000;
// All initial units plus maximum possible full-supply generation over the
// map's legal time limit; reinforcement can exceed a site's growth cap.
const MAX_RATE=Math.max(...Object.values(ROLE_STATS).map(x=>x.rate))+150;
const liveBound=(map,ticks)=>map.nodes.reduce((n,x)=>n+x.units,0)+map.nodes.length*Math.ceil(ticks*MAX_RATE/(HZ*1000));
const MAX_LIVE_UNITS=64*(MAX_UNITS+Math.ceil(72000*MAX_RATE/(HZ*1000)));
const DOCTRINES=['basic','logistics','expansion','fortification','echo-root','open-crucible','deep-anchor'];
const POLICIES=['expansion','defensive','cut'];
const idok=x=>typeof x==='string'&&/^[a-z][a-z0-9-]{0,29}$/.test(x)&&!['constructor','prototype','__proto__'].includes(x);
const int=(x,a=0,b=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(x)&&x>=a&&x<=b;
const clone=x=>JSON.parse(JSON.stringify(x));
const require=(ok,msg)=>{if(!ok)throw new TypeError(msg)};
const sorted=a=>[...a].sort((x,y)=>x<y?-1:x>y?1:0);
const canOwn=(s,o)=>o===null||s.map.factions.includes(o);
const ownerKey=o=>o===null?'neutral':o;
function validateMap(m){
 require(m&&idok(m.id)&&typeof m.title==='string'&&Array.isArray(m.factions)&&m.factions.length>=2&&m.factions.length<=4,'map/factions');
 require(m.factions.every(x=>idok(x)&&x!=='neutral')&&new Set(m.factions).size===m.factions.length&&m.factions.includes(m.player),'map faction ids');
 require(['conquest','hold','circuit','commit','sequence'].includes(m.objective?.kind)&&Array.isArray(m.nodes)&&m.nodes.length>=2&&m.nodes.length<=64&&Array.isArray(m.edges),'map nodes/objective');
 const ids=new Set();
 for(const n of m.nodes){require(idok(n.id)&&!ids.has(n.id)&&Object.hasOwn(ROLE_STATS,n.type)&&int(n.x,0,1000)&&int(n.y,0,1000)&&int(n.units,0,MAX_UNITS)&&(n.owner===null||m.factions.includes(n.owner)),'invalid node');ids.add(n.id)}
 if(m.objective.kind==='hold')require(Array.isArray(m.objective.nodes)&&m.objective.nodes.length>0&&new Set(m.objective.nodes).size===m.objective.nodes.length&&m.objective.nodes.every(id=>ids.has(id))&&int(m.objective.ticks,1,72000),'bad hold objective'); const links=new Set(),edgeIds=new Set();
 for(const e of m.edges){const k=sorted([e.from,e.to]).join('|');require(idok(e.id)&&!edgeIds.has(e.id)&&ids.has(e.from)&&ids.has(e.to)&&e.from!==e.to&&!links.has(k)&&int(e.ticks,1,4000),'invalid edge');links.add(k);edgeIds.add(e.id);if(e.window!==undefined){const w=e.window;require(w&&int(w.period,40,1200)&&int(w.fastDuration,1,w.period-1)&&int(w.offset,0,w.period-1)&&int(w.fastTicks,1,e.ticks-1),'bad timed edge')}}
 const o=m.objective;if(o.kind==='sequence'){require(Array.isArray(o.stages)&&o.stages.length===2&&o.stages[0]?.kind==='circuit'&&o.stages[1]?.kind==='commit'&&o.stages[1]?.siteGoals,'bad sequence');for(const stage of o.stages)validateMap({...m,objective:stage})}if(o.kind==='circuit'||o.kind==='commit'){
  const sites=o.kind==='circuit'?o.nodes:o.sites,role=o.kind==='circuit'?'relay':'vault';
  require(Array.isArray(sites)&&sites.length>0&&new Set(sites).size===sites.length&&sites.every(id=>m.nodes.find(n=>n.id===id)?.type===role)&&int(o.scoreGoal,1,10000),'bad marked objective');
  require(o.kind==='circuit'?o.periodTicks===20:int(o.minGarrison,0,MAX_UNITS),'bad objective settings');
  if(o.siteGoals!==undefined)require(o.kind==='commit'&&o.siteGoals&&typeof o.siteGoals==='object'&&!Array.isArray(o.siteGoals)&&JSON.stringify(sorted(Object.keys(o.siteGoals)))===JSON.stringify(sorted(sites))&&Object.values(o.siteGoals).every(g=>int(g,1,10000))&&Object.values(o.siteGoals).reduce((a,b)=>a+b,0)===o.scoreGoal,'bad site goals')
 }
 const seen=new Set([m.nodes[0].id]);let changed=true;
 while(changed){changed=false;for(const e of m.edges)if(seen.has(e.from)!==seen.has(e.to)){seen.add(e.from);seen.add(e.to);changed=true}}
 require(seen.size===ids.size,'disconnected authored map');return m
}
export const doctrineNames=Object.freeze([...DOCTRINES]);
export const difficultyNames=Object.freeze(Object.keys(AI_CONFIGS));
function hashSeed(seed,name){let h=seed>>>0;for(let i=0;i<name.length;i++)h=Math.imul(h^name.charCodeAt(i),16777619);return (h>>>0)||1}
function optionsFor(m,o){
 const difficulty=o.difficulty===undefined?'standard':o.difficulty,supply=o.supplyPercent??70,seed=o.seed??1;
 require(typeof difficulty==='string'&&Object.hasOwn(AI_CONFIGS,difficulty)&&[50,70,100].includes(supply)&&int(seed,0,0xffffffff),'invalid options');
 const doctrines={},ai={};
 for(const owner of m.factions){
  const d=normalizeLoadout(o.doctrines?.[owner]??'basic',m);doctrines[owner]=d;
  const given=o.ai?.[owner];if(given===false||given===null||given===undefined&&owner===m.player){ai[owner]=null;continue}
  const cfg=given===undefined?{}:given;
  require(typeof cfg==='object'&&!Array.isArray(cfg),'invalid AI');
  const level=cfg.difficulty===undefined?difficulty:cfg.difficulty,policy=cfg.policy??(owner===m.factions[1]?'expansion':'cut');
  require(typeof level==='string'&&Object.hasOwn(AI_CONFIGS,level)&&POLICIES.includes(policy),'invalid AI configuration');ai[owner]={difficulty:level,policy};
 }
 const maxTicks=o.maxTicks??18000;require(int(maxTicks,1,72000),'invalid time limit');
 const allowEliminatedSurrender=o.allowEliminatedSurrender===undefined?false:o.allowEliminatedSurrender;
 require(typeof allowEliminatedSurrender==='boolean'&&(!allowEliminatedSurrender||ai[m.player]===null),'invalid player elimination policy');
 return {difficulty,supplyPercent:supply,seed,doctrines,ai,maxTicks,allowEliminatedSurrender}
}
function stats(s,n){
 const r=ROLE_STATS[n.type],d=loadoutEffects(s.config.doctrines[n.owner]??'basic');
 return {rate:r.rate+(n.type==='forge'&&n.connected?d.connectedForgeRateDelta:0)+(n.type==='bastion'?d.bastionRateDelta:0),
 cap:r.cap+(n.type==='core'?d.coreCapDelta:0)+(n.type==='forge'?d.forgeCapDelta:0),
 defense:r.defense+(n.type==='bastion'?d.bastionDefenseDelta:0)+(n.type==='vault'?d.vaultDefenseDelta:0)}
}
function grace(s,owner){return loadoutEffects(s.config.doctrines[owner]??'basic').graceTicks}
function supplyStatus(s,n){
 if(n.owner===null)return 'neutral';if(n.connected)return 'connected';
 return s.tick-n.disconnectedSince<grace(s,n.owner)?'grace':'isolated'
}
function growthPercent(s,n){return supplyStatus(s,n)==='isolated'?Math.min(100,s.config.supplyPercent+loadoutEffects(s.config.doctrines[n.owner]??'basic').isolatedBonus):100}
function windowState(e,tick){
 if(!e.window)return null;
 const w=e.window,p=(tick+w.offset)%w.period,fast=p<w.fastDuration;
 return {fast,ticks:fast?w.fastTicks:e.ticks,nextChange:tick+(fast?w.fastDuration-p:w.period-p),cycle:w.period};
}
function etaFor(s,type,owner,e,tick){const d=loadoutEffects(s.config.doctrines[owner]??'basic'),base=windowState(e,tick)?.ticks??e.ticks;return Math.max(1,Math.ceil(base*(type==='relay'?d.relayEtaPercent:type==='vault'?d.vaultEtaPercent:100)/100))}
export function edgePreview(s,source,target){const e=edge(s,source,target),n=node(s,source);if(!e||!n)return null;const w=windowState(e,s.tick);return {edgeId:e.id,eta:etaFor(s,n.type,n.owner,e,s.tick),...(w?{window:w,nextEta:etaFor(s,n.type,n.owner,e,w.nextChange)}:{window:null})}}
function node(s,id){return s.nodes.find(n=>n.id===id)}
function edge(s,a,b){return s.map.edges.find(e=>e.from===a&&e.to===b||e.from===b&&e.to===a)}
export function neighbors(s,id){return s.map.edges.filter(e=>e.from===id||e.to===id).map(e=>e.from===id?e.to:e.from).sort()}
function record(s,event){s.events.push({tick:s.tick,...event})}
function accounting(s,owner){return s.ledger[ownerKey(owner)]}
function updateSupply(s,announce=true){
 const supplied=new Set();
 for(const owner of s.map.factions){
  const queue=s.nodes.filter(n=>n.owner===owner&&n.type==='core').map(n=>n.id);
  for(let at=0;at<queue.length;at++){
   const id=queue[at];if(supplied.has(id))continue;supplied.add(id);
   for(const dst of neighbors(s,id))if(node(s,dst).owner===owner&&!supplied.has(dst))queue.push(dst)
  }
 }
 for(const n of s.nodes){
  const before=n.connected;
  if(n.owner===null){n.connected=false;n.disconnectedSince=null;continue}
  n.connected=supplied.has(n.id);
  if(n.connected){if(announce&&!before&&n.disconnectedSince!==null)record(s,{kind:'reconnected',node:n.id,owner:n.owner});n.disconnectedSince=null}
  else if(n.disconnectedSince===null){n.disconnectedSince=s.tick;if(announce)record(s,{kind:before?'cut':'disconnected',node:n.id,owner:n.owner})}
 }
}
function updateObjective(s){
 if(s.map.objective.kind!=='hold')return;
 for(const owner of s.map.factions){
  const owns=s.map.objective.nodes.every(id=>node(s,id).owner===owner);
  if(owns&&s.holdSince[owner]===null)s.holdSince[owner]=s.tick;
  if(!owns)s.holdSince[owner]=null;
 }
}
function objectiveView(s){
 const o=s.map.objective;
 if(o.kind==='sequence')return {...clone(o),progress:clone(s.sequenceProgress)};
 if(o.kind==='circuit')return {...clone(o),scores:{...s.score},eligible:{...s.eligible},partial:{...s.partial}};
 if(o.kind==='commit')return {...clone(o),scores:{...s.score},...(o.siteGoals?{siteScores:clone(s.siteScores)}:{})};
 if(o.kind!=='hold')return {kind:'conquest'};
 return {kind:'hold',nodes:[...o.nodes],ticks:o.ticks,heldTicks:Object.fromEntries(s.map.factions.map(owner=>[owner,s.holdSince[owner]===null?0:Math.min(o.ticks,s.tick-s.holdSince[owner])]))}
}
export function init(map='tutorial',opts={}){
 const authored=typeof map==='string'?MAPS[map]:map;
 require(authored,'unknown map');const m=validateMap(clone(authored)),config=optionsFor(m,opts);require(m.objective.kind==='sequence','sequence map required');
 const ledger=Object.fromEntries(['neutral',...m.factions].map(o=>[o,{initial:0,generated:0,losses:0,sent:0,arrived:0,captures:0,objectiveWithdrawn:0}]));
 const nodes=m.nodes.map(n=>({...n,remainder:0,connected:false,disconnectedSince:null}));
 for(const n of nodes)ledger[ownerKey(n.owner)].initial+=n.units;
 const bots=Object.fromEntries(m.factions.map(o=>[o,config.ai[o]?{nextTick:AI_CONFIGS[config.ai[o].difficulty].interval,rng:hashSeed(config.seed,sorted(m.nodes.filter(n=>n.owner===o).map(n=>n.id)).join('|'))}:null]));
 const s={schema:SCHEMA,rules:RULES,map:m,config,tick:0,nextPacket:1,nodes,packets:[],bots,ledger,events:[],commands:[],holdSince:Object.fromEntries(m.factions.map(o=>[o,null])),result:null};
 s.score=Object.fromEntries(m.factions.map(o=>[o,0]));
 if(m.objective.kind==='commit'&&m.objective.siteGoals)s.siteScores=Object.fromEntries(m.factions.map(o=>[o,Object.fromEntries(m.objective.sites.map(id=>[id,0]))]));
 s.eligible=Object.fromEntries((m.objective.kind==='circuit'?m.objective.nodes:[]).map(id=>[id,null]));
 s.partial=Object.fromEntries(Object.keys(s.eligible).map(id=>[id,0]));
 s.sequenceProgress=Object.fromEntries(m.factions.map(o=>[o,{stageIndex:0,circuitScore:0,eligible:Object.fromEntries(m.objective.stages[0].nodes.map(id=>[id,false])),partial:Object.fromEntries(m.objective.stages[0].nodes.map(id=>[id,0])),commitScore:0,siteScores:Object.fromEntries(m.objective.stages[1].sites.map(id=>[id,0])),stageStartTick:0}]));
 updateSupply(s,false);syncCircuit(s);updateObjective(s);checkEnd(s);return s
}
function bad(reason){return {ok:false,reason}}
function syncCircuit(s){
 for(const [owner,p] of Object.entries(s.sequenceProgress))for(const id of s.map.objective.stages[0].nodes){
  const n=node(s,id),eligible=p.stageIndex===0&&n.owner===owner&&n.connected;
  if(p.eligible[id]!==eligible){p.eligible[id]=eligible;p.partial[id]=0}
 }
}
function accrueCircuit(s){
 for(const [owner,p] of Object.entries(s.sequenceProgress))if(p.stageIndex===0)
  for(const id of s.map.objective.stages[0].nodes)if(p.eligible[id]&&++p.partial[id]===20){
   p.partial[id]=0;p.circuitScore++;record(s,{kind:'circuit-point',node:id,owner,score:p.circuitScore});
  }
}
function advanceSequence(s){
 const [circuit,commit]=s.map.objective.stages;
 for(const owner of sorted(s.map.factions)){
  const p=s.sequenceProgress[owner],from=p.stageIndex;
  if(from===0&&p.circuitScore>=circuit.scoreGoal)p.stageIndex=1;
  else if(from===1&&commit.sites.every(id=>p.siteScores[id]===commit.siteGoals[id]))p.stageIndex=2;
  if(from!==p.stageIndex){
   p.stageStartTick=s.tick;
   record(s,{kind:'sequence-stage',owner,from,to:p.stageIndex});
  }
 }
 syncCircuit(s);
}
export function quoteCommit(s,owner,site,pct=50){
 if(!s||s.result)return bad('finished');
 const o=s.map.objective.stages[1],p=s.sequenceProgress[owner];
 if(!s.map.factions.includes(owner)||!PCTS.includes(pct)||!o.sites.includes(site)||p.stageIndex!==1)return bad('objective-owner-site-percent-stage');
 const n=node(s,site);if(n.owner!==owner||!n.connected)return bad('own-connected-vault-required');
 const remaining=o.siteGoals[site]-p.siteScores[site];
 const count=Math.min(Math.max(1,Math.floor(n.units*pct/100)),n.units-o.minGarrison,remaining);
 if(count<1)return bad('insufficient-reserve-or-goal-met');
 return {ok:true,owner,site,pct,count,stageIndex:1,stamp:JSON.stringify([s.tick,owner,site,pct,p.stageIndex,n.units,p.commitScore,p.siteScores[site],count])}
}
export function legalObjectiveOrders(s,owner){return s.map.objective.stages[1].sites.flatMap(site=>PCTS.map(p=>quoteCommit(s,owner,site,p)).filter(q=>q.ok))}
function executeCommit(s,c,origin){
 if(!c||c.type!=='commit'||!PCTS.includes(c.pct))return bad('command');
 const q=quoteCommit(s,c.owner,c.site,c.pct);if(!q.ok)return q;
 if(c.expectedStamp!==undefined&&c.expectedStamp!==q.stamp)return bad('stale-quote');
 node(s,q.site).units-=q.count;const p=s.sequenceProgress[q.owner];p.commitScore+=q.count;p.siteScores[q.site]+=q.count;accounting(s,q.owner).objectiveWithdrawn+=q.count;
 s.commands.push({tick:s.tick,origin,type:'commit',owner:q.owner,site:q.site,pct:q.pct});
 record(s,{kind:'commit',node:q.site,owner:q.owner,count:q.count,score:p.commitScore});return q
}
export function quoteTransfer(s,owner,source,target,pct=50){
 if(!s||s.result)return bad('finished');
 if(!s.map.factions.includes(owner)||!PCTS.includes(pct))return bad('owner-or-percent');
 const a=Array.isArray(source)?source:[source],dest=node(s,target);
 if(!dest||!a.length||a.length>16||!a.every(idok)||new Set(a).size!==a.length)return bad('source-or-target');
 const transfers=[];
 for(const id of sorted(a)){
  const src=node(s,id),link=edge(s,id,target);
  if(!src||src.owner!==owner||src.units<=0||id===target||!link)return bad('unreachable-or-empty');
  const count=Math.max(1,Math.floor(src.units*pct/100)),eta=etaFor(s,src.type,owner,link,s.tick);
  transfers.push({source:id,target,edgeId:link.id,count,eta,departTick:s.tick,arrivalTick:s.tick+eta})
 }
 const total=transfers.reduce((n,t)=>n+t.count,0),eta=Math.max(...transfers.map(t=>t.eta));
 // Includes tick+actual available units so an optional stale UI quote can't silently spend a new amount.
 const stamp=JSON.stringify([s.tick,owner,target,pct,...transfers.map(t=>[t.source,node(s,t.source).units,t.edgeId,t.eta])]);
 return {ok:true,owner,source:Array.isArray(source)?sorted(a):source,target,pct,transfers,total,count:total,eta,arrivalTick:s.tick+eta,stamp}
}
export function legalOrders(s,owner){
 if(s.result||!s.map.factions.includes(owner))return [];
 const out=[];
 for(const n of s.nodes)if(n.owner===owner&&n.units>0)for(const target of neighbors(s,n.id))for(const pct of PCTS){
  const q=quoteTransfer(s,owner,n.id,target,pct);if(q.ok)out.push(q)
 }
 return out
}
function executeTransfer(s,c,origin){
 if(!c||c.type!=='transfer')return bad('command');
 const q=quoteTransfer(s,c.owner,c.source,c.target,c.pct===undefined?50:c.pct);
 if(!q.ok)return q;
 if(c.expectedStamp!==undefined&&c.expectedStamp!==q.stamp)return bad('stale-quote');
 for(const t of q.transfers){
  const src=node(s,t.source);src.units-=t.count;
  s.packets.push({id:s.nextPacket++,owner:q.owner,source:t.source,target:t.target,edgeId:t.edgeId,count:t.count,departTick:s.tick,arrivalTick:t.arrivalTick});
  accounting(s,q.owner).sent+=t.count;
 }
 s.commands.push({tick:s.tick,origin,type:'transfer',owner:q.owner,source:q.source,target:q.target,pct:q.pct});
 return q
}
export function submit(s,command){
 if(command?.type==='commit')return executeCommit(s,command,'player');
 if(command?.type!=='surrender')return executeTransfer(s,command,'player');
 if(!s||s.result||!s.config.allowEliminatedSurrender||command.owner!==s.map.player||hasForces(s,command.owner))return bad('surrender-unavailable');
 s.commands.push({tick:s.tick,origin:'player',type:'surrender',owner:command.owner});
 checkEnd(s);return {ok:true};
}
function produce(s){
 for(const n of s.nodes){
  if(n.owner===null)continue;
  const {rate,cap}=stats(s,n);
  if(n.units>=cap){n.remainder=0;continue}
  // milli-units/sec * percent over integral tick interval, no float arithmetic.
  n.remainder+=rate*growthPercent(s,n);
  const add=Math.min(cap-n.units,Math.floor(n.remainder/DENOM));
  if(add){n.units+=add;accounting(s,n.owner).generated+=add;n.remainder-=add*DENOM}
  if(n.units>=cap)n.remainder=0;
 }
}
function lose(s,owner,n){require(int(n,0,MAX_LIVE_UNITS),'invalid combat count');accounting(s,owner).losses+=n}
function resolve(s,dest,arrivals){
 const old=dest.owner;
 const by=new Map();
 for(const p of arrivals){by.set(p.owner,(by.get(p.owner)??0)+p.count);accounting(s,p.owner).arrived+=p.count}
 if(old!==null){dest.units+=by.get(old)??0;by.delete(old)}
 const attackers=[...by.entries()],total=attackers.reduce((n,[,v])=>n+v,0);
 if(!total)return;
 // Opposing hostile factions cancel independently of faction ID or arrival order.
 const viable=attackers.find(([,v])=>v>total-v);
 if(!viable){for(const [o,v]of attackers)lose(s,o,v);record(s,{kind:'clash',node:dest.id,attackers:Object.fromEntries(attackers),survivor:null});return}
 const [attacker,mass]=viable,surviving=mass-(total-mass);
 for(const [o,v]of attackers)lose(s,o,o===attacker?v-surviving:v);
 let defense=stats(s,dest).defense;
 if(old===null)defense=neutralCoefficient(s,attacker,defense);
 const cost=Math.ceil(dest.units*defense/1000);
 if(surviving>cost){
  lose(s,old,dest.units);lose(s,attacker,cost);
  dest.owner=attacker;dest.units=surviving-cost;dest.remainder=0;dest.connected=false;dest.disconnectedSince=null;
  accounting(s,attacker).captures++;
  record(s,{kind:'capture',node:dest.id,from:old,to:attacker,remaining:dest.units})
 }else{
  lose(s,attacker,surviving);
  const loss=surviving===cost?dest.units:Math.min(dest.units,Math.floor(surviving*1000/defense));
  lose(s,old,loss);dest.units-=loss;
  record(s,{kind:'defend',node:dest.id,owner:old,attacker,defendersLost:loss,remaining:dest.units})
 }
}
function arrive(s){
 const now=s.packets.filter(p=>p.arrivalTick===s.tick);if(!now.length)return;
 s.packets=s.packets.filter(p=>p.arrivalTick!==s.tick);
 const targets=sorted(new Set(now.map(p=>p.target)));
 for(const id of targets)resolve(s,node(s,id),now.filter(p=>p.target===id));
 updateSupply(s);syncCircuit(s);updateObjective(s);
}
// Empty owned sites can grow, and a surviving fleet can recapture a site.
export function hasForces(s,owner){return s.nodes.some(n=>n.owner===owner)||s.packets.some(p=>p.owner===owner)}
function checkEnd(s){
 const factions=s.map.factions.filter(o=>hasForces(s,o));
 const hold=s.map.objective.kind==='hold';
 const holding=hold?s.map.factions.find(o=>s.holdSince[o]!==null&&s.tick-s.holdSince[o]>=s.map.objective.ticks):undefined;
 const scored=s.map.factions.filter(o=>s.sequenceProgress[o].stageIndex===2);
 const tie=scored.length>1,winner=scored.length===1?scored[0]:holding??(!hold&&!tie&&factions.length===1?factions[0]:null);
 // A human may explicitly surrender after irreversible loss or continue
 // watching. Never assign a rival a victory that has not actually occurred.
 const last=s.commands.at(-1);
 const eliminated=s.config.allowEliminatedSurrender&&!factions.includes(s.map.player)&&last?.type==='surrender'&&last.owner===s.map.player&&last.origin==='player'&&last.tick===s.tick;
 if(winner||tie||factions.length===0||eliminated||s.tick>=s.config.maxTicks){
  s.result={winner,reason:tie?'draw-score':scored.length===1?s.map.objective.kind:holding?'hold':winner?'conquest':factions.length===0?'draw-empty':eliminated?'eliminated':'time-limit',tick:s.tick};
  record(s,{kind:'end',...s.result})
 }
}
function runBots(s){
 // Canonical faction ID order; their choices on a tick are independent until submissions.
 const actions=[];
 for(const owner of sorted(s.map.factions)){
  const bot=s.bots[owner];if(!bot||s.tick<bot.nextTick)continue;
  const cfg=s.config.ai[owner],stage=s.sequenceProgress[owner].stageIndex,projected={...s,map:{...s.map,objective:s.map.objective.stages[stage]},score:Object.fromEntries(s.map.factions.map(o=>[o,stage===0?s.sequenceProgress[o].circuitScore:s.sequenceProgress[o].commitScore])),siteScores:Object.fromEntries(s.map.factions.map(o=>[o,s.sequenceProgress[o].siteScores]))},result=chooseAI(projected,owner,cfg,bot.rng,{quoteTransfer:(_,...args)=>quoteTransfer(s,...args),quoteCommit:(_,...args)=>quoteCommit(s,...args),neighbors,node,stats,growthPercent});
  bot.rng=result.rng;bot.nextTick=s.tick+result.interval;
  if(result.command)actions.push(result.command)
 }
 for(const c of actions)c.type==='commit'?executeCommit(s,c,'ai'):executeTransfer(s,c,'ai')
}
export function step(s,ticks=1){
 require(int(ticks,0,72000),'invalid ticks');
 for(let n=0;n<ticks&&!s.result;n++){
  // Accrue the elapsed interval [tick,tick+1), then apply simultaneous
  // arrivals at its endpoint. At D+100 the status is isolated but all
  // 100 elapsed intervals have full rate; the next interval is reduced.
  produce(s);s.tick++;accrueCircuit(s);arrive(s);advanceSequence(s);
  for(const x of s.nodes)if(x.owner!==null&&!x.connected&&s.tick-x.disconnectedSince===grace(s,x.owner))record(s,{kind:'isolated',node:x.id,owner:x.owner});
  checkEnd(s);if(!s.result)runBots(s);
 }
 return s
}
export function view(s){
 return {tick:s.tick,seconds:s.tick/HZ,mapId:s.map.id,title:s.map.title,factions:[...s.map.factions],player:s.map.player,
  difficulty:s.config.difficulty,supplyPercent:s.config.supplyPercent,doctrines:clone(s.config.doctrines),loadoutEffects:Object.fromEntries(s.map.factions.map(o=>[o,loadoutEffects(s.config.doctrines[o])])),objective:objectiveView(s),
  nodes:s.nodes.map(n=>({...n,...stats(s,n),supply:supplyStatus(s,n),growthPercent:growthPercent(s,n),
   graceLeft:n.disconnectedSince===null?0:Math.max(0,grace(s,n.owner)-(s.tick-n.disconnectedSince))})),
  edges:s.map.edges.map(e=>({...clone(e),...(e.window?{currentWindow:windowState(e,s.tick)}:{})})),packets:s.packets.map(p=>({...p,elapsed:s.tick-p.departTick,travelTicks:p.arrivalTick-p.departTick})),result:s.result?{...s.result}:null}
}
export function endReport(s){
 const by=Object.fromEntries(Object.entries(s.ledger).map(([o,v])=>{
  const garrison=s.nodes.filter(n=>ownerKey(n.owner)===o).reduce((a,n)=>a+n.units,0),inTransit=s.packets.filter(p=>p.owner===o).reduce((a,p)=>a+p.count,0);
  return [o,{...v,garrison,inTransit,nodes:s.nodes.filter(n=>ownerKey(n.owner)===o).length,conserved:v.initial+v.generated-v.losses-v.objectiveWithdrawn===garrison+inTransit}]
 }));
 return {tick:s.tick,result:s.result?{...s.result}:null,objective:objectiveView(s),by,events:clone(s.events),conserved:Object.values(by).every(x=>x.conserved)}
}
export function serialize(s){return JSON.stringify(s)}
export function restore(input){
 try{
  const s=typeof input==='string'?JSON.parse(input):clone(input);
  require(s?.schema===SCHEMA&&s.rules===RULES,'unsupported schema');
  validateMap(s.map);require(JSON.stringify(optionsFor(s.map,s.config))===JSON.stringify(s.config),'bad options');
  require(int(s.tick,0,s.config.maxTicks)&&int(s.nextPacket,1)&&Array.isArray(s.nodes)&&s.nodes.length===s.map.nodes.length&&Array.isArray(s.packets)&&Array.isArray(s.commands)&&Array.isArray(s.events),'bad state');
  const bound=liveBound(s.map,s.tick);
  for(const [i,n]of s.nodes.entries()){
   const a=s.map.nodes[i];require(n.id===a.id&&n.type===a.type&&n.x===a.x&&n.y===a.y&&canOwn(s,n.owner)&&int(n.units,0,bound)&&int(n.remainder,0,DENOM-1)&&typeof n.connected==='boolean','bad node');
   require(n.owner===null?!n.connected&&n.disconnectedSince===null&&n.remainder===0:n.connected?n.disconnectedSince===null:int(n.disconnectedSince,0,s.tick),'bad supply');
  }
  const ids=new Set();
  for(const p of s.packets){const e=edge(s,p.source,p.target),from=node(s,p.source);require(int(p.id,1,s.nextPacket-1)&&!ids.has(p.id)&&s.map.factions.includes(p.owner)&&e?.id===p.edgeId&&int(p.count,1,bound)&&int(p.departTick,0,s.tick)&&int(p.arrivalTick,s.tick+1)&&p.arrivalTick-p.departTick===etaFor(s,from.type,p.owner,e,p.departTick),'bad packet');ids.add(p.id)}
  const probe=clone(s);updateSupply(probe,false);require(probe.nodes.every((n,i)=>n.connected===s.nodes[i].connected&&n.disconnectedSince===s.nodes[i].disconnectedSince),'supply graph mismatch');
  for(const o of ['neutral',...s.map.factions]){const l=s.ledger[o];require(l&&['initial','generated','losses','sent','arrived','captures','objectiveWithdrawn'].every(k=>int(l[k],0)),'bad ledger');require(l.initial===s.map.nodes.filter(n=>ownerKey(n.owner)===o).reduce((a,n)=>a+n.units,0),'initial ledger mismatch')}
  for(const o of s.map.factions){const b=s.bots[o];require(s.config.ai[o]?b&&int(b.nextTick,1)&&int(b.rng,1,0xffffffff):b===null,'bad bot')}
  require(s.commands.every((c,i)=>int(c.tick,0,s.tick)&&(!i||c.tick>=s.commands[i-1].tick)&&['ai','player'].includes(c.origin)&&s.map.factions.includes(c.owner)&&((c.type==='transfer'||c.type==='commit')&&PCTS.includes(c.pct)||c.type==='surrender'&&s.config.allowEliminatedSurrender&&c.origin==='player'&&c.owner===s.map.player&&i===s.commands.length-1&&c.tick===s.tick&&s.result?.reason==='eliminated'&&Object.keys(c).length===4)),'bad command log');
  require(s.events.every((e,i)=>int(e.tick,0,s.tick)&&(!i||e.tick>=s.events[i-1].tick)),'bad event log');
  require(endReport(s).conserved,'unit conservation');
  for(const owner of s.map.factions){const owns=s.map.objective.kind==='hold'&&s.map.objective.nodes.every(id=>node(s,id).owner===owner);require(owns?int(s.holdSince?.[owner],0,s.tick):s.holdSince?.[owner]===null,'bad hold timer')} if(s.result)require(s.result.tick===s.tick&&['conquest','hold','sequence','draw-score','draw-empty','time-limit','eliminated'].includes(s.result.reason)&&(s.result.winner===null||s.map.factions.includes(s.result.winner)),'bad result');
  else require(s.tick<s.config.maxTicks,'unfinished expired game'); const resultProbe=clone(s);resultProbe.result=null;checkEnd(resultProbe);if(!(s.map.objective.kind==='commit'&&!s.result))require(JSON.stringify(resultProbe.result)===JSON.stringify(s.result),'result inconsistent with actual objective');
  require(verifyReplay(s),'replay mismatch');return s
 }catch{return null}
}
export function replay(s){
 const t=init(s.map,s.config);
 for(const c of s.commands.filter(c=>c.origin==='player')){
  if(c.tick<t.tick||t.result)throw Error('invalid replay timeline');
  step(t,c.tick-t.tick);if(!submit(t,c).ok)throw Error('replay rejected command');
 }
 step(t,s.tick-t.tick);
 return t
}
export {MAPS,ROLE_STATS,stats as nodeStats,supplyStatus};

const verifyReplay=createVerifiedReplay({init,step,submit});
