import {init,quoteTransfer,edgePreview,step,submit,restore,serialize,endReport} from './src/expedition-battle.mjs';
const freeze=o=>{
 if(o&&typeof o==='object'){for(const v of Object.values(o))freeze(v);Object.freeze(o);}
 return o;
};
export function createTimedDispatchCertifier({map:inputMap,routes:inputRoutes,ledgerId,rankedOptions:inputOptions={}}){
 const map=freeze(structuredClone(inputMap)),routes=freeze(structuredClone(inputRoutes)), options=freeze(structuredClone(inputOptions)),teal=map.player;
 init(map); // Actual role/edge/objective schema.
 if(map.objective.kind!=='circuit'||!map.objective.nodes.includes(ledgerId)||Object.keys(routes).length<2||Object.hasOwn(routes,ledgerId))throw TypeError('invalid timed dispatch prerequisites');
 for(const [target,source] of Object.entries(routes)){
  if(!map.objective.nodes.includes(target)||!map.edges.some(e=>e.window&&((e.from===source&&e.to===target)||(e.to===source&&e.from===target))))throw TypeError('dispatch route not a marked timed edge');
 }
return function certifyDispatch(input,requestedRoute=null){
 if(requestedRoute!==null&&!Object.hasOwn(routes,requestedRoute))return {pass:false,reason:'unknown-lane'};
 const s=restore(input);
 if(!s||JSON.stringify(s.map)!==JSON.stringify(map))return {pass:false,reason:'invalid-dispatch'};
 const expected=init(map,{seed:s.config.seed,...options,difficulty:s.config.difficulty,allowEliminatedSurrender:true}).config;
 if(JSON.stringify(expected)!==JSON.stringify(s.config)||s.commands.some(c=>c.origin==='player'&&c.owner!==teal))return {pass:false,reason:'noncanonical-dispatch-options'};
 if(s.result?.winner!==teal||s.result.reason!=='circuit')return {pass:false,reason:'circuit-victory-required'};
 const report=endReport(s);
 if(!report.conserved)return {pass:false,reason:'nonconserved'};
 // Restore verified canonical state. Rebuild real quoted departure and arrival
 // ticks to correlate actual current-window courier packets with capture events.
 const t=init(s.map,s.config),dispatches=[];
 for(const cmd of s.commands.filter(c=>c.origin==='player')){
  step(t,cmd.tick-t.tick);
  if(cmd.type==='transfer'&&Object.hasOwn(routes,cmd.target)){
   const q=quoteTransfer(t,cmd.owner,cmd.source,cmd.target,cmd.pct),source=routes[cmd.target];
   if(q.ok){
    const p=q.transfers.find(p=>p.source===source);
    if(p&&edgePreview(t,source,cmd.target)?.window?.fast)dispatches.push({lane:cmd.target,depart:p.departTick,arrival:p.arrivalTick,paid:p.count});
   }
  }
  if(!submit(t,cmd).ok)return {pass:false,reason:'dispatch-replay-rejected-player-order'};
 }
 step(t,s.tick-t.tick);
 if(serialize(t)!==serialize(s))return {pass:false,reason:'dispatch-replay-drift'};
 const mastery=[];
 for(const d of dispatches){
  if(requestedRoute&&d.lane!==requestedRoute)continue;
  const capture=report.events.find(e=>e.kind==='capture'&&e.to===teal&&e.node===d.lane&&e.tick===d.arrival);
  const signal=report.events.find(e=>e.kind==='circuit-point'&&e.owner===teal&&e.node===d.lane&&e.tick>d.arrival);
  const ledger=report.events.find(e=>e.kind==='circuit-point'&&e.owner===teal&&e.node===ledgerId&&e.tick>d.arrival);
  if(capture&&signal&&ledger)mastery.push({...d,connectedPointAt:signal.tick,ledgerPointAt:ledger.tick});
 }
 return {pass:mastery.length>0,mastery,reason:mastery.length?'qualified':'no-fast-capture-and-both-signals'};
};
}


