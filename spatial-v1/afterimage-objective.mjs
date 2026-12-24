import * as core from './free-space-core.mjs';import {countRedundantRoutes} from './spatial-redundant-objective.mjs';
export const AFTERIMAGE_RULES='siderveil-spatial-afterimage-contracts-1';
const clone=x=>JSON.parse(JSON.stringify(x)),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),bad=reason=>({ok:false,reason}),int=(n,a,b)=>Number.isSafeInteger(n)&&n>=a&&n<=b;
const freeze=x=>{if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x)}return x};
const owned=(b,id,owner)=>b.sites.some(n=>n.id===id&&n.owner===owner&&n.supplied),has=(b,owner)=>b.sites.some(n=>n.owner===owner)||b.fleets.some(f=>f.owner===owner&&f.units>0);
// Distinct root max-flow: root contributes at most one terminal path, and no shared interior vertex or edge.
export function countDistinctRoots(b,goal,owner){
 const g=b.sites.find(n=>n.id===goal);if(!g||g.owner!==owner||!g.supplied||g.type==='core')return 0;
 const owned=new Map(b.sites.filter(n=>n.owner===owner).map(n=>[n.id,n])),edges=new Map(),adj=new Map(),key=(a,c)=>a+'|'+c;
 function arc(a,c,capacity){if(!adj.has(a))adj.set(a,new Set());if(!adj.has(c))adj.set(c,new Set());adj.get(a).add(c);adj.get(c).add(a);edges.set(key(a,c),(edges.get(key(a,c))??0)+capacity);if(!edges.has(key(c,a)))edges.set(key(c,a),0);}
 const inside=id=>id+':i',outside=id=>id+':o',sink='@root',source=outside(goal);
 for(const [id,n] of owned){arc(inside(id),outside(id),id===goal?2:1);if(n.type==='core')arc(outside(id),sink,1);}
 for(const [a,c] of b.map.supplyLinks){if(!owned.has(a)||!owned.has(c))continue;if(owned.get(a).type!=='core'&&c!==goal)arc(outside(a),inside(c),1);if(owned.get(c).type!=='core'&&a!==goal)arc(outside(c),inside(a),1);}
 let total=0;while(total<2){const prev=new Map([[source,null]]),q=[source];for(let i=0;i<q.length&&!prev.has(sink);i++)for(const v of adj.get(q[i])??[])if(!prev.has(v)&&(edges.get(key(q[i],v))??0)>0){prev.set(v,q[i]);q.push(v);}
 if(!prev.has(sink))break;for(let v=sink;v!==source;){const u=prev.get(v);edges.set(key(u,v),edges.get(key(u,v))-1);edges.set(key(v,u),edges.get(key(v,u))+1);v=u;}total++;}
 return total;
}
function validate(s){
 const b=core.init(s.map,s.config),o=s.objective,site=id=>b.sites.find(n=>n.id===id);
 if(b.rules!==core.OBJECTIVE_SUPPORT_RULES||s.id!==s.map.id||!int(s.revision,1,100)||!b.map.owners.includes(s.player)||!['investment','relief','fourfold','dual-root','braided','branch-proof'].includes(o.kind)||!o.requiresSupply||!o.conquestFallback||!Array.isArray(o.sites)||!o.sites.length||new Set(o.sites).size!==o.sites.length||!o.sites.every(id=>b.map.protectedSites.includes(id)&&site(id)&&site(id).type!=='core')||!int(o.ticks,20,b.config.maxTicks))throw Error('contract-schema');
 const extra={investment:['investmentSite','level'],relief:['preserve'],fourfold:[], 'dual-root':[],braided:['first','second','firstTicks'],'branch-proof':['minimumEffect']}[o.kind];
 if(!same(Object.keys(o).sort(),['kind','sites','ticks','requiresSupply','conquestFallback',...extra].sort())||o.requiresSupply!==true||o.conquestFallback!==true||o.sites.length!==(['fourfold','braided'].includes(o.kind)?2:1))throw Error('exact-contract-shape');
 if(o.kind==='dual-root'&&b.sites.filter(n=>n.type==='core'&&n.owner===s.player).length<2)throw Error('distinct-root-start');
 if(o.kind==='investment'&&(!site(o.investmentSite)||site(o.investmentSite).type!=='forge'||b.map.protectedSites.includes(o.investmentSite)||!int(o.level,2,3)))throw Error('investment-schema');
 if(o.kind==='relief'&&(!Array.isArray(o.preserve)||o.preserve.length!==2||new Set(o.preserve).size!==2||!o.preserve.every(id=>site(id)?.owner===s.player&&!site(id).supplied)))throw Error('relief-schema');
 if(o.kind==='fourfold'&&b.map.owners.length!==4)throw Error('fourfold-schema');
 if(o.kind==='braided'&&(o.sites.length!==2||o.first===o.second||!o.sites.includes(o.first)||!o.sites.includes(o.second)||!int(o.firstTicks,20,b.config.maxTicks)))throw Error('braid-schema');
 if(o.kind==='branch-proof'&&!int(o.minimumEffect,1,30))throw Error('skill-schema');
 return freeze({...clone(s),map:b.map,config:b.config});
}
export function createAfterimageRegistry(specs){
 const catalogue=freeze(specs.map(validate));if(new Set(catalogue.map(x=>x.id)).size!==catalogue.length)throw Error('duplicate-contract');
 const get=id=>catalogue.find(m=>m.id===id);
 function evaluate(s){
  if(s.result)return;const b=s.battle,o=s.objective,p=s.player;
  for(const e of b.events.slice(s.eventCursor)){
   if(e.kind==='dispatch'&&e.owner===p&&e.units>0)s.paidPlayer=true;
 if(o.kind==='investment'&&e.kind==='development-complete'&&e.site===o.investmentSite&&e.action==='upgrade'&&e.level>=o.level)s.invested[e.owner]=true;
   if(o.kind==='relief'&&e.kind==='capture'&&o.preserve.includes(e.site)&&e.from===p&&e.to!==p){if(!s.reliefLost.includes(e.site)){s.reliefLost.push(e.site);s.contractEvents.push({tick:e.tick,kind:'relief-lost',site:e.site});}}
   if(o.kind==='branch-proof'&&e.owner===p){
    if(e.kind==='foldspace-launch'&&o.sites.includes(e.dest))s.foldspace[e.fleet]=e.units;
    if(e.kind==='starforge-production')s.effects.bloom+=e.units;
    if(e.kind==='horizon-shift'&&e.arrival>e.previousArrival)s.effects.aegis+=e.units;
   }
   if(o.kind==='branch-proof'&&e.kind==='arrival'&&e.owner===p&&o.sites.includes(e.site)){for(const f of e.incoming)if(f.owner===p&&s.foldspace[f.id]){s.effects.weave+=Math.min(f.units,s.foldspace[f.id]);delete s.foldspace[f.id];}}
  }
  s.eventCursor=b.events.length;
  if(['dual-root','braided'].includes(o.kind)){const topo=b.sites.map(n=>[n.id,n.owner,n.type,n.supplied?1:0].join(':')).join('|');if(topo!==s.topologyKey){s.topologyKey=topo;for(const owner of b.map.owners){const goal=o.kind==='braided'?o.first:o.sites[0],before=s.routeCounts[owner],after=o.kind==='dual-root'?countDistinctRoots(b,goal,owner):countRedundantRoutes(b,goal,owner);s.routeCounts[owner]=after;if(before!==after)s.contractEvents.push({tick:b.tick,kind:'route-change',owner,site:goal,before,after});}}}
  for(const owner of b.map.owners){
   let ready=o.sites.every(id=>owned(b,id,owner)),duration=o.ticks;
   if(o.kind==='investment'){const n=b.sites.find(n=>n.id===o.investmentSite);ready=ready&&owned(b,o.investmentSite,owner)&&s.invested[owner]&&n.development.level>=o.level;}
   if(o.kind==='relief')ready=ready&&o.preserve.every(id=>owned(b,id,owner))&&(owner!==p||!s.reliefLost.length);
   if(o.kind==='dual-root')ready=ready&&s.routeCounts[owner]>=2;
   if(o.kind==='branch-proof'&&owner===p){const branch=b.config.treeLoadouts[p]?.[0]?.branch;ready=ready&&!!branch&&s.effects[branch]>=o.minimumEffect;}
   if(o.kind==='braided'){
    const prior=s.stages[owner];
    if(s.routeCounts[owner]<2){if(prior.stage||prior.since!==null)s.contractEvents.push({tick:b.tick,kind:'braid-reset',owner});prior.stage=0;prior.since=null;prior.claimedAt=null;ready=false;}
    else if(prior.stage===0){if(prior.since===null)prior.since=b.tick;if(b.tick-prior.since>=o.firstTicks){prior.stage=1;prior.claimedAt=b.tick;s.contractEvents.push({tick:b.tick,kind:'braid-claimed',owner,site:o.first});}ready=false;}
    else ready=ready&&b.tick>prior.claimedAt&&s.routeCounts[owner]>=2;
   }
   if(owner===p&&!s.paidPlayer)ready=false;
   if(ready){if(s.holdSince[owner]===null)s.holdSince[owner]=b.tick;if(b.tick-s.holdSince[owner]>=duration){s.result={winner:owner,reason:owner===p?'mastery':'rival-objective',tick:b.tick,signature:owner===p};return;}}
   else if(s.holdSince[owner]!==null){s.contractEvents.push({tick:b.tick,kind:'hold-reset',owner,elapsed:b.tick-s.holdSince[owner]});s.holdSince[owner]=null;}
  }
  const alive=b.map.owners.filter(owner=>has(b,owner));if(!alive.length){s.result={winner:null,reason:'mutual-elimination',tick:b.tick,signature:false};return;}if(alive.length===1){s.result={winner:alive[0],reason:'conquest',tick:b.tick,signature:false};return;}
  if(b.tick>=b.config.maxTicks)s.result={winner:null,reason:'time-limit',tick:b.tick,signature:false};
 }
 function begin(id){const m=get(id);if(!m)throw Error('unknown-contract');const b=core.init(m.map,m.config),obj=()=>Object.fromEntries(b.map.owners.map(o=>[o,null])),s={schema:1,rules:AFTERIMAGE_RULES,id,revision:m.revision,player:m.player,objective:clone(m.objective),battle:b,result:null,holdSince:obj(),invested:Object.fromEntries(b.map.owners.map(o=>[o,false])),reliefLost:[],effects:{weave:0,bloom:0,aegis:0},foldspace:{},stages:Object.fromEntries(b.map.owners.map(o=>[o,{stage:0,since:null,claimedAt:null}])),routeCounts:Object.fromEntries(b.map.owners.map(o=>[o,0])),topologyKey:null,eventCursor:0,contractEvents:[],paidPlayer:false};evaluate(s);return s;}
 function advance(s,ticks=1){if(!int(ticks,0,36000))throw Error('ticks');for(let i=0;i<ticks&&!s.result;i++){core.step(s.battle,1);evaluate(s);}return s;}
 const authority=(s,c,origin)=>c&&s.battle.map.owners.includes(c.owner)&&['player','rival'].includes(origin)&&(origin==='player')===(c.owner===s.player);
 const quote=(s,c,origin='player')=>s.result?bad('finished'):authority(s,c,origin)?core.quote(s.battle,c):bad('owner-authority');
 function submit(s,c,origin='player'){if(s.result)return bad('finished');if(!authority(s,c,origin))return bad('owner-authority');const r=core.submit(s.battle,c);if(r.ok)evaluate(s);return r;}
 const canSurrender=s=>!s.result&&!has(s.battle,s.player);
 const surrender=(s,owner)=>owner===s.player&&canSurrender(s)?(s.result={winner:null,reason:'eliminated-surrender',tick:s.battle.tick,signature:false},{ok:true,result:clone(s.result)}):bad('surrender-unavailable');
 const view=s=>({...core.view(s.battle),objectiveRules:AFTERIMAGE_RULES,scenarioId:s.id,objective:clone(s.objective),result:clone(s.result),holdProgress:Object.fromEntries(s.battle.map.owners.map(o=>[o,s.holdSince[o]===null?0:s.battle.tick-s.holdSince[o]])),investment:clone(s.invested),reliefLost:clone(s.reliefLost),branchEffects:clone(s.effects),stages:clone(s.stages),routeCounts:clone(s.routeCounts),contractEvents:clone(s.contractEvents),ended:!!s.result,canSurrender:canSurrender(s),ranked:false});
 const serialize=s=>JSON.stringify({...s,battle:core.serialize(s.battle)});
 function restore(raw){try{if(typeof raw!=='string'||raw.length>9*1024*1024)return null;const x=JSON.parse(raw),spec=get(x.id);if(x.schema!==1||x.rules!==AFTERIMAGE_RULES||!spec||x.revision!==spec.revision||typeof x.battle!=='string')return null;const exact=core.restoreObjectiveSupport(x.battle,spec.map,spec.config);if(!exact||exact.commands.length>4096)return null;const s=begin(x.id);for(const c of exact.commands){if(!int(c.tick,s.battle.tick,exact.tick))return null;advance(s,c.tick-s.battle.tick);if(s.battle.tick!==c.tick||!submit(s,c,c.owner===s.player?'player':'rival').ok)return null;}advance(s,exact.tick-s.battle.tick);if(x.result?.reason==='eliminated-surrender'&&!surrender(s,s.player).ok)return null;if(!same(core.conservation(s.battle),core.conservation(exact))||core.serialize(s.battle)!==x.battle)return null;return serialize(s)===raw?s:null;}catch{return null;}}
 return {catalogue,begin,advance,quote,submit,view,canSurrender,surrender,serialize,restore};
}
