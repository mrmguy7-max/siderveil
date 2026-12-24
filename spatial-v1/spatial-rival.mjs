import {quote,submit,view,SCALE} from './free-space-core.mjs';
// Deterministic policy estimates only physically visible sites, fleets and announced launches.
// No direct state mutation, no future player decisions, no secret resource bonuses.
const ROLE={core:{value:12,rate:1,cap:65},forge:{value:8,rate:1.35,cap:45},relay:{value:6,rate:.8,cap:50},bastion:{value:5,rate:.55,cap:75},vault:{value:4,rate:.7,cap:105}};
const DEFAULT={cadence:20,percent:[25,50,75,100],defense:1,offense:1,reserve:1,minimum:1.5};
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const tie=(seed,label)=>{let n=seed>>>0;for(const c of label)n=Math.imul(n^c.charCodeAt(0),16777619)>>>0;return n};
const sameTarget=(t,id)=>t?.kind==='site'&&t.id===id;
const sum=a=>a.reduce((n,x)=>n+x,0);
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
export function observedForecast(v,{speed=5000,unitsPerTick=4,roleInfo=n=>ROLE[n.type]||ROLE.relay}={}){
 const sites=new Map(v.sites.map(n=>[n.id,n]));
 // Conservative queue projection: actual unreserved current garrison capacity allocated round-robin approximately.
 // Never predict future production paying an unfilled order. Physical launched cohorts are exact.
 const flights=v.fleets.filter(f=>f.moving&&f.target?.kind==='site').map(f=>({owner:f.owner,target:f.target.id,eta:f.eta,units:f.units,kind:'fleet'}));
 const queued=new Map();
 for(const n of v.sites){const jobs=v.pending.filter(j=>j.sourceId===n.id&&j.owner===n.owner).map(j=>({...j,remaining:j.remaining}));let budget=n.units,tick=0;
  while(jobs.length&&budget>0){tick++;let k=Math.min(budget,unitsPerTick);const counts=new Map();while(k--&&jobs.length){const j=jobs.shift();j.remaining--;budget--;counts.set(j,(counts.get(j)||0)+1);if(j.remaining)jobs.push(j)}for(const [j,paid] of counts){queued.set(n.id,(queued.get(n.id)||0)+paid);if(j.target?.kind==='site'&&sites.has(j.target.id))flights.push({owner:j.owner,target:j.target.id,eta:tick+Math.max(1,Math.ceil(dist(n,sites.get(j.target.id))/speed)),units:paid,kind:'projected-queue'})}}
 }
 function local(n,horizon=0){let units=Math.max(0,n.units-(queued.get(n.id)||0));const r=roleInfo(n);if(n.owner)units=Math.min(r.cap,units+Math.floor(r.rate*(n.supplied?1:.7)*horizon/20));return units;}
 function inbound(n,owner,horizon=Infinity){return sum(flights.filter(f=>f.target===n.id&&f.owner===owner&&f.eta<=horizon).map(f=>f.units));}
 function hostile(n,owner,horizon=Infinity){return sum(flights.filter(f=>f.target===n.id&&f.owner!==owner&&f.eta<=horizon).map(f=>f.units));}
 function threat(n,owner){const rows=flights.filter(f=>f.target===n.id&&f.owner!==owner);const times=[...new Set(rows.map(f=>f.eta))].sort((a,b)=>a-b);let best=null;for(const eta of times){const incoming=hostile(n,owner,eta),guard=local(n,eta)+inbound(n,owner,eta),deficit=incoming-guard;if(!best||deficit>best.deficit)best={eta,incoming,guard,deficit};}return best;}
 function nearbyPressure(n,owner){return sum(v.fleets.filter(f=>f.owner!==owner&&!f.moving&&dist(n,f)<160*SCALE).map(f=>Math.min(f.units,30)))*.3;}
 return {sites,flights,queued,local,inbound,hostile,threat,nearbyPressure,roleInfo};
}
// Caller supplies a public role-information function if paid upgrades are introduced.
// Policy makes at most one paid proposal per cadence. Actual queue payments remain model authority.
export function chooseRival(s,owner,{seed=1,profile='balanced',cadence=DEFAULT.cadence,roleInfo,publicSpeed=s.config.speed,publicUnitsPerTick=s.config.unitsPerTick||1,...overrides}={}){
 const cfg={...DEFAULT,...(profile==='counter'?{defense:.75,offense:1.25,reserve:1.15}:profile==='guard'?{defense:1.2,offense:.9,reserve:1.25}:{}),...overrides,cadence};
 const v=view(s);if(v.ended||v.tick%cfg.cadence!==0||!s.map.owners.includes(owner))return null;
 const id=`ai-${owner}-${v.tick}`;if(s.commands.some(c=>c.id===id))return null;
 const f=observedForecast(v,{speed:publicSpeed,unitsPerTick:publicUnitsPerTick,roleInfo});const sources=[...v.sites.filter(n=>n.owner===owner&&n.units>=2&&!f.queued.has(n.id)).map(n=>({kind:'site',id:n.id,n})),...v.fleets.filter(n=>n.owner===owner&&n.units>=2&&!n.moving).map(n=>({kind:'fleet',id:n.id,n}))],candidates=[];
 // A fleet already moving is not endlessly retargeted; at-risk position forecasts include parked nearby groups.
 for(const source of sources)for(const target of v.sites){if(source.kind==='site'&&source.id===target.id)continue;const friendly=target.owner===owner,threat=friendly?f.threat(target,owner):null;if(friendly&&(!threat||threat.deficit<1))continue;
  for(const pct of cfg.percent){const cmd={id,owner,sources:[{kind:source.kind,id:source.id}],target:{kind:'site',id:target.id},pct};const q=quote(s,cmd);if(!q.ok)continue;
   const eta=q.latestEta+(source.kind==='site'&&v.dispatchMode==='staggered'?Math.ceil(q.total/publicUnitsPerTick):0),amount=q.total;
   const held=source.n.units-amount,sourceThreat=source.kind==='site'?f.threat(source.n,owner):null;
   const pressure=source.kind==='site'?f.nearbyPressure(source.n,owner):0;
   const risk=sourceThreat?Math.max(0,sourceThreat.incoming-sourceThreat.guard+amount)*2.1:0;
   const sourceValue=source.kind==='site'?f.roleInfo(source.n).value:0;
   const reserveFloor=source.kind==='site'?Math.min(source.n.units,Math.max(2,Math.ceil(source.n.units*(source.n.type==='core'?.25:.12)))):0;
   const reserveCost=Math.max(0,reserveFloor+pressure-held)*1.2*cfg.reserve+(held===0&&source.kind==='site'?sourceValue*.35:0)+risk;
   let score,reason;
   if(friendly){if(eta>threat.eta+8)continue;const need=Math.max(1,threat.deficit+2),benefit=Math.min(amount,need);score=cfg.defense*(benefit*2.2+f.roleInfo(target).value*.65)-Math.max(0,amount-need)*.55-eta*.11-reserveCost;reason={kind:'reinforce-threat',target:target.id,incoming:threat.incoming,guard:threat.guard,need,firstRiskTick:v.tick+threat.eta};}
   else {const defense=f.local(target,eta)+(target.owner?f.inbound(target,target.owner,eta):0),friendlyIncoming=f.inbound(target,owner,eta),others=f.hostile(target,owner,eta)-(target.owner?f.inbound(target,target.owner,eta):0);const margin=amount+friendlyIncoming-defense-Math.max(0,others);if(margin<1||friendlyIncoming>defense+others+2)continue;score=cfg.offense*(f.roleInfo(target).value+(target.owner?5:2)+Math.min(margin,8)*.6)-amount*.18-eta*.15-reserveCost;reason={kind:target.owner?'attack-vulnerable':'expand',target:target.id,defense,margin,friendlyIncoming};}
   candidates.push({cmd,q,score,reason:{...reason,eta,sourceRisk:risk,reserveAfter:held,pressure},tie:tie(seed,source.kind+source.id+target.id+pct)});
  }
 }
 candidates.sort((a,b)=>b.score-a.score||a.tie-b.tie||a.cmd.pct-b.cmd.pct);const best=candidates[0];if(!best||best.score<cfg.minimum)return {kind:'hold',tick:v.tick,owner,bestScore:best?.score??null,candidates:candidates.length};return {kind:'order',tick:v.tick,owner,...best,candidates:candidates.length};
}
export function actRival(s,owner,options={}){const d=chooseRival(s,owner,options);if(d?.kind!=='order')return d;const accepted=submit(s,{...d.cmd,stamp:d.q.stamp});return {...d,accepted};}
// A deliberately simple nearest-site baseline, also bound to actual legal quotation/payment.
export function greedyRival(s,owner,{cadence=20,seed=1}={}){const v=view(s),id=`ai-${owner}-${v.tick}`;if(v.ended||v.tick%cadence||s.commands.some(c=>c.id===id))return null;const options=[];for(const a of v.sites.filter(n=>n.owner===owner&&n.units>=4&&!v.pending.some(j=>j.sourceId===n.id&&j.owner===owner)))for(const b of v.sites.filter(n=>n.owner!==owner)){const cmd={id,owner,sources:[{kind:'site',id:a.id}],target:{kind:'site',id:b.id},pct:75},q=quote(s,cmd);if(q.ok)options.push({cmd,q,score:dist(a,b),tie:tie(seed,a.id+b.id)})}options.sort((a,b)=>a.score-b.score||a.tie-b.tie);if(!options.length)return {kind:'hold',tick:v.tick,owner};const d=options[0];return {kind:'order',tick:v.tick,owner,...d,reason:{kind:'nearest'},accepted:submit(s,{...d.cmd,stamp:d.q.stamp})};}
