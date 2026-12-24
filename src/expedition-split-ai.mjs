import {neutralCoefficient} from './expedition-split-loadouts.mjs';
// Seeded deterministic strategy only; commands use the same public transfer API.
export const AI_CONFIGS=Object.freeze({
 learning:Object.freeze({interval:40,jitter:10,horizon:120,reserve:0.22,depth:1}),
 standard:Object.freeze({interval:22,jitter:6,horizon:220,reserve:0.20,depth:2}),
 expert:Object.freeze({interval:12,jitter:3,horizon:360,reserve:0.18,depth:4})
});
function next(r){r^=r<<13;r^=r>>>17;r^=r<<5;return (r>>>0)||1}
const pct=[25,50,75,100];
const goalSite=(s,id,owner)=>(s.map.objective.nodes??s.map.objective.sites??[]).includes(id)&&(!s.map.objective.siteGoals||s.siteScores[owner][id]<s.map.objective.siteGoals[id]);
const cmp=(a,b)=>a<b?-1:a>b?1:0; function sum(a){return a.reduce((x,y)=>x+y,0)}
function incoming(s,id,owner,at){
 return sum(s.packets.filter(p=>p.target===id&&p.owner===owner&&p.arrivalTick<=at).map(p=>p.count))
}
function hostile(s,id,owner,at){
 return sum(s.packets.filter(p=>p.target===id&&p.owner!==owner&&p.arrivalTick<=at).map(p=>p.count))
}
function cutValue(s,owner,removed,{neighbors,node,stats}){
 // Removal of an owned node can sever real connected production. Ignore
 // already isolated pieces; include only currently connected non-root targets.
 const connected=new Set(),queue=s.nodes.filter(n=>n.owner===owner&&n.type==='core'&&n.id!==removed).map(n=>n.id);
 for(let j=0;j<queue.length;j++){
  const id=queue[j];if(connected.has(id))continue;connected.add(id);
  for(const n of neighbors(s,id))if(n!==removed&&node(s,n).owner===owner&&!connected.has(n))queue.push(n)
 }
 return sum(s.nodes.filter(n=>n.owner===owner&&n.connected&&n.id!==removed&&!connected.has(n.id)).map(n=>stats(s,n).rate/1000))
}
function defenseForecast(s,n,arrival,h){
 const cap=h.stats(s,n).cap,base=n.units+incoming(s,n.id,n.owner,arrival);
 if(n.owner===null)return n.units;
 const total=Math.min(cap,base+Math.floor(h.stats(s,n).rate*h.growthPercent(s,n)*(arrival-s.tick)/2000000));
 return Math.max(base,total)
}
function danger(s,n,owner,until,h){
 const enemy=hostile(s,n.id,owner,until),friends=incoming(s,n.id,owner,until);
 const nearby=sum(h.neighbors(s,n.id).map(id=>h.node(s,id)).filter(q=>q.owner!==owner&&q.owner!==null).map(q=>q.units*.28));
 return Math.max(0,enemy/h.stats(s,n).defense*1000+nearby-friends)
}
// Only a quiet, already-decided two-sided conquest may relax the normal
// reserve penalty. No identity-specific behavior, hidden state or stat changes.
// All forces are on sites (no pending friendly or hostile arrivals); estimate
// defender growth at full supply to avoid a marginal underfunded attack.
function terminalCapture(s, owner, h) {
 if(s.map.factions.length!==2 || s.map.objective.kind!=='conquest' || s.packets.length ||
    s.tick-(s.commands.at(-1)?.tick??0)<400) return null;
 const own=s.nodes.filter(n=>n.owner===owner), foes=s.nodes.filter(n=>n.owner!==owner);
 if(!foes.length || foes.length>2 || foes.some(n=>n.owner===null) ||
    own.length<foes.length*3 || sum(own.map(n=>n.units))<3*sum(foes.map(n=>n.units))) return null;
 const candidates=[];
 for(const dest of foes) for(const id of h.neighbors(s,dest.id)){
  const src=h.node(s,id);if(src.owner!==owner || !src.units)continue;
  // Do not empty a frontier exposed to a different surviving enemy site.
  const other=h.neighbors(s,id).filter(x=>x!==dest.id).map(x=>h.node(s,x)).filter(n=>n.owner!==owner);
  const reserve=sum(other.map(n=>n.units));
  for(const amount of pct){
   const q=h.quoteTransfer(s,owner,id,dest.id,amount);if(!q.ok || src.units-q.count<reserve)continue;
   const d=h.stats(s,dest);
   const grown=Math.min(d.cap, dest.units+Math.ceil(d.rate*q.eta/20000));
   const cost=Math.ceil(Math.max(dest.units,grown)*d.defense/1000);
   if(q.count<=cost)continue;
   candidates.push({q,command:{type:'transfer',owner,source:id,target:dest.id,pct:amount}});
   break;
  }
 }
 candidates.sort((a,b)=>a.q.eta-b.q.eta||a.q.count-b.q.count||cmp(a.command.source,b.command.source)||cmp(a.command.target,b.command.target));
 return candidates[0]?.command??null;
}
export function chooseAI(s,owner,cfg,rng,h){
 const tuning=AI_CONFIGS[cfg.difficulty];rng=next(rng);const interval=tuning.interval+(rng% (2*tuning.jitter+1))-tuning.jitter;
 const horizon=s.tick+tuning.horizon;
 const owned=s.nodes.filter(n=>n.owner===owner);
 if(!owned.length)return {rng,interval,command:null};
 // Three-way conquest alone: when battle has ceased for 20s, seek a
 // credible local breakthrough. Public capture events, no player identity.
 const lastContested=s.events.findLast(e=>e.kind==='capture'&&e.from!==null);
 const pressure=s.map.factions.length===3&&s.map.objective.kind==='conquest'&&s.tick-(lastContested?.tick??0)>=400;
 const cut=new Map();
 const candidates=[];
 if(s.map.objective.kind==='commit')for(const site of s.map.objective.sites){
  const n=h.node(s,site);if(n.owner!==owner||!n.connected)continue;
  for(const p of pct){const q=h.quoteCommit(s,owner,site,p);if(!q.ok)continue;
   const reserve=Math.ceil(danger(s,n,owner,horizon,h)*1.1)+s.map.objective.minGarrison;
   const threshold=s.map.objective.scoreGoal-s.score[owner];
   const goals=s.map.objective.siteGoals,allTiny=goals&&s.map.objective.sites.every(id=>{const marked=h.node(s,id),remaining=goals[id]-s.siteScores[owner][id];return remaining===0||remaining>0&&remaining<4&&marked.owner===owner&&marked.connected});
   const finishTiny=allTiny&&q.count===goals[site]-s.siteScores[owner][site]&&n.units-q.count>=reserve;
   if(q.count>=threshold||finishTiny||n.units-q.count>=reserve&&q.count>=4)candidates.push({score:q.count>=threshold?100:finishTiny?40:7+q.count*.45,command:{type:'commit',owner,source:site,target:site,site,pct:p}})
  }
 }
 for(const src of owned){
  if(src.units<2)continue;
  const links=h.neighbors(s,src.id),localDanger=danger(s,src,owner,horizon,h);
  const front=links.some(id=>h.node(s,id).owner!==owner);
  const reserve=Math.min(src.units,Math.ceil((front?src.units*tuning.reserve:0)+localDanger*.75+(src.type==='core'?3:0)));
  for(const destId of links){
   const dest=h.node(s,destId),dstat=h.stats(s,dest),targetFriends=incoming(s,destId,owner,horizon);
   for(const p of pct){
    const q=h.quoteTransfer(s,owner,src.id,destId,p);if(!q.ok)continue;
    const remain=src.units-q.count,uncovered=Math.max(0,reserve-remain),risk=uncovered*(src.type==='core'?3.1:1.6);
    let score=-Infinity;
    if(dest.owner===owner){
     const threatened=danger(s,dest,owner,horizon,h)-dest.units;
     const destFront=h.neighbors(s,destId).some(id=>h.node(s,id).owner!==owner);
     if(s.map.objective.kind==='commit'&&goalSite(s,destId,owner)&&dest.connected&&src.units-q.count>=reserve&&q.count>=4)score=5+q.count*.35;
     if(threatened>0){score=Math.min(q.count,threatened)*1.6-Math.max(0,q.count-threatened)*.24+1.0;if(cfg.policy==='defensive')score+=1.5; if(goalSite(s,dest.id,owner))score+=5}
     else if((!front||pressure)&&destFront){
      const neighborDefense=Math.max(0,...h.neighbors(s,destId).map(id=>h.node(s,id)).filter(n=>n.owner!==owner).map(n=>Math.ceil(n.units*h.stats(s,n).defense/1000)));
      // Soft cap is a growth threshold, not a reinforcement ceiling.
      const goal=Math.min(dstat.cap*2.5,Math.max(dstat.cap*1.65,neighborDefense*1.35));
      const lack=goal-dest.units-targetFriends;
       if(lack>0)score=Math.min(q.count,lack)*.38-q.count*.08;
 if(pressure&&front&&lack>0){
  // Stage from a stable front node only when this creates a credible attack
  // window at a different own node; avoid equal-cap shuffling.
  const targets=h.neighbors(s,destId).map(id=>h.node(s,id)).filter(n=>n.owner!==owner&&n.owner!==null);
  const viable=targets.some(t=>{
   const need=Math.ceil(defenseForecast(s,t,q.arrivalTick+80,h)*h.stats(s,t).defense/1000)+12;
   return dest.units+targetFriends<need&&dest.units+targetFriends+q.count>=need&&remain>=reserve;
  });
  score=viable?6+Math.min(q.count,lack)*.25:-Infinity;
 }
     }
    }else{
     const arrive=q.arrivalTick,already=incoming(s,destId,owner,arrive),enemyUnits=defenseForecast(s,dest,arrive,h);
     let coefficient=dstat.defense;if(dest.owner===null)coefficient=neutralCoefficient(s,owner,coefficient);
     const cost=Math.ceil(enemyUnits*coefficient/1000),margin=q.count+already-cost;
     if(margin<=0)continue;
     const isGoal=goalSite(s,dest.id,owner); const roleReward=(dest.type==='core'?11:dest.type==='forge'?7:dest.type==='relay'?5:4)+(isGoal?12:0);
     let cutGain=0;if(dest.owner&&tuning.depth>=2){
      if(!cut.has(destId))cut.set(destId,cutValue(s,dest.owner,destId,h));
      cutGain=cut.get(destId);
     }
     const weight=cfg.policy==='cut'?4.3:cfg.policy==='defensive'?1.6:2.2;
     score=roleReward+Math.min(8,margin)*.35-cost/Math.max(1,src.units)*3-q.eta/45+cutGain*weight*(100-s.config.supplyPercent)/50;
     if(dest.owner===null&&cfg.policy==='expansion'&&remain>=reserve)score+=1.5*dstat.rate/1350+(dest.type==='forge'?0.5:0);
     if(dest.owner!==null&&cfg.policy==='defensive')score-=1;
     // Do not send redundant attacks just because a friendly stream is in flight.
     if(already>cost)score-=10;
     if(dest.owner!==null&&hostile(s,destId,owner,arrive)>q.count)score-=4;
     if(pressure&&dest.owner!==null&&margin>=12&&src.units>=h.stats(s,src).cap&&remain>=localDanger*.6)score+=7+Math.min(6,margin/4);
    }
    score-=risk;
    if(Number.isFinite(score)){rng=next(rng);const noise=cfg.difficulty==='learning'?(rng%100)/100*2.8:(rng%100)/100*.65;score+=noise;
     candidates.push({score,command:{type:'transfer',owner,source:src.id,target:destId,pct:p}})
    }
   }
  }
 }
 // One atomic coordinated transfer if several friendly edges threaten one target.
 for(const target of s.nodes.filter(n=>n.owner!==owner)){
  const sources=h.neighbors(s,target.id).map(id=>h.node(s,id)).filter(n=>n.owner===owner&&n.units>=8);
  if(sources.length<2)continue;
  for(const amount of pressure?[50,75,100]:[50,75]){
   const q=h.quoteTransfer(s,owner,sources.map(n=>n.id),target.id,amount);if(!q.ok)continue;
   const arrivals=q.transfers.map(t=>t.arrivalTick);if(Math.max(...arrivals)-Math.min(...arrivals)>40)continue;
   let def=h.stats(s,target).defense;if(target.owner===null)def=neutralCoefficient(s,owner,def);
   const cost=Math.ceil(defenseForecast(s,target,q.arrivalTick,h)*def/1000),margin=q.total-cost;if(margin<3)continue;
   const reserveRisk=sum(q.transfers.map(t=>{const n=h.node(s,t.source),d=danger(s,n,owner,horizon,h);return Math.max(0,d-(n.units-t.count))*(n.type==='core'?2.5:1.5)}));
   let score=(target.type==='core'?13:target.type==='forge'?8:6)+(goalSite(s,target.id,owner)?12:0)+Math.min(margin,12)*.35-q.eta/45-reserveRisk-sources.length*1.3;
   if(pressure&&target.owner!==null&&margin>=12&&sources.every(n=>n.units>=h.stats(s,n).cap*.8))score+=8+Math.min(5,margin/6);
   candidates.push({score,command:{type:'transfer',owner,source:sources.map(n=>n.id),target:target.id,pct:amount}})
  }
 }
 candidates.sort((a,b)=>b.score-a.score||cmp(String(a.command.source),String(b.command.source))||cmp(a.command.target,b.command.target)||a.command.pct-b.command.pct);
 let best=candidates[0];
 // In prolonged balanced positions, permit sensible staging attacks that
 // were narrowly negative before caps; don't let an isolated AI stop forever.
 if(!best||best.score<=0.25)return {rng,interval,command:terminalCapture(s,owner,h)};
 if(cfg.difficulty==='learning'&&candidates.length>1&&rng%7===0&&candidates[1].score>0.25)best=candidates[1];
 return {rng,interval,command:best.command}
}
