import {init,view,quoteTransfer,quoteCommit,step,submit,serialize,restore,endReport} from './src/expedition-dual-battle.mjs';
const nn=(id,type,x,y,owner,units)=>({id,type,x,y,owner,units});
const edge=(from,to,ticks,window)=>({id:[from,to].sort().join('-'),from,to,ticks,...(window?{window}:{})});
const teal='teal',copper='copper',N=null;
const freezeDeep=value=>{
 if(value&&typeof value==='object'){
  for(const child of Object.values(value))freezeDeep(child);
  Object.freeze(value);
 }
 return value;
};
export const bondMap=freezeDeep({
 id:'inlet-bonds',title:'Inlet Bonds',player:teal,factions:[teal,copper],
 objective:{kind:'commit',sites:['near','deep'],scoreGoal:94,minGarrison:10,siteGoals:{near:36,deep:58}},
 nodes:[
  nn('home','core',57,500,teal,31),nn('mews','forge',232,130,teal,10),nn('undertow','forge',232,865,teal,9),
  nn('bulwark','bastion',270,500,N,13),nn('near','vault',510,135,N,10),nn('deep','vault',510,865,N,15),
  nn('junction','relay',520,500,N,10),nn('spire','forge',760,130,copper,8),nn('moor','bastion',760,865,copper,9),
  nn('seat','core',941,500,copper,26),
 ],
 edges:[
  edge('home','mews',55),edge('home','undertow',53),edge('home','bulwark',64),edge('mews','near',60),
  edge('mews','bulwark',51),edge('undertow','deep',67),edge('undertow','bulwark',62),edge('bulwark','junction',54),
  edge('near','junction',56),edge('deep','junction',52),edge('near','spire',62),edge('deep','moor',60),
  edge('junction','spire',78,{period:240,fastDuration:80,offset:60,fastTicks:31}),edge('spire','seat',56),edge('moor','seat',61),
 ],
});
export const rules='siderveil-inlet-bonds-contract-r2';
export function paidSequence(events,o=teal){
 const g=bondMap.objective.siteGoals,paid={near:0,deep:0};
 let first=null,at=null,completeAt=null;
 for(const v of events)if(v.kind==='commit'&&v.owner===o){
  if(!Object.hasOwn(g,v.node)||!Number.isInteger(v.count)||v.count<1||paid[v.node]+v.count>g[v.node])return {valid:false,reason:'impossible-payment'};
  if(!first){first=v.node;at=v.tick;}
  if(v.node!==first&&paid[first]!==g[first])return {valid:false,reason:'other-site-before-first-completed'};
  paid[v.node]+=v.count;
  if(v.node===first&&paid[first]===g[first])completeAt=v.tick;
 }
 return {valid:true,first,firstAt:at,firstCompleteAt:completeAt,paid,open:first&&completeAt===null?[first]:['near','deep'].filter(id=>paid[id]<g[id])};
}
export function initBond(opts={}){
 if(Object.keys(opts).some(k=>!['difficulty','seed'].includes(k)))throw TypeError('unsupported contract option');
 return {rules,battle:init(bondMap,{...opts,allowEliminatedSurrender:true})};
}
export function bondView(s){
 const v=view(s.battle),paid=paidSequence(s.battle.events);
 return {...v,bond:{...paid,rule:'Your first payment fixes which Vault must be fully funded before paying the other. Rival payments are not restricted.'}};
}
export function bondQuoteCommit(s,owner,site,pct){
 if(s.rules!==rules)return {ok:false,reason:'wrong-contract'};
 if(owner!==teal)return {ok:false,reason:'contract-player-order-only'};
 if(owner===teal){
  const seq=paidSequence(s.battle.events);
  if(!seq.valid||seq.first&&seq.firstCompleteAt===null&&site!==seq.first)return {ok:false,reason:'finish-first-vault-before-paying-other'};
 }
 return quoteCommit(s.battle,owner,site,pct);
}
export function bondQuoteTransfer(s,owner,source,target,pct){
 if(s?.rules!==rules)return {ok:false,reason:'wrong-contract'};
 if(owner!==teal)return {ok:false,reason:'contract-player-order-only'};
 return quoteTransfer(s.battle,owner,source,target,pct);
}
export function bondStep(s,ticks=1){
 if(s?.rules!==rules)throw TypeError('wrong contract');
 step(s.battle,ticks);
 return s;
}
export function bondSubmit(s,c){
 if(s.rules!==rules)return {ok:false,reason:'wrong-contract'};
 if(c?.owner!==teal)return {ok:false,reason:'contract-player-order-only'};
 if(c.type==='commit'){
  const q=bondQuoteCommit(s,c.owner,c.site,c.pct);
  if(!q.ok)return q;
 }
 return submit(s.battle,c);
}
export function serializeBond(s){return JSON.stringify({rules,battle:serialize(s.battle)});}
export function restoreBond(input){
 try{
  const b=typeof input==='string'?JSON.parse(input):input;
  if(b.rules!==rules)return null;
  const s=restore(b.battle);
  if(!s||JSON.stringify(s.map)!==JSON.stringify(bondMap)||!paidSequence(s.events).valid)return null;
  const expected=initBond({difficulty:s.config.difficulty,seed:s.config.seed}).battle.config;
  if(JSON.stringify(s.config)!==JSON.stringify(expected)||s.commands.some(c=>c.origin==='player'&&c.owner!==teal))return null;
  return {rules,battle:s};
 }catch{return null;}
}
export function bondCertificate(input){
 const s=restoreBond(input);
 if(!s)return {pass:false,reason:'invalid-contract-save'};
 const r=endReport(s.battle),seq=paidSequence(r.events);
 const pass=r.conserved&&r.result?.reason==='commit'&&r.result.winner===teal&&seq.paid.near===36&&seq.paid.deep===58&&r.by[teal].objectiveWithdrawn===94;
 return {pass,...seq};
}


