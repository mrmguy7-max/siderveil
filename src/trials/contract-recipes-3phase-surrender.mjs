import {scenarios} from './contract-scenarios-3phase.mjs';
import {createExpeditionSeries} from './src/expedition-series-trial-surrender.mjs';
const find=id=>scenarios.find(x=>x.map.id===id);
export const recipes=[
 {id:'signal-and-reserve',title:'Signal and Reserve',unlock:{clearedOperationOrdinal:1,slot:1},phases:[
  {id:'drowned-signal',goal:'Reconnect the drowned relay, earn signal from it, and win by Circuit score.'},
  {id:'last-reserve',goal:'Fund all 62 at the connected Reserve, observing its 16-unit floor. Conquest alone does not count.'},
  {id:'counterseal',goal:'Capture and continuously hold the opposing command seat and the seal together.'}
 ]},
 {id:'toll-and-writ',title:'The Toll and the Writ',unlock:{clearedOperationOrdinal:1,slot:2},phases:[
  {id:'copper-toll',goal:'Actually pay 22 into the near Vault and 48 into the far Vault; one cannot offset the other.'},
  {id:'commons-writ',map:'crossing-writ',goal:'Hold both crossings and keep both starting cores in your ownership at completion.'},
  {id:'market-pulse',goal:'Cut copper relay supply at least once before winning on Circuit score.'}
 ]},
 {id:'the-second-signal',title:'The Second Signal',unlock:{clearedOperationOrdinal:2,slot:1},phases:[
  {id:'three-claims',goal:'Take both marked claims and hold them together against the two rival crews.'},
  {id:'relay-judgment',goal:'Win by Circuit scoring with points from at least two different marked relays.'},
  {id:'commons-escrow',goal:'Pay all 55 into either North or South. Your first deposit locks your payment route.'}
 ]},
];
const phaseMap=x=>x.map??x.id;
export const model=createExpeditionSeries({maps:scenarios.map(x=>x.map),operations:recipes.map(c=>({
 ...c,revision:1,fronts:c.phases.map(phaseMap),rivals:c.phases.map(x=>Object.fromEntries(find(phaseMap(x)).map.factions.slice(1).map((id,i)=>[id,{doctrine:'basic',policy:i?'cut':'expansion'}])))
}))});
export function receiptMastery(receipt,player='teal'){
 if(!receipt)return {pass:false,fail:'missing-receipt'};
 const {frontId:id,report:r,result}=receipt;
 if(!r.conserved||result.winner!==player)return {pass:false,fail:'battle-or-conservation'};
 const ev=r.events.filter(e=>e.owner===player);
 const must=({kind,count})=>r.objective.kind===kind&&result.reason===kind&&(!count||r.by[player].objectiveWithdrawn===count);
 if(id==='drowned-signal'){
  const lit=ev.find(e=>e.kind==='reconnected'&&e.node==='drowned'), score=ev.find(e=>e.kind==='circuit-point'&&e.node==='drowned'&&lit&&e.tick>=lit.tick);
  return {pass:!!(must({kind:'circuit'})&&score),reconnectAt:lit?.tick??null,firstPointAt:score?.tick??null};
 }
 if(id==='last-reserve')return {pass:must({kind:'commit',count:62}),paid:r.by[player].objectiveWithdrawn};
 if(id==='copper-toll'){
  const paid=Object.fromEntries(['small','large'].map(id=>[id,ev.filter(e=>e.kind==='commit'&&e.node===id).reduce((s,e)=>s+e.count,0)]));
  return {pass:must({kind:'commit',count:70})&&paid.small===22&&paid.large===48,paid};
 }
 if(id==='crossing-writ'){
  const ownedRoots=JSON.parse(receipt.battle).nodes.filter(n=>['west','south'].includes(n.id)&&n.owner===player).map(n=>n.id);
  return {pass:must({kind:'hold'})&&ownedRoots.length===2,ownedRoots};
 }
 if(id==='counterseal')return {pass:must({kind:'hold'}),held:r.objective.heldTicks[player]};
 if(id==='market-pulse'){
  const cut=r.events.find(e=>e.kind==='cut'&&e.node==='theirs'&&e.owner==='copper');
  return {pass:!!(must({kind:'circuit'})&&cut),cutAt:cut?.tick??null};
 }
 if(id==='commons-escrow'){
  const paid=Object.fromEntries(['north','south'].map(id=>[id,ev.filter(e=>e.kind==='commit'&&e.node===id).reduce((s,e)=>s+e.count,0)]));
  return {pass:must({kind:'commit',count:55})&&(paid.north===55)!==(paid.south===55),paid};
 }
 if(id==='three-claims')return {pass:must({kind:'hold'}),held:r.objective.heldTicks[player]};
 if(id==='relay-judgment'){
  const contributing=[...new Set(ev.filter(e=>e.kind==='circuit-point').map(e=>e.node))];
  return {pass:must({kind:'circuit'})&&contributing.length>=2,contributing};
 }
 return {pass:false,fail:'unregistered-phase'};
}
// Verifiable signature is derived from canonical operations; event lists
// supplied by consumers are never trusted. Unlock is display metadata only
// until an exact content registry can supply stable released operation IDs.
export function qualifyComplete(input){
 const s=model.restoreOperation(input);
 if(!s||s.phase!=='complete'||!recipes.some(x=>x.id===s.id))return {pass:false,fail:'no-verified-completion'};
 const phases=s.receipts.map(r=>receiptMastery(r));
 return {pass:phases.every(x=>x.pass),phases};
}
export function escrowRoute(s){
 if(s.front.map.id!=='commons-escrow')return null;
 const player=s.front.map.player;
 return s.front.events.find(e=>e.kind==='commit'&&e.owner===player)?.node??null;
}
export function quoteContractCommit(s,owner,site,pct){
 const route=escrowRoute(s);
 if(route&&owner===s.front.map.player&&site!==route)return {ok:false,reason:'contract-payment-route-locked'};
 return model.quoteObjectiveOrder(s,owner,site,pct);
}
export function submitContract(s,c){
 if(c.type==='commit'){
  const q=quoteContractCommit(s,c.owner,c.site,c.pct);
  if(!q.ok)return q;
 }
 return model.submit(s,c);
}


