import {init,view,step,quoteCommit,submit,serialize,restore,endReport} from './src/expedition-battle.mjs';
const teal='teal',copper='copper',N=null;
const n=(id,type,x,y,owner,units)=>({id,type,x,y,owner,units});
const e=(from,to,ticks,window)=>({id:[from,to].sort().join('-'),from,to,ticks,...(window?{window}:{})});
const passMap={
 id:'harbor-relief',title:'Harbor Relief',player:teal,factions:[teal,copper],
 objective:{kind:'commit',sites:['project'],scoreGoal:62,minGarrison:12},
 nodes:[
  n('home','core',53,560,teal,28),n('ridge','relay',223,130,teal,13),n('lower','forge',233,870,teal,12),
  n('middle','bastion',277,465,N,10),n('crest','bastion',509,120,N,9),n('wharf','forge',515,925,copper,13),
  n('project','vault',559,510,N,16),n('foundry','forge',751,205,copper,8),n('dyke','bastion',815,832,copper,9),
  n('seat','core',945,400,copper,26),
 ],
 edges:[
  e('home','ridge',56),e('home','lower',54),e('home','middle',58),e('ridge','project',51),e('ridge','crest',50),
  e('lower','wharf',86,{period:240,fastDuration:80,offset:35,fastTicks:40}),
  e('middle','project',53),e('crest','project',57),e('crest','foundry',60),e('wharf','project',74),
  e('wharf','dyke',70),e('dyke','project',73),e('foundry','seat',55),e('dyke','seat',59),
 ],
};
export {passMap};
const rules='siderveil-harbor-relief-trial-r2';
export const deliveryGoals={ridge:12,wharf:18};
export function initRelief({difficulty,seed}={}){
 const opts={...(difficulty===undefined?{}:{difficulty}),...(seed===undefined?{}:{seed})};
 return {rules,battle:init(passMap,{...opts,allowEliminatedSurrender:true}),delivery:{ridge:0,wharf:0},receipts:[]};
}
const open=s=>Object.keys(deliveryGoals).every(k=>s.delivery[k]>=deliveryGoals[k]);
const project=s=>s.battle.nodes.find(n=>n.id==='project');
export function reliefStep(s,dt=1){
 if(!Number.isInteger(dt)||dt<0||dt>18000)throw TypeError('invalid relief step');
 for(let i=0;i<dt&&!s.battle.result;i++){
  const v=project(s),tick=s.battle.tick+1;
  const inbound=v.owner===teal&&v.connected?s.battle.packets.filter(p=>p.arrivalTick===tick&&p.target==='project'&&p.owner===teal&&Object.hasOwn(deliveryGoals,p.source)):[];
  step(s.battle,1);
  if(inbound.length&&project(s).owner===teal&&project(s).connected)for(const p of inbound){
   s.delivery[p.source]+=p.count;
   s.receipts.push({tick,source:p.source,count:p.count,packet:p.id});
  }
 }
 return s;
}
export function reliefView(s){
 return {...view(s.battle),relief:{open:open(s),received:{...s.delivery},goals:{...deliveryGoals}}};
}
export function reliefQuote(s,owner,site,pct){
 if(owner!==teal)return {ok:false,reason:'contract-player-order-only'};
 if(!open(s))return {ok:false,reason:'reinforcement-deliveries-needed'};
 return quoteCommit(s.battle,owner,site,pct);
}
export function reliefSubmit(s,c){
 if(c?.owner!==teal)return {ok:false,reason:'contract-player-order-only'};
 if(c.type==='commit'){
  const q=reliefQuote(s,c.owner,c.site,c.pct);
  if(!q.ok)return q;
 }
 return submit(s.battle,c);
}
export function serializeRelief(s){return JSON.stringify({rules,battle:serialize(s.battle)});}
export function restoreRelief(x){
 try{
  const b=typeof x==='string'?JSON.parse(x):x;
  if(b.rules!==rules)return null;
  const target=restore(b.battle);
  if(!target||JSON.stringify(target.map)!==JSON.stringify(passMap))return null;
  const s=initRelief(target.config);
  if(JSON.stringify(s.battle.config)!==JSON.stringify(target.config))return null;
  for(const c of target.commands.filter(c=>c.origin==='player')){
   reliefStep(s,c.tick-s.battle.tick);
   if(!reliefSubmit(s,c).ok)return null;
  }
  reliefStep(s,target.tick-s.battle.tick);
  if(serialize(s.battle)!==serialize(target))return null;
  return s;
 }catch{return null;}
}
export function reliefCertificate(x){
 const s=restoreRelief(x);
 if(!s)return {pass:false,reason:'invalid-harbor-relief-save'};
 const r=endReport(s.battle);
 const pass=r.conserved&&r.result?.winner===teal&&r.result?.reason==='commit'&&open(s)&&r.by[teal].objectiveWithdrawn===62;
 return {pass,deliveries:{...s.delivery},receipts:s.receipts,paid:r.by[teal].objectiveWithdrawn};
}


