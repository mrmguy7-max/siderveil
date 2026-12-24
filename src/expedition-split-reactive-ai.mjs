import {neutralCoefficient} from './expedition-split-loadouts.mjs';
import {chooseAI as prior,AI_CONFIGS} from './expedition-split-ai.mjs';
export {AI_CONFIGS};
const P=[25,50,75,100],sum=(a,f)=>a.reduce((v,x)=>v+f(x),0),cmp=(a,b)=>a<b?-1:a>b?1:0;
const profiles={expansion:{foe:6,goal:20,econ:13,cost:.4,min:6,neutral:75,fraction:100},defensive:{foe:8,goal:30,econ:8,cost:.5,min:8,neutral:100,fraction:75},cut:{foe:20,goal:25,econ:4,cost:.26,min:5,neutral:100,fraction:100}};
export function chooseAI(s,owner,cfg,rng,h){
 const base=prior(s,owner,cfg,rng,h);
 if(cfg.difficulty==='learning'||s.map.factions.length!==2||base.command?.type==='commit')return base;
 const opt=profiles[cfg.policy],mine=s.nodes.filter(n=>n.owner===owner),own=n=>n.owner===owner;
 const goals=(s.map.objective.nodes??s.map.objective.sites??[]).filter(id=>!s.map.objective.siteGoals||s.siteScores[owner][id]<s.map.objective.siteGoals[id]);
 const goal=n=>goals.includes(n.id),ownedGoals=goals.length>0&&goals.every(id=>mine.some(n=>n.id===id));
 const adj=n=>h.neighbors(s,n.id).map(id=>h.node(s,id));
 const incoming=(n,friends,at=Infinity)=>sum(s.packets.filter(p=>p.target===n.id&&(p.owner===owner)===friends&&p.arrivalTick<=at),p=>p.count);
 const available=n=>n.units+incoming(n,true)-Math.ceil(1000*incoming(n,false)/h.stats(s,n).defense);
 const need=(n,at=Infinity)=>{
  const stat=h.stats(s,n);
  const growth=n.owner===null?0:Math.min(Math.max(0,stat.cap-n.units),Math.ceil(stat.rate*(Number.isFinite(at)?Math.max(0,at-s.tick):60)/20000));
  const defense=n.owner===null?neutralCoefficient(s,owner,stat.defense):stat.defense;
  return Math.max(0,Math.ceil((n.units+growth)*defense/1000)-incoming(n,true,at));
 };
 const gain=n=>(goal(n)?opt.goal:0)+(n.type==='core'?18:n.type==='forge'?opt.econ+2:n.type==='relay'?7:4)+(n.owner?opt.foe:3)-need(n)*opt.cost;
 const w=new Map(),c=[];
 for(const n of mine){
  const near=adj(n).filter(q=>!own(q)),threat=available(n);
  w.set(n,Math.max(-100,...near.map(q=>gain(q)-Math.max(0,need(q)-threat)*.15),goal(n)&&ownedGoals?25:-100,threat<0?48:-100));
  if(n.units<opt.min||incoming(n,false)>incoming(n,true)+1)continue;
  for(const q of near){
   if(goal(n)&&ownedGoals||ownedGoals&&!q.owner||goal(n)&&!ownedGoals&&q.type!=='core'&&!goal(q))continue;
   const reserve=near.length>1||n.type==='core'?Math.max(4,Math.ceil(n.units*.20)):Math.max(2,Math.ceil(n.units*.10));const preferred=q.owner===null?Math.min(opt.neutral,75):75;
   for(const pct of [...new Set([preferred,50,25])]){
    const x=h.quoteTransfer(s,owner,n.id,q.id,pct);if(!x.ok)continue;
    const cost=need(q,x.arrivalTick);if(x.count<=cost+1||n.units-x.count<reserve)continue;
    c.push({score:gain(q)+35+Math.min(10,x.count-cost)+(pct===preferred?1:0),command:{type:'transfer',owner,source:n.id,target:q.id,pct}});break;
   }
  }
 }
 // Backward relaxation pulls reserves along friendly multi-hop paths, not
 // teleportation. Actual transfer remains one currently legal graph edge.
 for(let pass=0;pass<mine.length;pass++)for(const n of mine)for(const q of adj(n).filter(own))w.set(n,Math.max(w.get(n),w.get(q)-4));
 for(const n of mine){
  if(n.units<opt.min||incoming(n,false)>incoming(n,true)+1||goal(n)&&ownedGoals)continue;
  for(const q of adj(n).filter(own))if(w.get(q)>w.get(n)||available(q)<0&&available(q)<available(n)){
   const front=adj(n).some(x=>!own(x)),fraction=front?Math.min(75,opt.fraction):opt.fraction;const x=h.quoteTransfer(s,owner,n.id,q.id,fraction);if(!x.ok)continue;
   const score=(available(q)<0?60:0)+Math.min(30,n.units*.7)+w.get(q)*.42-.03*available(q);
   c.push({score,command:{type:'transfer',owner,source:n.id,target:q.id,pct:fraction}});
  }
 }
 c.sort((a,b)=>b.score-a.score||cmp(a.command.source,b.command.source)||cmp(a.command.target,b.command.target)||a.command.pct-b.command.pct);
 return c[0]?.score>0.25?{...base,command:c[0].command}:base;
}
