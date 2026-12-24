// Rank evidence is derived only from accepted player commands and canonical core ticks.
// The tracker has no effect on battle rules, AI, production or movement.
import {initForRules,step,quoteTransfer,submit,serialize,endReport,view} from './ordinary-battle-engine.mjs';
const roles=['core','forge','relay','bastion','vault'];
const unique=(list,value)=>{if(!list.includes(value))list.push(value);};
export function makeRewardTrace(state){
 const owner=state.map.player;
 const t={version:1,mapId:state.map.id,owner,tick:state.tick,commands:0,peak:Object.fromEntries(roles.map(r=>[r,0])),reinforcedIds:[],goalsReinforcedIds:[],rolesSent:[],fastEdges:[],fastSends:0,
  roots:state.nodes.filter(n=>n.owner===owner&&n.type==='core').map(n=>n.id),initialDisconnectedIds:state.nodes.filter(n=>n.owner===owner&&!n.connected).map(n=>n.id)};
 observeRewardTick(t,state);return t;
}
export function observeRewardTick(t,state){
 if(t.mapId!==state.map.id||t.owner!==state.map.player)throw Error('Reward trace belongs to another match.');
 for(const n of state.nodes)if(n.owner===t.owner&&Object.hasOwn(t.peak,n.type))t.peak[n.type]=Math.max(t.peak[n.type],n.units);
 t.tick=state.tick;
}
// Capture prospective context before submit; commit trace only after model says ok.
export function dispatchEvidence(state,quote){
 if(!quote?.ok)return null;
 const owner=state.map.player,target=state.nodes.find(n=>n.id===quote.target);
 return {owner,target:quote.target,reinforced:target?.owner===owner,goal:state.map.objective.nodes?.includes(quote.target)||false,
  roles:quote.transfers.map(x=>state.nodes.find(n=>n.id===x.source)?.type).filter(Boolean),
  fast:quote.transfers.map(x=>state.map.edges.find(e=>e.id===x.edgeId)).filter(e=>e?.window&&(state.tick+e.window.offset)%e.window.period<e.window.fastDuration).map(e=>e.id)};
}
export function observeRewardDispatch(t,evidence,accepted,state){
 if(!accepted?.ok||!evidence||evidence.owner!==t.owner)return false;
 t.commands++;if(evidence.reinforced){unique(t.reinforcedIds,evidence.target);if(evidence.goal)unique(t.goalsReinforcedIds,evidence.target);}
 for(const r of evidence.roles)unique(t.rolesSent,r);
 for(const id of evidence.fast){t.fastSends++;unique(t.fastEdges,id);}
 observeRewardTick(t,state);return true;
}
export function rebuildRewardTrace(saved){
 const s=initForRules(saved.rules,saved.map,saved.config),t=makeRewardTrace(s), commands=saved.commands.filter(c=>c.origin==='player');
 const advance=target=>{while(s.tick<target&&!s.result){step(s,1);observeRewardTick(t,s);}if(s.tick!==target)throw Error('Reward trace ended early.');};
 for(const c of commands){advance(c.tick);if(s.result)throw Error('Reward trace received command after result.');if(c.type==='surrender'){if(!submit(s,c).ok)throw Error('Reward replay rejected surrender.');continue;}const q=quoteTransfer(s,c.owner,c.source,c.target,c.pct), e=dispatchEvidence(s,q), accepted=submit(s,{...c,expectedStamp:q.stamp});if(!observeRewardDispatch(t,e,accepted,s))throw Error('Reward replay rejected saved command.');}
 advance(saved.tick);
 if(serialize(s)!==serialize(saved))throw Error('Reward history does not match actual model state.');
 return t;
}
export function rewardFacts(state,t){
 if(t.tick!==state.tick||t.commands!==state.commands.filter(c=>c.origin==='player'&&c.type==='transfer').length||t.owner!==state.map.player||t.mapId!==state.map.id)throw Error('Reward trace does not match battle.');
 const owner=t.owner,r=endReport(state),row=r.by[owner],owned=state.nodes.filter(n=>n.owner===owner),captures=state.events.filter(e=>e.kind==='capture'&&e.to===owner),get=id=>state.nodes.find(n=>n.id===id),rootIds=t.roots;
 return {map:state.map.id,difficulty:state.config.difficulty,winner:state.result?.winner,won:state.result?.winner===owner,reason:state.result?.reason,seat:owner,
  remainingForce:row.garrison+row.inTransit,initialForce:row.initial,generatedForce:row.generated,lostForce:row.losses,remainingFraction:(row.garrison+row.inTransit)/Math.max(1,row.initial+row.generated),
  controlledIds:owned.map(n=>n.id),capturedIds:[...new Set(captures.map(e=>e.node))],capturedFrom:[...new Set(captures.map(e=>e.from).filter(Boolean))],
  cuts:state.events.filter(e=>e.kind==='cut'&&e.owner!==owner).length,reconnects:state.events.filter(e=>e.kind==='reconnected'&&e.owner===owner).length,
  isolated:state.events.filter(e=>e.kind==='isolated'&&e.owner===owner).length,initialIsolatedEvents:state.events.filter(e=>e.kind==='isolated'&&e.owner===owner&&t.initialDisconnectedIds.includes(e.node)).length,
  keptRoots:rootIds.every(id=>get(id)?.owner===owner),restoredStart:t.initialDisconnectedIds.every(id=>get(id)?.owner===owner&&get(id)?.connected),
  peak:{...t.peak},reinforcedCount:t.reinforcedIds.length,goalsReinforced:t.goalsReinforcedIds.length,rolesSent:[...t.rolesSent],fastSends:t.fastSends,fastEdges:[...t.fastEdges]};
}
