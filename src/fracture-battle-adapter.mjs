import * as base from './expedition-battle.mjs';
import * as dual from './expedition-dual-battle.mjs';
import * as micro from './expedition-dual-micro-battle.mjs';
import * as siege from './expedition-siege-battle.mjs';
import * as sequence from './expedition-split-sequence-battle.mjs';
import * as reactive from './expedition-split-reactive-sequence-battle.mjs';
import {normalizeLoadout,availableLoadouts} from './expedition-split-loadouts.mjs';
import {DOCTRINE_TREE} from './doctrines.mjs';
const engines=new Map([base,dual,micro,siege,sequence,reactive].map(x=>[x.RULES,x]));
const splitRules=new Set([sequence.RULES,reactive.RULES]),tiers=['learning','standard','expert'],policies=['expansion','defensive','cut'];
const clone=x=>JSON.parse(JSON.stringify(x)),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const freeze=x=>{if(x&&typeof x==='object'){for(const v of Object.values(x))freeze(v);Object.freeze(x)}return x};
const assert=(ok,msg)=>{if(!ok)throw TypeError(msg)},bad=reason=>({ok:false,reason});
const keyset=(x,keys)=>x&&typeof x==='object'&&!Array.isArray(x)&&same(Object.keys(x).sort(),[...keys].sort());
const idok=x=>typeof x==='string'&&/^[a-z][a-z0-9-]{0,59}$/.test(x)&&!['constructor','prototype','__proto__'].includes(x);
const seedok=x=>Number.isSafeInteger(x)&&x>=0&&x<=0xffffffff;
// Local deterministic identity, not a cryptographic anti-cheat claim. Restore
// also compares exact map/config and canonical full replay under the pinned engine.
const identity=data=>{let h=14695981039346656037n;for(const ch of JSON.stringify(data))h=BigInt.asUintN(64,(h^BigInt(ch.charCodeAt(0)))*1099511628211n);return h.toString(16).padStart(16,'0')};
const envelopeKeys=['schema','kind','frontId','revision','config','frontPin','battle'];
const configKeys=['frontId','entryId','tier','seed','doctrine','rivals'];
const optionsKeys=configKeys.filter(k=>k!=='frontId');
const ownerKeys=m=>m.factions.filter(x=>x!==m.player);
const loadout=(entry,selection)=>{const d=normalizeLoadout(selection,entry.map);assert(splitRules.has(entry.rules)||typeof d==='string','split loadout not supported by front');return d};
const entryLoadouts=e=>availableLoadouts(e.map).filter(d=>splitRules.has(e.rules)||typeof d==='string');
function chooseEngine(e){
 const eng=engines.get(e.rules),o=e.map?.objective;assert(eng&&o,'unknown front interpreter');
 assert(!Object.hasOwn(o,'routesRequired'),'unsupported redundant route flag');
 if(eng===base)assert(['conquest','hold','circuit','commit'].includes(o.kind)&&!o.siteGoals,'base objective mismatch');
 if(eng===dual||eng===micro)assert(o.kind==='commit'&&o.siteGoals,'dual objective mismatch');
 if(eng===siege)assert(o.kind==='relief','siege objective mismatch');
 if(eng===sequence||eng===reactive)assert(o.kind==='sequence','sequence objective mismatch');
 return eng;
}
function economy(m){const r={};for(const n of m.nodes){const key=(n.owner??'neutral')+'|'+n.type;const z=r[key]??{nodes:0,units:0};z.nodes++;z.units+=n.units;r[key]=z;}return Object.fromEntries(Object.entries(r).sort(([a],[b])=>a<b?-1:a>b?1:0));}
const prefix=(a,b)=>a.length<=b.length&&a.every((x,i)=>same(x,b[i]));
export function createFractureBattleAdapter(fronts){
 assert(Array.isArray(fronts)&&fronts.length>0,'empty fracture front registry');
 const registry=freeze(clone(fronts)),get=id=>registry.find(f=>f.id===id),entry=(f,id)=>f.entries.find(e=>e.id===id);
 assert(new Set(registry.map(f=>f.id)).size===registry.length,'duplicate front ID');
 // Only immutable authored metadata is memoized; battle/receipt validation is unchanged.
 const pins=new Map(),metadata=new Map(),frontLoadouts=new Map(),variantLoadouts=new Map();
 const pin=(f,e)=>{if(!pins.has(e))pins.set(e,freeze({id:f.id,entryId:e.id,rules:e.rules,identity:identity({revision:f.revision,map:e.map,rules:e.rules,rivalPackages:e.rivalPackages})}));return clone(pins.get(e))};
 const legal=e=>{if(!variantLoadouts.has(e))variantLoadouts.set(e,freeze(entryLoadouts(e)));return variantLoadouts.get(e)};
 for(const f of registry){
  assert(idok(f.id)&&typeof f.title==='string'&&f.title.length>0&&Number.isSafeInteger(f.revision)&&f.revision>=1&&Array.isArray(f.entries)&&f.entries.length>0,'invalid front');
  assert(new Set(f.entries.map(e=>e.id)).size===f.entries.length&&entry(f,'default'),'entry IDs/default');
  const first=entry(f,'default').map;assert(first?.nodes&&first?.factions,'invalid authored map');
  for(const e of f.entries){
   assert(idok(e.id)&&e.map&&same(e.map.factions,first.factions)&&e.map.player===first.player&&same(economy(e.map),economy(first)),'entry changes faction or role/unit economic budget');
   const eng=chooseEngine(e),owners=ownerKeys(e.map);
   assert(keyset(e.rivalPackages,owners),'rival owner packages mismatch');
   for(const o of owners){const rr=e.rivalPackages[o];assert(Array.isArray(rr)&&rr.length>0,'no rival packages');assert(new Set(rr.map(x=>JSON.stringify(x))).size===rr.length,'duplicate rival package');for(const r of rr)assert(keyset(r,['doctrine','policy'])&&policies.includes(r.policy)&&same(loadout(e,r.doctrine),r.doctrine),'invalid rival package/role');}
   // The genuine interpreter validates immutable authored geometry, roles and objectives.
   eng.init(e.map,{ai:Object.fromEntries(e.map.factions.map(o=>[o,false]))});
  }
 }
 function frontFor(id){const f=get(id);if(!f)return null;if(!metadata.has(f)){const first=entry(f,'default');metadata.set(f,freeze({id:f.id,title:f.title,revision:f.revision,entryIds:f.entries.map(e=>e.id),enemyOwners:ownerKeys(first.map),rivalPackages:first.rivalPackages,entries:f.entries.map(e=>({id:e.id,mapPin:pin(f,e),enemyOwners:ownerKeys(e.map),rivalPackages:e.rivalPackages}))}));}return clone(metadata.get(f));}
 function availableFrontLoadouts(id,entryId){const f=get(id);if(!f)return [];if(entryId!==undefined){const e=entry(f,entryId);return e?clone(legal(e)):[];}if(!frontLoadouts.has(f))frontLoadouts.set(f,freeze(legal(f.entries[0]).filter(d=>f.entries.every(e=>legal(e).some(x=>same(x,d))))));return clone(frontLoadouts.get(f));}
 function canonicalConfig(id,options){const f=get(id);assert(f&&keyset(options,optionsKeys),'invalid front options');const e=entry(f,options.entryId);assert(e&&tiers.includes(options.tier)&&seedok(options.seed),'invalid tier, seed or entry');const doctrine=loadout(e,options.doctrine);assert(same(doctrine,options.doctrine),'noncanonical loadout');const owners=ownerKeys(e.map);assert(keyset(options.rivals,owners),'rival owner mismatch');const rivals={};for(const o of owners){const r=options.rivals[o];assert(keyset(r,['doctrine','policy'])&&e.rivalPackages[o].some(x=>same(x,r)),'rival package not authored');rivals[o]=clone(r);}return {frontId:id,entryId:e.id,tier:options.tier,seed:options.seed,doctrine:clone(doctrine),rivals};}
 function createBattle(cfg,e){const doctrines={[e.map.player]:cfg.doctrine},ai={[e.map.player]:false};for(const [o,r] of Object.entries(cfg.rivals)){doctrines[o]=r.doctrine;ai[o]={policy:r.policy};}return chooseEngine(e).init(e.map,{difficulty:cfg.tier,seed:cfg.seed,doctrines,ai,maxTicks:18000,allowEliminatedSurrender:true});}
 function initFront(id,options){const cfg=canonicalConfig(id,options),f=get(id),e=entry(f,cfg.entryId);return {schema:1,kind:'fracture-front',frontId:id,revision:f.revision,config:cfg,frontPin:pin(f,e),battle:createBattle(cfg,e)};}
 const engine=s=>chooseEngine(entry(get(s.frontId),s.config.entryId));
 const serializeFront=s=>JSON.stringify(s);
 const phase=s=>!s.battle.result?'battle':s.battle.result.winner===s.battle.map.player?'won':'defeated';
 function restoreFront(raw,expected){try{
  const s=typeof raw==='string'?JSON.parse(raw):clone(raw),f=get(s?.frontId);assert(f&&keyset(s,envelopeKeys)&&s.schema===1&&s.kind==='fracture-front'&&s.revision===f.revision&&keyset(s.config,configKeys)&&s.config.frontId===s.frontId,'invalid envelope');
  const {frontId,...opts}=s.config,fresh=initFront(frontId,opts);assert(same(s.config,fresh.config)&&same(s.frontPin,fresh.frontPin),'front configuration or pin mismatch');
  if(expected!==undefined){assert(keyset(expected,configKeys),'expected config required');const {frontId:eid,...eo}=expected;assert(same(fresh.config,canonicalConfig(eid,eo)),'expected campaign configuration mismatch');}
  const b=engine(s).restore(s.battle);assert(b&&same(b.map,fresh.battle.map)&&same(b.config,fresh.battle.config)&&b.commands.filter(c=>c.origin==='player').every(c=>c.owner===b.map.player),'battle map/config/authority/replay mismatch');
  assert(same(b,s.battle),'canonical battle mismatch');return s;
 }catch{return null}}
 function inspectFront(raw,expected){if(!expected)return bad('expected-config-required');const s=restoreFront(raw,expected);return s?{ok:true,phase:phase(s),tick:s.battle.tick,frontPin:clone(s.frontPin),config:clone(s.config)}:bad('front-invalid');}
 const active=(s,o)=>phase(s)==='battle'&&o===s.battle.map.player;
 const view=s=>({...engine(s).view(s.battle),doctrines:clone(s.battle.config.doctrines),frontId:s.frontId,frontPin:clone(s.frontPin),phase:phase(s)});
 const quoteTransfer=(s,o,...a)=>active(s,o)?engine(s).quoteTransfer(s.battle,o,...a):bad('battle-or-owner');
 const quoteObjectiveOrder=(s,o,...a)=>active(s,o)?engine(s).quoteCommit(s.battle,o,...a):bad('battle-or-owner');
 const legalOrders=(s,o,...a)=>active(s,o)?engine(s).legalOrders(s.battle,o,...a):[];
 const legalObjectiveOrders=(s,o,...a)=>active(s,o)?engine(s).legalObjectiveOrders(s.battle,o,...a):[];
 const submit=(s,c)=>active(s,c?.owner)?engine(s).submit(s.battle,c):bad('battle-or-owner');
 function step(s,n=1){if(phase(s)==='battle')engine(s).step(s.battle,n);return s;}
 function validateFrontTransition(prev,next,expected){if(!expected)return bad('expected-config-required');const a=restoreFront(prev,expected),b=restoreFront(next,expected);if(!a||!b)return bad('front-invalid');if(a.battle.result)return same(a,b)?{ok:true,idempotent:true}:bad('terminal-cannot-advance');return a.battle.tick<=b.battle.tick&&prefix(a.battle.commands,b.battle.commands)&&prefix(a.battle.events,b.battle.events)?{ok:true,tick:b.battle.tick,phase:phase(b)}:bad('nonmonotone-battle-history');}
 function verifyTerminal(raw,expected){
  if(!expected)return bad('expected-config-required');const s=restoreFront(raw,expected);if(!s||!s.battle.result)return bad('verified-terminal-required');
  const b=s.battle,r=b.result,player=b.map.player,report=engine(s).endReport(b);assert(report.conserved,'unit conservation');
  const ordinaryClear=r.winner===player,kind=b.map.objective.kind,signatureEarned=ordinaryClear&&(kind==='conquest'?r.reason==='conquest':kind==='relief'?r.reason==='relief-roots'&&b.reliefOwner===player:r.reason===kind);
  const captures=b.events.filter(e=>e.kind==='capture'&&e.to===player),firstNeutral=captures.find(e=>e.from===null),firstGoal=b.events.find(e=>(e.kind==='circuit-point'||e.kind==='commit'||e.kind==='sequence-stage')&&e.owner===player);
  const objective=report.objective,summary={paidOrders:b.commands.filter(c=>c.origin==='player'&&c.type!=='surrender').length,transferUnits:report.by[player].sent,committedUnits:report.by[player].objectiveWithdrawn,neutralCaptures:captures.filter(e=>e.from===null).length,firstNeutralTick:firstNeutral?.tick??null,firstNeutralRole:firstNeutral?b.map.nodes.find(n=>n.id===firstNeutral.node)?.type??null:null,holdTicks:objective.heldTicks?.[player]??0,relayScore:objective.kind==='circuit'?objective.scores?.[player]??0:objective.progress?.[player]?.circuitScore??0,rivalCaptures:captures.filter(e=>e.from!==null).length,ownSupplyCuts:b.events.filter(e=>e.kind==='cut'&&e.owner===player).length,rivalSupplyCuts:b.events.filter(e=>e.kind==='cut'&&e.owner!==player).length,reconnections:b.events.filter(e=>e.kind==='reconnected'&&e.owner===player).length,firstGoalTick:firstGoal?.tick??null};
  return {ok:true,frontId:s.frontId,revision:s.revision,frontPin:clone(s.frontPin),config:clone(s.config),terminalIdentity:identity(s),winner:r.winner,reason:r.reason,tick:r.tick,ordinaryClear,signatureEarned,conserved:true,summary,report:{by:clone(report.by),objective:clone(report.objective)}};
 }
 return Object.freeze({frontFor,availableFrontLoadouts,initFront,view,quoteTransfer,quoteObjectiveOrder,legalOrders,legalObjectiveOrders,submit,step,serializeFront,restoreFront,inspectFront,verifyTerminal,validateFrontTransition});
}
