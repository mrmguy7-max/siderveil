import {UNIFIED_RULES,OVERDRIVE_RULES,OBJECTIVE_SUPPORT_RULES,overdriveStats} from './skill-unification.mjs';
import {ADVANCED_RULES,advancedPin} from './advanced-skills.mjs';
import {skillPin} from './skill-effects.mjs';
// Optional paid site development for the isolated free-space pilot.
// No cumulative faction-wide bonuses. Every cost is an actual removed garrison unit.
export const DEVELOPMENT_RULES='siderveil-free-space-development-1';
const BASE=Object.freeze({
 core:{rate:1000,cap:65,defense:1050,speed:1000,guard:0,upgrade:12,plusRate:200,plusCap:10,plusDefense:100,plusSpeed:0,plusGuard:0},
 forge:{rate:1350,cap:45,defense:1000,speed:1000,guard:0,upgrade:14,plusRate:450,plusCap:15,plusDefense:0,plusSpeed:0,plusGuard:0},
 relay:{rate:800,cap:50,defense:1000,speed:1150,guard:0,upgrade:10,plusRate:100,plusCap:5,plusDefense:0,plusSpeed:100,plusGuard:0},
 bastion:{rate:550,cap:75,defense:1250,speed:1000,guard:115,upgrade:16,plusRate:0,plusCap:10,plusDefense:200,plusSpeed:0,plusGuard:25},
 vault:{rate:700,cap:105,defense:1000,speed:1000,guard:0,upgrade:null,plusRate:0,plusCap:0,plusDefense:0,plusSpeed:0,plusGuard:0}
});
const CONVERT=Object.freeze({forge:12,relay:10,bastion:14});
const RESERVE=6,UPGRADE_TICKS=60,CONVERT_TICKS=80;
const idok=x=>typeof x==='string'&&/^[a-z][a-z0-9-]{0,39}$/.test(x)&&!['constructor','prototype','__proto__','neutral'].includes(x);
const sort=(a,b)=>a<b?-1:a>b?1:0;
const protectedSite=(s,n)=>s.map.protectedSites.includes(n.id);
export function developmentStats(type,level=1){
 const b=BASE[type];if(!b)throw Error('unknown development role');const up=level===2?1:0;
 return {rate:b.rate+b.plusRate*up,cap:b.cap+b.plusCap*up,defense:b.defense+b.plusDefense*up,speed:b.speed+b.plusSpeed*up,guard:b.guard+b.plusGuard*up};
}
const describe=(a,b)=>({productionPerSecond:[a.rate/1000,b.rate/1000],generationCap:[a.cap,b.cap],defense:[a.defense/1000,b.defense/1000],outboundSpeed:[a.speed/1000,b.speed/1000],guardRadius:[a.guard,b.guard]});
export function quoteDevelopment(s,c,maxCommands=4096){
 const fail=reason=>({ok:false,reason});
 if(![DEVELOPMENT_RULES,'siderveil-free-space-combined-1','siderveil-free-space-skills-1',ADVANCED_RULES,UNIFIED_RULES,OVERDRIVE_RULES,OBJECTIVE_SUPPORT_RULES].includes(s.rules))return fail('development-disabled');
 if(s.tick>=s.config.maxTicks)return fail('ended');
 if(!c||c.kind!=='develop'||!idok(c.id)||!s.map.owners.includes(c.owner)||!idok(c.siteId)||!['upgrade','convert'].includes(c.action))return fail('command');
 if(s.commands.length>=maxCommands||s.commands.some(x=>x.id===c.id))return fail('duplicate-or-limit');
 const n=s.sites.find(z=>z.id===c.siteId);if(!n||n.owner!==c.owner)return fail('wrong-owner');
 if(protectedSite(s,n)||n.type==='vault')return fail('protected-site');
 if(!n.supplied)return fail('isolated-site');
 if(n.development.pending)return fail('construction-in-progress');
 const previous=overdriveStats(s,n.owner,developmentStats(n.type,n.development.level));
 let cost,ticks,role,level;
 if(c.action==='upgrade'){
  if(c.role!=null)return fail('invalid-role');
  if(n.development.level!==1)return fail('max-level');
  cost=BASE[n.type].upgrade;ticks=UPGRADE_TICKS;role=n.type;level=2;
 }else{
  if(n.type==='core'||!Object.hasOwn(CONVERT,c.role)||n.type===c.role)return fail('invalid-role');
  if(n.development.converted)return fail('conversion-spent');
  cost=CONVERT[c.role];ticks=CONVERT_TICKS;role=c.role;level=1;
 }
 if(n.units<cost+RESERVE)return fail('insufficient-reserve');
 const completeTick=s.tick+ticks;if(completeTick>s.config.maxTicks)return fail('not-enough-time');
 const next=overdriveStats(s,n.owner,developmentStats(role,level));
 const stamp=JSON.stringify({tick:s.tick,revision:s.commands.length,...skillPin(s),...advancedPin(s),owner:c.owner,siteId:n.id,action:c.action,role,level,cost,completeTick,units:n.units,converted:n.development.converted});
 return {ok:true,siteId:n.id,action:c.action,role,level,cost,reserve:n.units-cost,completeTick,ticks,previous,next,changes:describe(previous,next),reserveFloor:RESERVE,guardPeriodTicks:20,guardTrade:1,stamp};
}
export function submitDevelopment(s,c,maxCommands=4096){
 const q=quoteDevelopment(s,c,maxCommands);if(!q.ok)return q;if(c.stamp!==q.stamp)return {ok:false,reason:'stale-quote'};
 const n=s.sites.find(z=>z.id===q.siteId);n.units-=q.cost;s.ledger[c.owner].invested+=q.cost;
 n.development.pending={owner:c.owner,action:q.action,role:q.role,level:q.level,completeTick:q.completeTick,cost:q.cost};
 s.commands.push({kind:'develop',id:c.id,owner:c.owner,siteId:n.id,action:q.action,role:q.action==='convert'?q.role:null,tick:s.tick,stamp:q.stamp});
 s.events.push({tick:s.tick,kind:'development-start',site:n.id,owner:c.owner,action:q.action,role:q.role,level:q.level,cost:q.cost,completeTick:q.completeTick});
 return {ok:true,cost:q.cost,completeTick:q.completeTick};
}
export function developmentTick(s){
 for(const n of s.sites){const p=n.development.pending;if(!p||p.completeTick!==s.tick)continue;
  if(n.owner!==p.owner)throw Error('construction owner mismatch');
  // Conversion consumes the site's single lifetime reconfiguration, never refunded.
  n.type=p.role;n.development.level=p.level;if(p.action==='convert')n.development.converted=true;
  n.development.pending=null;
  s.events.push({tick:s.tick,kind:'development-complete',site:n.id,owner:n.owner,action:p.action,role:n.type,level:n.development.level});
 }
}
export function developmentCapture(s,n){
 const p=n.development.pending;if(p)s.events.push({tick:s.tick,kind:'development-canceled',site:n.id,owner:p.owner,cost:p.cost});
 n.development.pending=null;n.development.level=1; // changed ownership damages the installed upgrade
 // Converted role and lifetime flag persist, so ownership changes cannot farm conversions.
}
export function guardTick(s,position){
 if(s.tick%20!==0)return;
 for(const n of s.sites){
  if(!n.owner||!n.supplied||n.units<=RESERVE||n.type!=='bastion')continue;
  const radius=developmentStats(n.type,n.development.level).guard*1000,sq=f=>{const p=position(s,f);return (p.x-n.x)**2+(p.y-n.y)**2;};
  const f=s.fleets.filter(f=>f.owner!==n.owner&&f.units>0&&sq(f)<=radius*radius).sort((a,b)=>sq(a)-sq(b)||a.id-b.id)[0];
  if(!f)continue;
  // Local one-for-one interception, paid by the garrison and capped at one pulse/sec/site.
  n.units--;f.units--;s.ledger[n.owner].lost++;s.ledger[f.owner].lost++;
  s.events.push({tick:s.tick,kind:'guard',site:n.id,owner:n.owner,fleet:f.id,loss:1});
 }
 s.fleets=s.fleets.filter(f=>f.units>0);
}
export function defenseSettlement(n,entries,bonus=0){
 const incumbent=n.owner??'neutral',factor=developmentStats(n.type,n.development.level).defense+bonus;
 const weighted=entries.map(([owner,count])=>({owner,count,strength:owner===incumbent?Math.floor(count*factor/1000):count})).sort((a,b)=>b.strength-a.strength||sort(a.owner,b.owner));
 const w=weighted[0],other=weighted.slice(1).reduce((sum,e)=>sum+e.strength,0);
 if(w.strength<=other)return {winner:w.owner,survive:0};
 // A strict effective majority survives, never more than its physical units.
 // Defenders receive local protection; native arrivals share the local protection on settling.
 const survive=w.owner===incumbent?Math.max(1,w.count-Math.ceil(other*1000/factor)):w.count-other;
 return {winner:w.owner,survive};
}
// Deterministic public legal options; an AI may only use the same quote/submit interface.
export function legalDevelopment(s,owner,idPrefix='develop-'+s.commands.length){
 if(![DEVELOPMENT_RULES,'siderveil-free-space-combined-1','siderveil-free-space-skills-1',ADVANCED_RULES,UNIFIED_RULES,OVERDRIVE_RULES,OBJECTIVE_SUPPORT_RULES].includes(s.rules)||!s.map.owners.includes(owner)||!idok(idPrefix))return [];
 const rows=[];
 for(const n of s.sites.filter(z=>z.owner===owner))for(const [action,role] of [['upgrade',null],...Object.keys(CONVERT).map(role=>['convert',role])]){
  const id=idPrefix+'-'+(rows.length+1);if(!idok(id))continue;
  const c={kind:'develop',id,owner,siteId:n.id,action,role},q=quoteDevelopment(s,c);if(q.ok)rows.push({command:c,quote:q});
 }
 return rows;
}
export function chooseDevelopment(s,owner,idPrefix){
 const options=legalDevelopment(s,owner,idPrefix);
 const score=x=>{const {quote:q}=x,n=s.sites.find(z=>z.id===q.siteId),enemies=s.fleets.filter(f=>f.owner!==owner&&f.route?.target?.kind==='site'&&f.route.target.id===n.id&&f.route.end<=q.completeTick).reduce((sum,f)=>sum+f.units,0);
  // No investment while a visible incoming threat could overrun the post-cost garrison.
  if(enemies>=q.reserve)return -Infinity;
  if(q.action==='upgrade'&&n.type==='forge'&&s.config.maxTicks-s.tick>=600)return 8;
  if(q.action==='convert'&&q.role==='forge'&&n.type==='relay'&&s.config.maxTicks-s.tick>=1000&&!s.sites.some(x=>x.owner===owner&&x.type==='forge'))return 7;
  if(q.action==='upgrade'&&n.type==='core'&&s.config.maxTicks-s.tick>=1000)return 5;
  if(q.action==='upgrade'&&n.type==='bastion'&&enemies>0)return 6;
  return -Infinity;
 };
 return options.map(x=>({...x,score:score(x)})).filter(x=>Number.isFinite(x.score)).sort((a,b)=>b.score-a.score||sort(a.command.siteId,b.command.siteId))[0]??null;
}
// Read-only UI planning metadata: no legal quote, stamp, payment or state mutation is implied.
export function inspectDevelopment(s,c,maxCommands=4096){
 const q=quoteDevelopment(s,c,maxCommands);if(q.ok)return {...q,required:q.cost+q.reserveFloor,requiredReserve:q.reserveFloor};
 if(q.reason!=='insufficient-reserve')return q;
 const n=s.sites.find(z=>z.id===c.siteId);if(!n)return q;
 const action=c.action,role=action==='upgrade'?n.type:c.role,level=action==='upgrade'?2:1,cost=action==='upgrade'?BASE[n.type].upgrade:CONVERT[role],ticks=action==='upgrade'?UPGRADE_TICKS:CONVERT_TICKS;
 const previous=developmentStats(n.type,n.development.level),next=developmentStats(role,level);
 return {...q,siteId:n.id,action,role,level,cost,ticks,required:cost+RESERVE,requiredReserve:RESERVE,available:n.units,changes:describe(previous,next),guardPeriodTicks:20,guardTrade:1};
}
