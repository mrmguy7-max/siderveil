import {UNIFIED_RULES,OVERDRIVE_RULES,OBJECTIVE_SUPPORT_RULES,isUnified,normalizeUnified,overdriveStats} from './skill-unification.mjs';
export {UNIFIED_RULES,OVERDRIVE_RULES,OBJECTIVE_SUPPORT_RULES,TREE_BRANCHES} from './skill-unification.mjs';
import {ADVANCED_RULES,isAdvanced,normalizeAdvanced,initializeAdvanced,advancedPin,quoteAdvanced,submitAdvanced,advancedTick,advancedGrowthTarget,advancedView} from './advanced-skills.mjs';
export {ADVANCED_RULES,ADVANCED_SKILLS,legalAdvanced} from './advanced-skills.mjs';
import {SKILL_RULES,isSkillRules,normalizeSkills,initializeSkills,quoteSkill,submitSkill,skillTick,skillCapture,wardDefense,wardGrowth,surgeSpeed,skillView,skillPin} from './skill-effects.mjs';
export {SKILL_RULES,SKILLS,legalSkills,chooseSkill} from './skill-effects.mjs';
import {DEVELOPMENT_RULES,developmentStats,quoteDevelopment,submitDevelopment,developmentTick,developmentCapture,guardTick,defenseSettlement} from './site-development.mjs';
export {DEVELOPMENT_RULES,legalDevelopment,chooseDevelopment} from './site-development.mjs';
// SIDERVEIL free-space design experiment: isolated unranked rules, not legacy-compatible.
export const HZ=20,SCALE=1000,RULES='siderveil-free-space-pilot-1',PCTS=Object.freeze([25,50,75,100]);
export const STAGGERED_RULES='siderveil-free-space-staggered-pilot-1';
const LIMIT=1000*SCALE,MAX_FLEETS=512,MAX_COMMANDS=4096,MAX_PENDING=512,MAX_TICKS=36000,DENOM=HZ*1000*100;
const roles={core:{rate:1000,cap:65},forge:{rate:1350,cap:45},bastion:{rate:550,cap:75},relay:{rate:800,cap:50},vault:{rate:700,cap:105}};
const idok=x=>typeof x==='string'&&/^[a-z][a-z0-9-]{0,39}$/.test(x)&&!['constructor','prototype','__proto__','neutral'].includes(x);
const int=(x,a,b)=>Number.isSafeInteger(x)&&x>=a&&x<=b;
const require=(x,m)=>{if(!x)throw Error(m)};
const clone=x=>JSON.parse(JSON.stringify(x));
const sort=(a,b)=>a<b?-1:a>b?1:0;
const stateSite=(s,id)=>s.sites.find(n=>n.id===id);
const stateFleet=(s,id)=>s.fleets.find(f=>f.id===id);
const ownKey=o=>o===null?'neutral':o;
const event=(s,kind,detail)=>s.events.push({tick:s.tick,kind,...detail});
const point=(x,y)=>({x,y});
const sq=(a,b)=>(a.x-b.x)**2+(a.y-b.y)**2;
const sourceKey=z=>z.kind==='site'?'site:'+z.id:'fleet:'+z.id;
export const COMBINED_RULES='siderveil-free-space-combined-1';
const hasSkills=s=>isSkillRules(s)||isAdvanced(s);
const allSkillPin=s=>({...skillPin(s),...advancedPin(s)});
const staggered=s=>s.rules===STAGGERED_RULES||s.rules===COMBINED_RULES||hasSkills(s);
const developing=s=>s.rules===DEVELOPMENT_RULES||s.rules===COMBINED_RULES||hasSkills(s);
const supported=s=>s.rules===RULES||staggered(s)||developing(s);
function normalizeMap(m,pilot=false){
 require(m&&idok(m.id)&&Array.isArray(m.owners)&&m.owners.length>=2&&m.owners.length<=4&&m.owners.every(idok)&&new Set(m.owners).size===m.owners.length,'map owners');
 require(Array.isArray(m.sites)&&m.sites.length>=2&&m.sites.length<=64&&Array.isArray(m.supplyLinks)&&m.supplyLinks.length<=2016,'map sites');
 const seen=new Set(),coords=new Set();
 const sites=m.sites.map(n=>{
   require(n&&idok(n.id)&&!seen.has(n.id)&&Object.hasOwn(roles,n.type)&&int(n.x,0,1000)&&int(n.y,0,1000)&&int(n.units,0,100000)&& (n.owner===null||m.owners.includes(n.owner)),'site');
   const xy=n.x+':'+n.y;require(!coords.has(xy),'coincident sites');seen.add(n.id);coords.add(xy);
   return {id:n.id,type:n.type,x:n.x,y:n.y,owner:n.owner,units:n.units};
 }).sort((a,b)=>sort(a.id,b.id));
 const links=new Set();
 const supplyLinks=m.supplyLinks.map(e=>{
   require(Array.isArray(e)&&e.length===2&&e[0]!==e[1]&&e.every(x=>seen.has(x)),'supply link');
   const pair=e.slice().sort(sort),key=pair.join(':');require(!links.has(key),'duplicate supply link');links.add(key);return pair;
 }).sort((a,b)=>sort(a.join(':'),b.join(':')));
 const map={id:m.id,owners:m.owners.slice().sort(sort),sites,supplyLinks};if(pilot){const protectedSites=m.protectedSites??[];require(Array.isArray(protectedSites)&&protectedSites.every(x=>seen.has(x))&&new Set(protectedSites).size===protectedSites.length,"protected sites");map.protectedSites=protectedSites.slice().sort(sort);} return map;
}
function normalizeConfig(o={},owners=[]){
 if(o.treeMode===undefined&&['treeLoadouts','treeRepeat','treeUnbound','treePlayer','treeOverdrive','treeObjectiveSupport'].some(k=>o[k]!==undefined))throw Error('tree configuration');
 const mode=o.mode??'pass',speed=o.speed??5000,maxTicks=o.maxTicks??12000,supplyPercent=o.supplyPercent??70,dispatchMode=o.dispatchMode??'instant',unitsPerTick=o.unitsPerTick??4,development=o.development??'fixed';
 require(['fixed','pilot'].includes(development),'development config');
 require(['pass','clash'].includes(mode)&&int(speed,500,10000)&&int(maxTicks,1,MAX_TICKS)&&int(supplyPercent,0,100)&&['instant','staggered'].includes(dispatchMode)&&int(unitsPerTick,1,20),'config');
 return {mode,speed,maxTicks,supplyPercent,clashRadius:20000,...(dispatchMode==='staggered'?{dispatchMode,unitsPerTick}:{}),...(development==='pilot'?{development}:{}),...(o.treeMode!==undefined?normalizeUnified(o,owners):{...normalizeSkills(o,owners),...normalizeAdvanced(o,owners)})};
}
function updateSupply(s){
 const supplied=new Set();
 for(const owner of s.map.owners){
  const queue=s.sites.filter(n=>n.owner===owner&&n.type==='core').map(n=>n.id);
  while(queue.length){const id=queue.shift();if(supplied.has(id))continue;supplied.add(id);
   for(const [a,b] of s.map.supplyLinks){const other=a===id?b:b===id?a:null;if(other!==null&&!supplied.has(other)&&stateSite(s,other)?.owner===owner)queue.push(other);}
  }
 }
 for(const n of s.sites)n.supplied=supplied.has(n.id);
}
export function init(m,o={}){
 const config=normalizeConfig(o,m.owners),pilot=config.development==="pilot",map=normalizeMap(m,pilot);
 const sites=map.sites.map(n=>({...n,x:n.x*SCALE,y:n.y*SCALE,credit:0,supplied:false,...(pilot?{development:{level:1,converted:false,pending:null}}:{})}));
 const ledger=Object.fromEntries([...map.owners,'neutral'].map(owner=>[owner,{initial:sites.filter(n=>ownKey(n.owner)===owner).reduce((a,n)=>a+n.units,0),generated:0,lost:0,launched:0,redirected:0,...(pilot?{invested:0}:{})}]));
 const s={rules:config.treeObjectiveSupport?OBJECTIVE_SUPPORT_RULES:config.treeOverdrive?OVERDRIVE_RULES:config.treeMode?UNIFIED_RULES:config.advancedMode?ADVANCED_RULES:config.skillMode?SKILL_RULES:pilot?(config.dispatchMode==='staggered'?COMBINED_RULES:DEVELOPMENT_RULES):(config.dispatchMode==='staggered'?STAGGERED_RULES:RULES),map,config,tick:0,nextFleet:1,sites,fleets:[],commands:[],events:[],ledger};if(staggered(s))s.pending=[];if(isSkillRules(s))initializeSkills(s);if(isAdvanced(s))initializeAdvanced(s);updateSupply(s);return s;
}
export function position(s,f){
 const r=f.route;if(!r)return point(f.x,f.y);
 const start=r.holdUntil??r.start,numerator=Math.max(0,Math.min(r.end-start,s.tick-start)),denominator=r.end-start;
 return point(r.from.x+Math.trunc((r.to.x-r.from.x)*numerator/denominator),r.from.y+Math.trunc((r.to.y-r.from.y)*numerator/denominator));
}
function route(s,from,dest,source=null){
 const to=dest.kind==='site'?point(stateSite(s,dest.id).x,stateSite(s,dest.id).y):point(dest.x,dest.y);
 const speed=s.config.speed*(developing(s)&&source?developmentStats(source.type,source.development.level).speed/1000:1)*(isSkillRules(s)?surgeSpeed(s,source,dest)/1000:1); const ticks=Math.max(1,Math.ceil(Math.sqrt(sq(from,to))/speed));
 return {from:point(from.x,from.y),to,start:s.tick,end:s.tick+ticks,target:clone(dest)};
}
function normalizeTarget(s,t){
 if(t?.kind==='site'&&typeof t.id==='string'&&stateSite(s,t.id))return {kind:'site',id:t.id};
 if(t?.kind==='point'&&int(t.x,0,LIMIT)&&int(t.y,0,LIMIT))return {kind:'point',x:t.x,y:t.y};
 return null;
}
export function quote(s,c){
 const fail=reason=>({ok:false,reason});
 if(c?.kind==='advanced')return quoteAdvanced(s,c,MAX_COMMANDS);
 if(c?.kind==='skill')return quoteSkill(s,c,MAX_COMMANDS);
 if(c?.kind==='develop')return quoteDevelopment(s,c,MAX_COMMANDS);
 if(!supported(s)||s.tick>=s.config.maxTicks)return fail('ended');
 if(!c||!idok(c.id)||!s.map.owners.includes(c.owner))return fail('command');
 if(s.commands.length>=MAX_COMMANDS||s.commands.some(x=>x.id===c.id))return fail('duplicate-or-limit');
 // Explicit cancellation is a command, not an implicit consequence of clearing selection.
 // Only not-yet-departed parts of the selected owner's queued orders may be canceled.
 if(c.type==='cancel'){
   if(!staggered(s)||!Array.isArray(c.orders)||!c.orders.length||c.orders.length>MAX_PENDING||!c.orders.every(idok)||new Set(c.orders).size!==c.orders.length)return fail('cancel-command');
   const orders=c.orders.slice().sort(sort),jobs=s.pending.filter(j=>j.owner===c.owner&&orders.includes(j.order));
   if(orders.some(id=>!jobs.some(j=>j.order===id)))return fail('no-pending-order');
   const total=jobs.reduce((a,j)=>a+j.remaining,0),stamp=JSON.stringify({tick:s.tick,revision:s.commands.length,...allSkillPin(s),owner:c.owner,type:'cancel',orders,jobs});
   return {ok:true,type:'cancel',orders,total,stamp};
 }
 if(c.type!==undefined&&c.type!=='dispatch'||!PCTS.includes(c.pct)||!Array.isArray(c.sources)||!c.sources.length||c.sources.length>64)return fail('command');
 const target=normalizeTarget(s,c.target);if(!target)return fail('target');
 const sources=[],seen=new Set();
 for(const z of c.sources){
   if(!z||!(z.kind==='site'||z.kind==='fleet')||(z.kind==='fleet'?!int(z.id,1,s.nextFleet-1):!idok(z.id)))return fail('source');
   const key=sourceKey(z);if(seen.has(key))return fail('duplicate-source');seen.add(key);
   const source=z.kind==='site'?stateSite(s,z.id):stateFleet(s,z.id);
   if(!source||source.owner!==c.owner)return fail('wrong-owner');
   const available=source.units,count=(s.rules===COMBINED_RULES||hasSkills(s))&&z.kind==='fleet'?0:Math.floor(available*c.pct/100);if(!available||(!count&&!((s.rules===COMBINED_RULES||hasSkills(s))&&z.kind==='fleet')))return fail('empty-source');
   if(z.kind==='site'&&target.kind==='site'&&z.id===target.id)return fail('same-site');
   const from=z.kind==='site'?point(source.x,source.y):position(s,source);
   const r=route(s,from,target,z.kind==="site"?source:null);
   // A zero-distance open-space fleet is a legitimate hold/stop order.
   sources.push({kind:z.kind,id:z.id,available,count,from,route:r});
 }
 sources.sort((a,b)=>sort(sourceKey(a),sourceKey(b)));
 if(s.rules===COMBINED_RULES||hasSkills(s)){
  const fs=sources.filter(z=>z.kind==='fleet').sort((a,b)=>a.id-b.id),sum=fs.reduce((a,z)=>a+z.available,0);let remain=sum?Math.max(1,Math.floor(sum*c.pct/100)):0;
  for(const z of fs){z.count=Math.min(z.available,remain);remain-=z.count;}
 }
 const paidSources=sources.filter(z=>z.count>0);
 const isStaggered=staggered(s),queued=isStaggered?paidSources.filter(z=>z.kind==='site'):[],immediate=isStaggered?paidSources.filter(z=>z.kind==='fleet'):paidSources;
 const added=immediate.filter(z=>z.kind==='site'||z.count<z.available).length;
 if(s.fleets.length+added>MAX_FLEETS||queued.length&&s.fleets.length+added>=MAX_FLEETS)return fail('fleet-limit');
 if(isStaggered&&s.pending.length+queued.length>MAX_PENDING)return fail('pending-limit');
 const stamp=JSON.stringify({tick:s.tick,revision:s.commands.length,...allSkillPin(s),owner:c.owner,pct:c.pct,target,sources});
 const total=sources.reduce((a,z)=>a+z.count,0),latestEta=Math.max(...paidSources.map(z=>z.route.end-s.tick));
 return {ok:true,target,sources,total,latestEta,stamp,...(isStaggered?{dispatchMode:'staggered',queuedTotal:queued.reduce((a,z)=>a+z.count,0),immediateTotal:immediate.reduce((a,z)=>a+z.count,0),travelOnlyEta:latestEta}:{})};
}
function finishQueue(s,j,reason){event(s,'queue-ended',{order:j.order,owner:j.owner,source:{kind:'site',id:j.sourceId},target:clone(j.target),requested:j.requested,departed:j.departed,unfilled:j.remaining,reason});}
export function submit(s,c){
 if(c?.kind==='advanced')return submitAdvanced(s,c,MAX_COMMANDS);
 if(c?.kind==='skill')return submitSkill(s,c,MAX_COMMANDS);
 if(c?.kind==='develop')return submitDevelopment(s,c,MAX_COMMANDS);
 const q=quote(s,c);if(!q.ok)return q;if(c.stamp!==q.stamp)return {ok:false,reason:'stale-quote'};
 if(q.type==='cancel'){
   const keep=[];for(const j of s.pending){if(j.owner===c.owner&&q.orders.includes(j.order))finishQueue(s,j,'cancelled');else keep.push(j);}s.pending=keep;
   s.commands.push({id:c.id,owner:c.owner,type:'cancel',orders:q.orders,tick:s.tick,stamp:q.stamp});
   return {ok:true,type:'cancel',total:q.total,cancelled:q.total};
 }
 // All sources are validated before mutation. In staggered mode site quota
 // is a request, NOT a debit/reservation; fleet redirects remain immediate.
 for(const z of q.sources){
   if(!z.count)continue;
   let f;
   if(z.kind==='site'){
     if(staggered(s)){
       const j={order:c.id,owner:c.owner,sourceId:z.id,target:clone(q.target),requested:z.count,remaining:z.count,departed:0,createdTick:s.tick};
       s.pending.push(j);event(s,'queued',{order:c.id,owner:c.owner,source:{kind:'site',id:z.id},target:clone(q.target),requested:z.count,available:z.available});continue;
     }
     stateSite(s,z.id).units-=z.count;s.ledger[c.owner].launched+=z.count;
     f={id:s.nextFleet++,owner:c.owner,units:z.count,x:z.from.x,y:z.from.y,route:z.route};s.fleets.push(f);
   }else{
     const prior=stateFleet(s,z.id);s.ledger[c.owner].redirected+=z.count;
     if(z.count===prior.units){f=prior;f.x=z.from.x;f.y=z.from.y;f.route=z.route;}
     else {prior.units-=z.count;f={id:s.nextFleet++,owner:c.owner,units:z.count,x:z.from.x,y:z.from.y,route:z.route};s.fleets.push(f);}
   }
   event(s,'dispatch',{order:c.id,owner:c.owner,source:{kind:z.kind,id:z.id},fleet:f.id,units:z.count,target:q.target,arrivalTick:z.route.end});
 }
 s.commands.push({id:c.id,owner:c.owner,pct:c.pct,sources:q.sources.map(z=>({kind:z.kind,id:z.id})),target:q.target,tick:s.tick,stamp:q.stamp});
 return {ok:true,total:q.total,...(staggered(s)?{dispatchMode:'staggered',queued:q.queuedTotal,immediate:q.immediateTotal}:{})};
}
function dispatchPending(s){
 if(!staggered(s)||!s.pending.length)return;
 // Final-horizon queues are closed truthfully; no unusable departures.
 if(s.tick>=s.config.maxTicks){for(const j of s.pending)finishQueue(s,j,'time-limit');s.pending=[];return;}
 const survivors=[];
 for(const n of s.sites){
   const queue=[];
   for(const j of s.pending.filter(j=>j.sourceId===n.id)){
     if(j.owner!==n.owner){finishQueue(s,j,'source-lost');continue;}
     if(!n.units){finishQueue(s,j,'depleted');continue;}
     queue.push(j);
   }
   const allocated=new Map(),completed=[],capacityClosed=[];
   let budget=Math.min(n.units,s.config.unitsPerTick);
   // A site-wide budget protects fairness. Each unit visits the next request
   // in rotation; equal-tick units going to one request form one visible wave.
   while(queue.length&&budget>0){
     const j=queue.shift();
     if(!allocated.has(j)&&s.fleets.length+allocated.size>=MAX_FLEETS){capacityClosed.push(j);continue;}
     allocated.set(j,(allocated.get(j)??0)+1);
     n.units--;budget--;j.remaining--;j.departed++;s.ledger[j.owner].launched++;
     if(j.remaining)queue.push(j);else completed.push(j);
   }
   for(const [j,count] of allocated){
     const from=point(n.x,n.y),r=route(s,from,j.target,n),f={id:s.nextFleet++,owner:j.owner,units:count,x:from.x,y:from.y,route:r};
     s.fleets.push(f);event(s,'dispatch',{order:j.order,owner:j.owner,source:{kind:'site',id:n.id},fleet:f.id,units:count,target:clone(j.target),arrivalTick:r.end,queued:true});
   }
   for(const j of completed)finishQueue(s,j,'completed');
   for(const j of capacityClosed)finishQueue(s,j,'fleet-limit');
   // Once reserve reaches zero, promises terminate here. They never harvest
   // production from a later tick after an actual depletion boundary.
   if(!n.units)for(const j of queue)finishQueue(s,j,'depleted');
   else survivors.push(...queue);
 }
 s.pending=survivors;
}
function growth(s){
 for(const n of s.sites){
  if(n.owner===null)continue;
  const role=developing(s)?overdriveStats(s,n.owner,developmentStats(n.type,n.development.level)):roles[n.type];if(n.units>=role.cap){n.credit=0;continue;}
  n.credit+=isSkillRules(s)?Math.floor(role.rate*(n.supplied?100:s.config.supplyPercent)*wardGrowth(s,n)/100):role.rate*(n.supplied?100:s.config.supplyPercent);
  while(n.credit>=DENOM&&n.units<role.cap){n.credit-=DENOM;const receiver=advancedGrowthTarget(s,n,z=>overdriveStats(s,z.owner,developmentStats(z.type,z.development.level)));receiver.units++;s.ledger[n.owner].generated++;if(receiver!==n)event(s,'starforge-production',{owner:n.owner,from:n.id,to:receiver.id,units:1});}
  if(n.units>=role.cap)n.credit=0;
 }
}
function clash(s){
 if(s.config.mode!=='clash')return;
 // Optional isolated rule: deterministic sampled-radius cancellation, not a continuous-physics model.
 // At most one clash per fleet per tick prevents arbitrary multi-fleet repeated double-outcomes.
 const a=s.fleets.filter(f=>f.units>0).slice().sort((x,y)=>x.id-y.id),touched=new Set();
 const pos=new Map(a.map(f=>[f.id,position(s,f)]));
 for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++){
  const f=a[i],g=a[j];if(f.owner===g.owner||touched.has(f.id)||touched.has(g.id)||!f.units||!g.units||sq(pos.get(f.id),pos.get(g.id))>s.config.clashRadius**2)continue;
  const loss=Math.min(f.units,g.units);f.units-=loss;g.units-=loss;s.ledger[f.owner].lost+=loss;s.ledger[g.owner].lost+=loss;touched.add(f.id);touched.add(g.id);
  event(s,'clash',{a:f.id,b:g.id,loss});
 }
 s.fleets=s.fleets.filter(f=>f.units>0);
}
function settle(s){
 const arrived=s.fleets.filter(f=>f.route?.end===s.tick),groups=new Map(),remove=new Set();
 for(const f of arrived){
  const t=f.route.target;
  if(t.kind==='point'){f.x=t.x;f.y=t.y;f.route=null;event(s,'staged',{fleet:f.id,units:f.units,x:f.x,y:f.y});continue;}
  if(!groups.has(t.id))groups.set(t.id,[]);groups.get(t.id).push(f);remove.add(f.id);
 }
 for(const id of [...groups.keys()].sort(sort)){
  const n=stateSite(s,id),oldOwner=n.owner,forces=new Map([[ownKey(n.owner),n.units]]);
  for(const f of groups.get(id))forces.set(f.owner,(forces.get(f.owner)??0)+f.units);
  const entries=[...forces].sort((a,b)=>b[1]-a[1]||sort(a[0],b[0])),total=entries.reduce((a,z)=>a+z[1],0);
  const [baselineWinner,strong]=entries[0],result=developing(s)?defenseSettlement(n,entries,isSkillRules(s)?wardDefense(s,n):0):{winner:baselineWinner,survive:Math.max(0,strong-(total-strong))},{winner,survive}=result;
  for(const [owner,count] of entries)s.ledger[owner].lost+=count-(owner===winner?survive:0);
  n.owner=survive?(winner==='neutral'?null:winner):n.owner;
  if(survive===0&&entries.length>1)n.owner=null;
  n.units=survive;
  if(n.owner!==oldOwner){n.credit=0;if(isSkillRules(s))skillCapture(s,n);if(developing(s))developmentCapture(s,n);event(s,'capture',{site:id,from:oldOwner,to:n.owner,units:survive});}
  event(s,'arrival',{site:id,incoming:groups.get(id).map(f=>({id:f.id,owner:f.owner,units:f.units})),owner:n.owner,units:n.units});
 }
 s.fleets=s.fleets.filter(f=>!remove.has(f.id));if(groups.size){updateSupply(s);if(isSkillRules(s))skillTick(s);if(isAdvanced(s))advancedTick(s);}
}
export function step(s,count=1){
 require(int(count,0,MAX_TICKS),'tick count');
 for(let i=0;i<count&&s.tick<s.config.maxTicks;i++){s.tick++;if(developing(s))developmentTick(s);if(isSkillRules(s))skillTick(s);if(isAdvanced(s))advancedTick(s);growth(s);if(developing(s))guardTick(s,position);clash(s);settle(s);dispatchPending(s);}
 return s;
}
export function view(s){
 return {rules:s.rules,...(isSkillRules(s)?{skills:skillView(s)}:{}),...(isAdvanced(s)?{advanced:advancedView(s)}:{}),tick:s.tick,ended:s.tick>=s.config.maxTicks,dispatchMode:staggered(s)?'staggered':'instant',pending:staggered(s)?s.pending.map(j=>({...clone(j),available:stateSite(s,j.sourceId)?.owner===j.owner?stateSite(s,j.sourceId).units:0})):[],sites:s.sites.map(n=>({...n,...(developing(s)?{development:clone(n.development),stats:isSkillRules(s)?{...overdriveStats(s,n.owner,developmentStats(n.type,n.development.level)),defense:developmentStats(n.type,n.development.level).defense+wardDefense(s,n),effectiveGrowthPercent:wardGrowth(s,n),friendlySupportSpeedPermille:s.skills.effects.some(e=>e.site===n.id&&e.owner===n.owner&&e.id==='relay-surge'&&s.tick<e.endTick)&&n.supplied&&n.type==='relay'?1250:1000}:developmentStats(n.type,n.development.level)}:{})})),supplyLinks:clone(s.map.supplyLinks),
 fleets:s.fleets.map(f=>({id:f.id,owner:f.owner,units:f.units,...position(s,f),moving:!!f.route,target:f.route?clone(f.route.target):null,eta:f.route?f.route.end-s.tick:0}))};
}
export function conservation(s){
 const byOwner={};for(const owner of Object.keys(s.ledger)){
  const l=s.ledger[owner],site=s.sites.filter(n=>ownKey(n.owner)===owner).reduce((a,n)=>a+n.units,0),fleet=s.fleets.filter(f=>f.owner===owner).reduce((a,f)=>a+f.units,0);
  byOwner[owner]={initial:l.initial,generated:l.generated,lost:l.lost,site,fleet,...(developing(s)?{invested:l.invested}:{}),...(hasSkills(s)&&owner!=='neutral'?{skillSpent:l.skillSpent}:{}),delta:l.initial+l.generated-l.lost-(l.invested??0)-site-fleet};
 }
 return byOwner;
}
export function serialize(s){return JSON.stringify(s)}
export function restore(raw){
 try{
  if(typeof raw!=='string'||raw.length>8*1024*1024)return null;
  const original=JSON.parse(raw);if(!supported(original)||!Array.isArray(original.commands)||original.commands.length>MAX_COMMANDS||!int(original.tick,0,MAX_TICKS))return null;
  const s=init(original.map,original.config);if(s.rules!==original.rules)return null;
  for(const c of original.commands){if(!int(c.tick,s.tick,original.tick))return null;step(s,c.tick-s.tick);if(!submit(s,c).ok)return null;}
  step(s,original.tick-s.tick);return serialize(s)===raw?s:null;
 }catch{return null;}
}

// Optional external custody pin: caller supplies approved exact map/config, not untrusted save values.
export function restoreSkill(raw,approvedMap,approvedConfig){try{const canonical=init(approvedMap,approvedConfig);if(canonical.rules!==SKILL_RULES)return null;const restored=restore(raw);if(!restored||restored.rules!==canonical.rules||JSON.stringify(restored.map)!==JSON.stringify(canonical.map)||JSON.stringify(restored.config)!==JSON.stringify(canonical.config))return null;return restored}catch{return null}}
export function restoreAdvanced(raw,approvedMap,approvedConfig){try{const canonical=init(approvedMap,approvedConfig);if(canonical.rules!==ADVANCED_RULES)return null;const restored=restore(raw);if(!restored||restored.rules!==canonical.rules||JSON.stringify(restored.map)!==JSON.stringify(canonical.map)||JSON.stringify(restored.config)!==JSON.stringify(canonical.config))return null;return restored}catch{return null}}

export function restoreUnified(raw,approvedMap,approvedConfig){try{const canonical=init(approvedMap,approvedConfig);if(canonical.rules!==UNIFIED_RULES)return null;const restored=restore(raw);if(!restored||restored.rules!==canonical.rules||JSON.stringify(restored.map)!==JSON.stringify(canonical.map)||JSON.stringify(restored.config)!==JSON.stringify(canonical.config))return null;return restored}catch{return null}}

export function restoreOverdrive(raw,approvedMap,approvedConfig){try{const canonical=init(approvedMap,approvedConfig);if(canonical.rules!==OVERDRIVE_RULES)return null;const restored=restore(raw);if(!restored||restored.rules!==canonical.rules||JSON.stringify(restored.map)!==JSON.stringify(canonical.map)||JSON.stringify(restored.config)!==JSON.stringify(canonical.config))return null;return restored}catch{return null}}

export function restoreObjectiveSupport(raw,approvedMap,approvedConfig){try{const canonical=init(approvedMap,approvedConfig);if(canonical.rules!==OBJECTIVE_SUPPORT_RULES)return null;const restored=restore(raw);if(!restored||restored.rules!==canonical.rules||JSON.stringify(restored.map)!==JSON.stringify(canonical.map)||JSON.stringify(restored.config)!==JSON.stringify(canonical.config))return null;return restored}catch{return null}}
