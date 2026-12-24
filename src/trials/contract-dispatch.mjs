import {init,quoteTransfer,edgePreview,step,submit,restore,serialize,endReport} from './src/expedition-battle.mjs';
const teal='teal',copper='copper',N=null;
const n=(id,type,x,y,owner,units)=>({id,type,x,y,owner,units});
const e=(from,to,ticks,window)=>({id:[from,to].sort().join('-'),from,to,ticks,...(window?{window}:{})});
export const dispatchMap={
 id:'slipstream-dispatch',title:'Slipstream Dispatch',player:teal,factions:[teal,copper],
 objective:{kind:'circuit',nodes:['north','south','ledger'],scoreGoal:66,periodTicks:20},
 nodes:[
  n('home','core',57,500,teal,27),n('lamp','forge',237,130,teal,13),n('wheel','forge',237,865,teal,13),
  n('approach','relay',250,500,teal,8),n('north','relay',515,135,N,14),n('south','relay',515,865,N,13),
  n('ledger','relay',510,500,copper,14),n('viaduct','forge',760,130,copper,10),n('haven','bastion',760,865,copper,10),
  n('seat','core',944,500,copper,28),
 ],
 edges:[
  e('home','lamp',54),e('home','wheel',53),e('home','approach',47),
  e('lamp','north',105,{period:260,fastDuration:80,offset:39,fastTicks:30}),
  e('wheel','south',105,{period:260,fastDuration:80,offset:127,fastTicks:30}),
  e('approach','ledger',57),e('north','ledger',60),e('south','ledger',61),
  e('north','viaduct',58),e('south','haven',60),e('ledger','viaduct',76),
  e('viaduct','seat',58),e('haven','seat',57),
 ],
};
export const dispatchRoutes={north:'lamp',south:'wheel'};
export function certifyDispatch(input,requestedRoute=null){
 if(requestedRoute!==null&&!Object.hasOwn(dispatchRoutes,requestedRoute))return {pass:false,reason:'unknown-lane'};
 const s=restore(input);
 if(!s||JSON.stringify(s.map)!==JSON.stringify(dispatchMap))return {pass:false,reason:'invalid-dispatch'};
 const expected=init(dispatchMap,{seed:s.config.seed,difficulty:s.config.difficulty}).config;
 if(JSON.stringify(expected)!==JSON.stringify(s.config)||s.commands.some(c=>c.origin==='player'&&c.owner!==teal))return {pass:false,reason:'noncanonical-dispatch-options'};
 if(s.result?.winner!==teal||s.result.reason!=='circuit')return {pass:false,reason:'circuit-victory-required'};
 const report=endReport(s);
 if(!report.conserved)return {pass:false,reason:'nonconserved'};
 // Restore verified canonical state. Rebuild real quoted departure and arrival
 // ticks to correlate actual current-window courier packets with capture events.
 const t=init(s.map,s.config),dispatches=[];
 for(const cmd of s.commands.filter(c=>c.origin==='player')){
  step(t,cmd.tick-t.tick);
  if(cmd.type==='transfer'&&Object.hasOwn(dispatchRoutes,cmd.target)){
   const q=quoteTransfer(t,cmd.owner,cmd.source,cmd.target,cmd.pct),source=dispatchRoutes[cmd.target];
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
  const ledger=report.events.find(e=>e.kind==='circuit-point'&&e.owner===teal&&e.node==='ledger'&&e.tick>d.arrival);
  if(capture&&signal&&ledger)mastery.push({...d,connectedPointAt:signal.tick,ledgerPointAt:ledger.tick});
 }
 return {pass:mastery.length>0,mastery,reason:mastery.length?'qualified':'no-fast-capture-and-both-signals'};
}

