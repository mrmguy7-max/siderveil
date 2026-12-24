import {init,step,quote,submit,view,serialize,conservation,COMBINED_RULES} from './free-space-core.mjs';
import {hasForces} from './spatial-objective.mjs';
export const SEQUENCE_RULES='siderveil-spatial-supplied-sequence-pilot-1';
const clone=x=>JSON.parse(JSON.stringify(x));const freeze=x=>{if(x&&typeof x==='object'){for(const v of Object.values(x))freeze(v);Object.freeze(x);}return x;};const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);const int=(n,min,max)=>Number.isSafeInteger(n)&&n>=min&&n<=max;const bad=reason=>({ok:false,reason});
function validate(spec){
 if(!spec||typeof spec.id!=='string'||!int(spec.revision,1,100)||typeof spec.title!=='string'||spec.map.id!==spec.id||!spec.map.owners.includes(spec.player))throw Error('scenario-identity');
 const b=init(spec.map,spec.config),o=spec.objective;if(b.rules!==COMBINED_RULES)throw Error('combined-required');
 if(o?.kind!=='sequence'||Object.keys(o).sort().join(',')!=='conquestFallback,kind,requiresSupply,sites,steps'||o.requiresSupply!==true||typeof o.conquestFallback!=='boolean'||!Array.isArray(o.steps)||!int(o.steps.length,2,3))throw Error('sequence-schema');
 const flat=[];for(const s of o.steps){if(Object.keys(s).sort().join(',')!=='sites,ticks'||!Array.isArray(s.sites)||!int(s.sites.length,1,2)||!int(s.ticks,20,b.config.maxTicks))throw Error('sequence-step');for(const id of s.sites){if(!b.map.sites.some(n=>n.id===id)||!b.map.protectedSites.includes(id)||flat.includes(id))throw Error('sequence-goal');flat.push(id);}}
 if(!eq(flat,o.sites)||o.steps.reduce((n,s)=>n+s.ticks,0)>b.config.maxTicks)throw Error('sequence-order');
 return freeze({...clone(spec),map:b.map,config:b.config});
}
export function createSequenceRegistry(specs){
 const catalogue=freeze(specs.map(validate));if(new Set(catalogue.map(m=>m.id)).size!==catalogue.length)throw Error('duplicate-scenario');
 const get=id=>catalogue.find(m=>m.id===id);
 const held=(b,stage,owner)=>stage.sites.every(id=>b.sites.some(n=>n.id===id&&n.owner===owner&&n.supplied));
 function evaluate(s){
  if(s.result)return;const b=s.battle,o=s.objective;
  for(const owner of b.map.owners){
   const p=s.progress[owner];
   const lost=o.steps.slice(0,p.stage).findIndex(stage=>!held(b,stage,owner));
   if(lost!==-1){s.sequenceEvents.push({tick:b.tick,owner,kind:'reset',from:p.stage,to:lost});p.stage=lost;p.since=null;}
   const stage=o.steps[p.stage];if(!stage||p.lastClaimTick===b.tick)continue;
   if(!held(b,stage,owner)){if(p.since!==null)s.sequenceEvents.push({tick:b.tick,owner,kind:'interrupted',stage:p.stage});p.since=null;continue;}
   if(p.since===null)p.since=b.tick;
   if(b.tick-p.since>=stage.ticks){s.sequenceEvents.push({tick:b.tick,owner,kind:'claimed',stage:p.stage,sites:[...stage.sites]});p.stage++;p.since=null;p.lastClaimTick=b.tick;if(p.stage===o.steps.length){s.result={winner:owner,reason:'sequence',tick:b.tick,signature:true};return;}}
  }
  const alive=b.map.owners.filter(owner=>hasForces(b,owner));if(!alive.length){s.result={winner:null,reason:'mutual-elimination',tick:b.tick,signature:false};return;}
  if(alive.length===1&&o.conquestFallback){s.result={winner:alive[0],reason:'conquest',tick:b.tick,signature:false};return;}
  if(b.tick>=b.config.maxTicks)s.result={winner:null,reason:'time-limit',tick:b.tick,signature:false};
 }
 function begin(id){const m=get(id);if(!m)throw Error('unknown-scenario');const b=init(m.map,m.config),s={schema:1,rules:SEQUENCE_RULES,id,revision:m.revision,player:m.player,objective:clone(m.objective),progress:Object.fromEntries(b.map.owners.map(o=>[o,{stage:0,since:null,lastClaimTick:null}])),sequenceEvents:[],result:null,battle:b};evaluate(s);return s;}
 function advance(s,ticks=1){if(!int(ticks,0,36000))throw Error('ticks');for(let i=0;i<ticks&&!s.result;i++){step(s.battle,1);evaluate(s);}return s;}
 const canSurrender=s=>!s.result&&!hasForces(s.battle,s.player);
 function surrender(s,owner){if(owner!==s.player||!canSurrender(s))return bad('surrender-unavailable');s.result={winner:null,reason:'eliminated-surrender',tick:s.battle.tick,signature:false};return {ok:true,result:clone(s.result)};}
 const authority=(s,c,origin)=>c&&s.battle.map.owners.includes(c.owner)&&['player','rival'].includes(origin)&&(origin==='player')===(c.owner===s.player);
 function submitOrder(s,c,origin='player'){if(s.result)return bad('finished');if(!authority(s,c,origin))return bad('owner-authority');const a=submit(s.battle,c);if(a.ok)evaluate(s);return a;}
 function quoteOrder(s,c,origin='player'){if(s.result)return bad('finished');return authority(s,c,origin)?quote(s.battle,c):bad('owner-authority');}
 function snapshot(s){const b=view(s.battle),o=s.objective;return {...b,objectiveRules:SEQUENCE_RULES,scenarioId:s.id,revision:s.revision,player:s.player,objective:clone(o),sequenceProgress:Object.fromEntries(s.battle.map.owners.map(owner=>{const p=s.progress[owner];return [owner,{completed:p.stage,current:p.stage===o.steps.length?null:p.stage,elapsed:p.since===null?0:Math.min(o.steps[p.stage]?.ticks??0,b.tick-p.since),required:o.steps[p.stage]?.ticks??0,claimed:o.steps.slice(0,p.stage).flatMap(x=>x.sites)}];})),sequenceEvents:clone(s.sequenceEvents),canSurrender:canSurrender(s),ended:!!s.result,result:clone(s.result)};}
 function save(s){return JSON.stringify({...s,battle:serialize(s.battle)});}
 function restore(raw){try{
  if(typeof raw!=='string'||raw.length>9*1024*1024)return null;const x=JSON.parse(raw);if(x.rules!==SEQUENCE_RULES||x.schema!==1||typeof x.battle!=='string')return null;
  const spec=get(x.id);if(!spec||x.revision!==spec.revision)return null;const prior=JSON.parse(x.battle);if(!Array.isArray(prior.commands)||prior.commands.length>4096||!int(prior.tick,0,spec.config.maxTicks))return null;
  const s=begin(x.id);for(const c of prior.commands){if(!int(c.tick,s.battle.tick,prior.tick))return null;advance(s,c.tick-s.battle.tick);if(s.battle.tick!==c.tick||!submitOrder(s,c,c.owner===s.player?'player':'rival').ok)return null;}
  advance(s,prior.tick-s.battle.tick);if(x.result?.reason==='eliminated-surrender'&&!surrender(s,s.player).ok)return null;if(!eq(conservation(s.battle),conservation(prior)))return null;return save(s)===raw?s:null;
 }catch{return null;}}
 return {catalogue,begin,advance,quote:quoteOrder,submit:submitOrder,view:snapshot,canSurrender,surrender,serialize:save,restore};
}
