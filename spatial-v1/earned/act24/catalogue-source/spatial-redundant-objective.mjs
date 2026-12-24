import {init,step,quote,submit,view,serialize,conservation,COMBINED_RULES} from './free-space-core.mjs';
import {hasForces} from './spatial-objective.mjs';
export const REDUNDANT_RULES='siderveil-spatial-redundant-supply-pilot-1';
const clone=x=>JSON.parse(JSON.stringify(x));const freeze=x=>{if(x&&typeof x==='object'){for(const v of Object.values(x))freeze(v);Object.freeze(x);}return x;};const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);const int=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;const bad=reason=>({ok:false,reason});
// Max two edge-distinct paths with disjoint non-Core intermediate sites.
// Same end Core is allowed: path redundancy, not necessarily independent root redundancy.
// Root is a terminal only; no free route through neutral/hostile sites.
export function countRedundantRoutes(b,goal,owner){
 const g=b.sites.find(n=>n.id===goal);if(!g||g.owner!==owner||!g.supplied||g.type==='core')return 0;
 const owned=new Map(b.sites.filter(n=>n.owner===owner).map(n=>[n.id,n]));const edges=new Map(),adj=new Map();const key=(a,c)=>a+'|'+c;
 function arc(a,c,capacity){if(!adj.has(a))adj.set(a,new Set());if(!adj.has(c))adj.set(c,new Set());adj.get(a).add(c);adj.get(c).add(a);edges.set(key(a,c),(edges.get(key(a,c))??0)+capacity);if(!edges.has(key(c,a)))edges.set(key(c,a),0);}
 const inside=id=>id+':i',outside=id=>id+':o',sink='@root',source=outside(goal);
 for(const [id,n] of owned){arc(inside(id),outside(id),id===goal||n.type==='core'?2:1);if(n.type==='core')arc(outside(id),sink,2);}
 for(const [a,c] of b.map.supplyLinks){if(!owned.has(a)||!owned.has(c))continue;if(owned.get(a).type!=='core'&&c!==goal)arc(outside(a),inside(c),1);if(owned.get(c).type!=='core'&&a!==goal)arc(outside(c),inside(a),1);}
 let total=0;while(total<2){const prev=new Map([[source,null]]),q=[source];for(let i=0;i<q.length&&!prev.has(sink);i++){const u=q[i];for(const v of adj.get(u)??[])if(!prev.has(v)&&(edges.get(key(u,v))??0)>0){prev.set(v,u);q.push(v);}}
  if(!prev.has(sink))break;for(let v=sink;v!==source;){const u=prev.get(v);edges.set(key(u,v),edges.get(key(u,v))-1);edges.set(key(v,u),edges.get(key(v,u))+1);v=u;}total++;
 }return total;
}
function validate(spec){
 if(!spec||typeof spec.id!=='string'||!int(spec.revision,1,100)||typeof spec.title!=='string'||spec.map.id!==spec.id||!spec.map.owners.includes(spec.player))throw Error('scenario-identity');
 const b=init(spec.map,spec.config),o=spec.objective;if(b.rules!==COMBINED_RULES)throw Error('combined-required');
 if(o?.kind!=='redundant-hold'||Object.keys(o).sort().join(',')!=='conquestFallback,kind,requiredRoutes,requiresSupply,sites,ticks'||o.requiresSupply!==true||o.requiredRoutes!==2||typeof o.conquestFallback!=='boolean'||!Array.isArray(o.sites)||!int(o.sites.length,1,2)||new Set(o.sites).size!==o.sites.length||!int(o.ticks,20,b.config.maxTicks))throw Error('redundancy-schema');
 if(!o.sites.every(id=>b.map.protectedSites.includes(id)&&b.map.sites.some(n=>n.id===id&&n.type!=='core')))throw Error('redundancy-goal');
 return freeze({...clone(spec),map:b.map,config:b.config});
}
export function createRedundantRegistry(specs){
 const catalogue=freeze(specs.map(validate));if(new Set(catalogue.map(m=>m.id)).size!==catalogue.length)throw Error('duplicate-scenario');const get=id=>catalogue.find(m=>m.id===id);
 function evaluate(s){
  if(s.result)return;const b=s.battle,o=s.objective,topology=b.sites.map(n=>[n.id,n.owner,n.type,n.supplied?1:0].join(':')).join('|');
  if(topology!==s.topologyKey){s.topologyKey=topology;for(const id of o.sites)for(const owner of b.map.owners){const before=s.routeCounts[owner][id],after=countRedundantRoutes(b,id,owner);if(before!==after){s.redundancyEvents.push({tick:b.tick,kind:'route-change',owner,site:id,before,after});s.routeCounts[owner][id]=after;}}}
  for(const owner of b.map.owners){const ok=o.sites.every(id=>s.routeCounts[owner][id]>=o.requiredRoutes);if(ok){if(s.holdSince[owner]===null)s.holdSince[owner]=b.tick;if(b.tick-s.holdSince[owner]>=o.ticks){s.result={winner:owner,reason:'redundant-hold',tick:b.tick,signature:true};return;}}else if(s.holdSince[owner]!==null){s.redundancyEvents.push({tick:b.tick,kind:'hold-reset',owner,elapsed:b.tick-s.holdSince[owner]});s.holdSince[owner]=null;}}
  const alive=b.map.owners.filter(owner=>hasForces(b,owner));if(!alive.length){s.result={winner:null,reason:'mutual-elimination',tick:b.tick,signature:false};return;}
  if(alive.length===1&&o.conquestFallback){s.result={winner:alive[0],reason:'conquest',tick:b.tick,signature:false};return;}
  if(b.tick>=b.config.maxTicks)s.result={winner:null,reason:'time-limit',tick:b.tick,signature:false};
 }
 function begin(id){const m=get(id);if(!m)throw Error('unknown-scenario');const b=init(m.map,m.config),s={schema:1,rules:REDUNDANT_RULES,id,revision:m.revision,player:m.player,objective:clone(m.objective),holdSince:Object.fromEntries(b.map.owners.map(o=>[o,null])),routeCounts:Object.fromEntries(b.map.owners.map(o=>[o,Object.fromEntries(m.objective.sites.map(id=>[id,0]))])),topologyKey:null,redundancyEvents:[],result:null,battle:b};evaluate(s);return s;}
 function advance(s,ticks=1){if(!int(ticks,0,36000))throw Error('ticks');for(let i=0;i<ticks&&!s.result;i++){step(s.battle,1);evaluate(s);}return s;}
 const canSurrender=s=>!s.result&&!hasForces(s.battle,s.player);
 function surrender(s,owner){if(owner!==s.player||!canSurrender(s))return bad('surrender-unavailable');s.result={winner:null,reason:'eliminated-surrender',tick:s.battle.tick,signature:false};return {ok:true,result:clone(s.result)};}
 const authority=(s,c,origin)=>c&&s.battle.map.owners.includes(c.owner)&&['player','rival'].includes(origin)&&(origin==='player')===(c.owner===s.player);
 function submitOrder(s,c,origin='player'){if(s.result)return bad('finished');if(!authority(s,c,origin))return bad('owner-authority');const a=submit(s.battle,c);if(a.ok)evaluate(s);return a;}
 function quoteOrder(s,c,origin='player'){if(s.result)return bad('finished');return authority(s,c,origin)?quote(s.battle,c):bad('owner-authority');}
 function snapshot(s){const b=view(s.battle),o=s.objective;return {...b,objectiveRules:REDUNDANT_RULES,scenarioId:s.id,revision:s.revision,player:s.player,objective:clone(o),routeCounts:clone(s.routeCounts),holdProgress:Object.fromEntries(s.battle.map.owners.map(owner=>[owner,s.holdSince[owner]===null?0:Math.min(o.ticks,b.tick-s.holdSince[owner])])),redundancyEvents:clone(s.redundancyEvents),canSurrender:canSurrender(s),ended:!!s.result,result:clone(s.result)};}
 function save(s){return JSON.stringify({...s,battle:serialize(s.battle)});}
 function restore(raw){try{if(typeof raw!=='string'||raw.length>9*1024*1024)return null;const x=JSON.parse(raw);if(x.rules!==REDUNDANT_RULES||x.schema!==1||typeof x.battle!=='string')return null;const spec=get(x.id);if(!spec||x.revision!==spec.revision)return null;const prior=JSON.parse(x.battle);if(!Array.isArray(prior.commands)||prior.commands.length>4096||!int(prior.tick,0,spec.config.maxTicks))return null;const s=begin(x.id);for(const c of prior.commands){if(!int(c.tick,s.battle.tick,prior.tick))return null;advance(s,c.tick-s.battle.tick);if(s.battle.tick!==c.tick||!submitOrder(s,c,c.owner===s.player?'player':'rival').ok)return null;}advance(s,prior.tick-s.battle.tick);if(x.result?.reason==='eliminated-surrender'&&!surrender(s,s.player).ok)return null;if(!eq(conservation(s.battle),conservation(prior)))return null;return save(s)===raw?s:null;}catch{return null;}}
 return {catalogue,begin,advance,quote:quoteOrder,submit:submitOrder,view:snapshot,canSurrender,surrender,serialize:save,restore};
}
