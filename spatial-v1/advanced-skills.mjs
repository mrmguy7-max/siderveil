import {isUnified,isObjectiveSupport} from './skill-unification.mjs';
export const ADVANCED_RULES='siderveil-free-space-skills-2';
export const ADVANCED_SKILLS=Object.freeze({
 foldspace:Object.freeze({branch:'weave',role:'relay',levels:[{cost:5,range:650,units:12,targets:1,travel:30},{cost:7,range:850,units:20,targets:1,travel:20},{cost:9,range:1500,units:30,targets:3,travel:10}]}),
 starforge:Object.freeze({branch:'bloom',role:'forge',levels:[{cost:5,donors:1,duration:160},{cost:7,donors:2,duration:240},{cost:9,donors:4,duration:360}]}),
 horizon:Object.freeze({branch:'aegis',role:'bastion',levels:[{cost:5,radius:180,units:8,delay:40,hold:0},{cost:7,radius:260,units:18,delay:80,hold:40},{cost:9,radius:340,units:36,delay:120,hold:120}]})
});
const clone=x=>JSON.parse(JSON.stringify(x)),sort=(a,b)=>a<b?-1:a>b?1:0,fail=reason=>({ok:false,reason}),idok=x=>typeof x==='string'&&/^[a-z][a-z0-9-]{0,39}$/.test(x)&&!['constructor','prototype','__proto__','neutral'].includes(x),site=(s,id)=>s.sites.find(n=>n.id===id),protectedSite=(s,n)=>s.map.protectedSites.includes(n.id)||n.type==='vault',distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)/1000;
export const isAdvanced=s=>s?.rules===ADVANCED_RULES||isUnified(s);
export function normalizeAdvanced(o,owners){
 if(o.advancedMode===undefined&&o.advancedLoadouts===undefined&&o.advancedRepeat===undefined&&o.advancedUnlimited===undefined&&o.advancedUnlimitedOwner===undefined&&o.advancedRepeatOwner===undefined)return {};
 if(o.skillMode!==undefined||o.skillLoadouts!==undefined||!['normal','sandbox'].includes(o.advancedMode)||o.development!=='pilot'||o.dispatchMode!=='staggered'||!o.advancedLoadouts||typeof o.advancedLoadouts!=='object'||Array.isArray(o.advancedLoadouts)||Object.keys(o.advancedLoadouts).some(k=>!owners.includes(k))||o.advancedRepeat!==undefined&&typeof o.advancedRepeat!=='boolean'||o.advancedRepeat&&o.advancedMode!=='sandbox'||o.advancedRepeat&&!owners.includes(o.advancedRepeatOwner)||!o.advancedRepeat&&o.advancedRepeatOwner!==undefined||o.advancedUnlimited!==undefined&&typeof o.advancedUnlimited!=='boolean'||o.advancedUnlimited&&o.advancedMode!=='sandbox'||o.advancedUnlimited&&o.advancedRepeat||o.advancedUnlimited&&!owners.includes(o.advancedUnlimitedOwner)||!o.advancedUnlimited&&o.advancedUnlimitedOwner!==undefined)throw Error('advanced configuration');
 const loadouts={};
 for(const okey of owners.slice().sort(sort)){const load=o.advancedLoadouts[okey]??{};if(!load||Array.isArray(load)||typeof load!=='object'||Object.keys(load).some(k=>!Object.hasOwn(ADVANCED_SKILLS,k)||!Number.isInteger(load[k])||load[k]<1||load[k]>3)||o.advancedMode==='normal'&&Object.keys(load).length>1)throw Error('advanced loadout');loadouts[okey]=Object.fromEntries(Object.keys(load).sort(sort).map(k=>[k,load[k]]));}
 return {advancedMode:o.advancedMode,advancedLoadouts:loadouts,advancedRepeat:o.advancedRepeat??false,...(o.advancedRepeat?{advancedRepeatOwner:o.advancedRepeatOwner}:{}),advancedUnlimited:o.advancedUnlimited??false,...(o.advancedUnlimited?{advancedUnlimitedOwner:o.advancedUnlimitedOwner}:{})};
}
export function initializeAdvanced(s){s.advanced={used:Object.fromEntries(s.map.owners.map(o=>[o,{}])),effects:[]};for(const o of s.map.owners)s.ledger[o].skillSpent=0;}
export const advancedPin=s=>isAdvanced(s)?{advancedPin:{rules:s.rules,mode:s.config.advancedMode,loadouts:s.config.advancedLoadouts,repeat:s.config.advancedRepeat,repeatOwner:s.config.advancedRepeatOwner??null,unlimited:s.config.advancedUnlimited,unlimitedOwner:s.config.advancedUnlimitedOwner??null,...(isUnified(s)?{treeMode:s.config.treeMode,treeLoadouts:s.config.treeLoadouts,...(s.config.treeOverdrive?{overdrive:s.config.treeOverdrive}: {})}: {})}}:{};
const eligible=(s,n,owner,role,allowGoal=false)=>n&&n.owner===owner&&n.supplied&&(!protectedSite(s,n)||allowGoal&&isObjectiveSupport(s)&&s.map.protectedSites.includes(n.id))&&(!role||n.type===role);
const position=(s,f)=>{if(!f.route)return {x:f.x,y:f.y};const r=f.route,start=r.holdUntil??r.start,u=Math.max(0,Math.min(r.end-start,s.tick-start)),d=r.end-start;return {x:r.from.x+Math.trunc((r.to.x-r.from.x)*u/d),y:r.from.y+Math.trunc((r.to.y-r.from.y)*u/d)}};
function available(s,owner,key){const last=s.advanced.used[owner][key];return s.config.advancedUnlimited&&owner===s.config.advancedUnlimitedOwner||last===undefined||s.config.advancedRepeat&&owner===s.config.advancedRepeatOwner&&s.tick>=last+400;}
const activeEffect=(s,owner,key)=>s.advanced.effects.find(e=>e.owner===owner&&e.skill===key&&s.tick<e.endTick);
export function quoteAdvanced(s,c,maxCommands=4096){
 if(!isAdvanced(s))return fail('advanced-disabled');if(s.tick>=s.config.maxTicks)return fail('ended');
 if(!c||c.kind!=='advanced'||!idok(c.id)||!idok(c.siteId)||!s.map.owners.includes(c.owner)||!Object.hasOwn(ADVANCED_SKILLS,c.skill))return fail('command');
 if(s.commands.length>=maxCommands||s.commands.some(x=>x.id===c.id))return fail('duplicate-or-limit');
 const level=s.config.advancedLoadouts[c.owner][c.skill];if(!level)return fail('not-equipped');if(!available(s,c.owner,c.skill))return fail('charge-spent-or-cooldown');
 const def=ADVANCED_SKILLS[c.skill],v=def.levels[level-1],n=site(s,c.siteId),cost=s.config.advancedUnlimited&&c.owner===s.config.advancedUnlimitedOwner?0:v.cost;
 if(!eligible(s,n,c.owner,def.role,c.skill==='foldspace'||c.skill==='horizon'))return fail('ineligible-source');if(n.units<cost+6)return fail('insufficient-reserve');
 let destinations=[],donors=[],fleets=[],endTick=null;
 if(c.skill==='foldspace'){
  if(!Array.isArray(c.destinations)||!c.destinations.length||c.destinations.length>v.targets||c.destinations.some(z=>!z||!idok(z.id)||!Number.isInteger(z.units)||z.units<1)||new Set(c.destinations.map(z=>z.id)).size!==c.destinations.length)return fail('destinations');
  destinations=c.destinations.map(z=>({id:z.id,units:z.units})).sort((a,b)=>sort(a.id,b.id));const total=destinations.reduce((a,z)=>a+z.units,0);
  if(total>v.units||n.units-cost-total<6||s.fleets.length+destinations.length>512)return fail('transfer-limit');
  if(destinations.some(z=>z.id===n.id||!eligible(s,site(s,z.id),c.owner,null,true)||distance(n,site(s,z.id))>v.range))return fail('ineligible-destination');
  endTick=s.tick+v.travel;
 }else if(c.skill==='starforge'){
  if(activeEffect(s,c.owner,c.skill))return fail('already-active');
  if(!Array.isArray(c.donors)||!c.donors.length||c.donors.length>v.donors||!c.donors.every(idok)||new Set(c.donors).size!==c.donors.length||c.donors.some(id=>id===n.id||!eligible(s,site(s,id),c.owner)))return fail('ineligible-donor');
  donors=c.donors.slice().sort(sort);endTick=s.tick+v.duration;
 }else {
  if(!Array.isArray(c.fleets)||!c.fleets.length||new Set(c.fleets).size!==c.fleets.length||!c.fleets.every(Number.isSafeInteger))return fail('fleets');
  const ids=c.fleets.slice().sort((a,b)=>a-b),selected=ids.map(id=>s.fleets.find(f=>f.id===id));
  if(selected.some(f=>!f||f.owner===c.owner||!f.route||f.route.end<=s.tick||distance(n,position(s,f))>v.radius))return fail('ineligible-fleet');
  if(selected.reduce((a,f)=>a+f.units,0)>v.units)return fail('interception-limit');
  // A fleet may be affected once during its current order. Enemy may issue a new paid redirect to escape.
  if(selected.some(f=>s.advanced.effects.some(e=>e.skill==='horizon'&&e.fleet===f.id&&s.tick<e.endTick)))return fail('already-affected');
  fleets=selected.map(f=>({id:f.id,units:f.units,owner:f.owner,position:position(s,f),arrival:f.route.end,delay:v.delay,hold:v.hold}));endTick=s.tick+v.delay;
 }
 if(endTick>s.config.maxTicks)return fail('not-enough-time');
 const stamp=JSON.stringify({tick:s.tick,revision:s.commands.length,...advancedPin(s),owner:c.owner,siteId:n.id,skill:c.skill,level,cost,units:n.units,destinations,donors,fleets,endTick});
 return {ok:true,skill:c.skill,level,siteId:n.id,cost,reserve:n.units-cost-destinations.reduce((a,z)=>a+z.units,0),destinations,donors,fleets,endTick,stamp,terms:clone(v)};
}
export function submitAdvanced(s,c,maxCommands=4096){
 const q=quoteAdvanced(s,c,maxCommands);if(!q.ok)return q;if(q.stamp!==c.stamp)return fail('stale-quote');
 const n=site(s,q.siteId);n.units-=q.cost;s.ledger[c.owner].invested+=q.cost;s.ledger[c.owner].skillSpent+=q.cost;s.advanced.used[c.owner][c.skill]=s.tick;
 if(c.skill==='foldspace')for(const z of q.destinations){const dest=site(s,z.id);n.units-=z.units;s.ledger[c.owner].launched+=z.units;const f={id:s.nextFleet++,owner:c.owner,units:z.units,x:n.x,y:n.y,route:{from:{x:n.x,y:n.y},to:{x:dest.x,y:dest.y},start:s.tick,end:q.endTick,target:{kind:'site',id:z.id}}};s.fleets.push(f);s.events.push({tick:s.tick,kind:'foldspace-launch',owner:c.owner,site:n.id,dest:z.id,fleet:f.id,units:z.units,arrival:q.endTick});}
 else if(c.skill==='starforge')s.advanced.effects.push({skill:c.skill,owner:c.owner,site:n.id,donors:q.donors,startTick:s.tick,endTick:q.endTick});
 else for(const z of q.fleets){const f=s.fleets.find(f=>f.id===z.id),r=f.route;f.x=z.position.x;f.y=z.position.y;f.route={from:z.position,to:r.to,start:s.tick,end:r.end+z.delay,target:r.target,...(z.hold?{holdUntil:s.tick+z.hold}:{})};s.advanced.effects.push({skill:c.skill,owner:c.owner,site:n.id,fleet:f.id,startTick:s.tick,endTick:q.endTick});s.events.push({tick:s.tick,kind:'horizon-shift',owner:c.owner,fleet:f.id,fleetOwner:f.owner,units:f.units,previousArrival:z.arrival,arrival:f.route.end,holdUntil:f.route.holdUntil??null});}
 s.commands.push({kind:'advanced',id:c.id,owner:c.owner,siteId:c.siteId,skill:c.skill,...(c.skill==='foldspace'?{destinations:q.destinations}:c.skill==='starforge'?{donors:q.donors}:{fleets:q.fleets.map(f=>f.id)}),tick:s.tick,stamp:q.stamp});
 s.events.push({tick:s.tick,kind:'advanced-cast',skill:c.skill,level:q.level,owner:c.owner,site:n.id,cost:q.cost,endTick:q.endTick});
 return {...q,stamp:undefined};
}
export function advancedTick(s){if(!isAdvanced(s))return;for(const e of s.advanced.effects){const n=site(s,e.site);if(e.skill==='starforge'&&!eligible(s,n,e.owner,'forge'))e.endTick=Math.min(s.tick,e.endTick);if(e.skill==='horizon'&&!s.fleets.some(f=>f.id===e.fleet))e.endTick=Math.min(s.tick,e.endTick);}
 s.advanced.effects=s.advanced.effects.filter(e=>{if(s.tick<e.endTick)return true;s.events.push({tick:s.tick,kind:'advanced-ended',skill:e.skill,owner:e.owner,site:e.site});return false;});
}
export function advancedGrowthTarget(s,donor,stats){if(!isAdvanced(s))return donor;const e=s.advanced.effects.find(e=>e.skill==='starforge'&&e.owner===donor.owner&&e.donors.includes(donor.id)&&s.tick<e.endTick);if(!e||!eligible(s,donor,e.owner))return donor;const dest=site(s,e.site);return eligible(s,dest,e.owner,'forge')&&dest.units<stats(dest).cap?dest:donor;}
export function advancedView(s){return isAdvanced(s)?{mode:s.config.advancedMode,loadouts:clone(s.config.advancedLoadouts),repeat:s.config.advancedRepeat,repeatOwner:s.config.advancedRepeatOwner??null,unlimited:s.config.advancedUnlimited,unlimitedOwner:s.config.advancedUnlimitedOwner??null,used:clone(s.advanced.used),effects:clone(s.advanced.effects),spent:Object.fromEntries(s.map.owners.map(o=>[o,s.ledger[o].skillSpent]))}:null;}
// Deterministic transparent legal suggestions, caller chooses whether to submit. No free effects.
export function legalAdvanced(s,owner,prefix='advanced-'+s.commands.length){
 if(!isAdvanced(s)||!s.map.owners.includes(owner))return [];const rows=[];
 for(const skill of Object.keys(s.config.advancedLoadouts[owner]))for(const n of s.sites.filter(n=>eligible(s,n,owner,ADVANCED_SKILLS[skill].role,skill==='foldspace'||skill==='horizon'))){
 const v=ADVANCED_SKILLS[skill].levels[s.config.advancedLoadouts[owner][skill]-1];let c={kind:'advanced',id:prefix+'-'+(rows.length+1),owner,siteId:n.id,skill};
 if(skill==='foldspace'){const candidates=s.sites.filter(z=>z.id!==n.id&&eligible(s,z,owner,null,true)&&distance(n,z)<=v.range).sort((a,b)=>a.units-b.units||sort(a.id,b.id)).slice(0,v.targets);let left=Math.min(v.units,n.units-(s.config.advancedUnlimited&&owner===s.config.advancedUnlimitedOwner?0:v.cost)-6);c.destinations=[];for(const z of candidates){let units=Math.ceil(left/(candidates.length-c.destinations.length));if(units>0){c.destinations.push({id:z.id,units});left-=units;}}}
 else if(skill==='starforge'){c.donors=s.sites.filter(z=>z.id!==n.id&&eligible(s,z,owner)).sort((a,b)=>b.units-a.units||sort(a.id,b.id)).slice(0,v.donors).map(z=>z.id);}
 else {let left=v.units;c.fleets=[];for(const f of s.fleets.filter(f=>f.owner!==owner&&f.route&&distance(n,position(s,f))<=v.radius).sort((a,b)=>a.route.end-b.route.end||a.id-b.id))if(f.units<=left){c.fleets.push(f.id);left-=f.units;}}
 const quote=quoteAdvanced(s,c);if(quote.ok)rows.push({command:c,quote});
 }return rows;}
