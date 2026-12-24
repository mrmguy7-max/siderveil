// Pure recipe + runtime factory. No authored campaign registry is mutated.
import {createExpeditionSeries} from './expedition-series.mjs';
import {DOCTRINE_TREE} from './doctrines.mjs';
const TIERS=['learning','standard','expert'],POLICIES=['expansion','defensive','cut'],clone=x=>JSON.parse(JSON.stringify(x)),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),obj=x=>!!x&&typeof x==='object'&&!Array.isArray(x),token=x=>typeof x==='string'&&/^custom-[a-zA-Z0-9-]{8,64}$/.test(x),seedOK=x=>Number.isSafeInteger(x)&&x>=0&&x<=0xffffffff,allowedKeys=(x,keys)=>obj(x)&&Object.keys(x).every(k=>keys.includes(k));
const relevant=(id,map)=>{const d=DOCTRINE_TREE.find(d=>d.id===id);return !!d&&(!d.requiresRole||map.nodes.some(n=>n.type===d.requiresRole));};
export function customSlotAllowance(ranked,itineraries){
 const sectors=new Map();for(const e of itineraries){if(!sectors.has(e.sector))sectors.set(e.sector,[]);sectors.get(e.sector).push(e.id);}
 // A provisional single-operation sector never qualifies as a complete six-operation constellation.
 const groups=[...sectors.values()].filter(ids=>ids.length===6&&new Set(ids).size===6);
 const earned=(id,t)=>TIERS.slice(t).some(tier=>{const r=ranked?.records?.[id]?.[tier];return !!r&&Number.isSafeInteger(r.wins)&&r.wins>=1&&Number.isSafeInteger(r.stars)&&r.stars>=1&&r.stars<=3;});
 const tier=groups.reduce((max,ids)=>Math.max(max,...TIERS.map((_,i)=>ids.every(id=>earned(id,i))?i:-1)),-1);
 return [0,1,3,5][tier+1];
}
export function createCustomCatalog({operations,maps,layouts,itineraries}){
 const frontList=operations.flatMap(e=>e.fronts.map((id,i)=>{const m=maps.find(x=>x.id===id);if(!m)throw Error('Missing authored front '+id);const r=e.rivals[i],rivals=typeof r==='string'?{[m.factions.find(x=>x!==m.player)]:{doctrine:r,policy:'expansion'}}:clone(r);const sourcePin=e.frontPins?.[i]??null,rule=sourcePin?.rules??e.frontRules?.[i]??(m.objective.kind==='commit'&&m.objective.siteGoals?'siderveil-expedition-dual-commit-1':'siderveil-expedition-front-1');return {id,title:m.title,sector:itineraries.find(x=>x.id===e.id)?.sector,sourceOperation:e.id,map:clone(m),layout:clone(layouts[id]??{}),rivals,rule,sourcePin:sourcePin?clone(sourcePin):null};}));
 if(new Set(frontList.map(f=>f.id)).size!==frontList.length)throw Error('Authored front identity duplicated');
 const get=id=>frontList.find(f=>f.id===id);return Object.freeze({list:()=>clone(frontList.map(({map,layout,...f})=>({...f,objective:map.objective,roles:[...new Set(map.nodes.map(n=>n.type))]}))),get:id=>{const f=get(id);return f?clone(f):null;},itineraries:clone(itineraries)});
}
export function validateCustomRecipe(input,catalog,allowance=5){
 if(!allowedKeys(input,['schema','id','revision','name','tier','seed','doctrine','preset','fronts','frontPins'])||input.schema!==1||!token(input.id)||input.revision!==1||typeof input.name!=='string'||input.name.trim().length<1||input.name.trim().length>48||/[\x00-\x1f\x7f]/.test(input.name)||!TIERS.includes(input.tier)||!seedOK(input.seed)||!['authored','policy','advanced'].includes(input.preset)||!Array.isArray(input.fronts)||input.fronts.length<2||input.fronts.length>3)throw Error('Invalid custom chain recipe');
 if(![1,3,5].includes(allowance)||input.preset==='policy'&&allowance<3||input.preset==='advanced'&&allowance<5)throw Error('Preset not earned');
 if(!input.fronts.every(f=>allowedKeys(f,['id','rivals'])&&typeof f.id==='string')||new Set(input.fronts.map(f=>f.id)).size!==input.fronts.length)throw Error('Choose 2–3 distinct authored fronts');
 const fronts=input.fronts.map(f=>{const source=catalog.get(f.id);if(!source)throw Error('Unknown authored front');const map=source.map;if(!relevant(input.doctrine,map))throw Error('Player doctrine unavailable in '+source.title);const rivals=f.rivals??source.rivals;const owners=map.factions.filter(x=>x!==map.player).sort();if(!obj(rivals)||!same(Object.keys(rivals).sort(),owners))throw Error('Rival identities do not match authored map');for(const owner of owners){const r=rivals[owner],base=source.rivals[owner];if(!allowedKeys(r,['doctrine','policy'])||!POLICIES.includes(r.policy)||!relevant(r.doctrine,map))throw Error('Rival preset unavailable on '+source.title);if(input.preset==='authored'&&!same(r,base)||input.preset==='policy'&&r.doctrine!==base.doctrine)throw Error('Preset exceeds earned options');}return {id:f.id,rivals:clone(rivals)};});
 const recipe={schema:1,id:input.id,revision:1,name:input.name.trim(),tier:input.tier,seed:input.seed,doctrine:input.doctrine,preset:input.preset,fronts};
 const selected=fronts.map(f=>catalog.get(f.id));const op={id:recipe.id,revision:1,title:recipe.name,fronts:fronts.map(x=>x.id),rivals:fronts.map(x=>x.rivals),frontRules:selected.map(f=>f.rule)};const engine=createExpeditionSeries({operations:[op],maps:selected.map(f=>f.map),layouts:Object.fromEntries(selected.map(f=>[f.id,f.layout]))});const pins=engine.EXPEDITIONS.find(e=>e.id===recipe.id).frontPins;
 if(pins.some((p,i)=>p.rules!==selected[i].rule||selected[i].sourcePin&&!same(p,selected[i].sourcePin)))throw Error('Source interpreter/map identity changed');
 if(input.frontPins&&!same(input.frontPins,pins))throw Error('Authored front revision changed; original recipe retained');
 const canonical={...recipe,frontPins:clone(pins)};const initial=()=>engine.initOperation(recipe.id,{tier:recipe.tier,seed:recipe.seed,doctrine:recipe.doctrine});
 function restore(payload){const s=engine.restoreOperation(payload);return s&&s.id===recipe.id&&s.revision===1&&s.tier===recipe.tier&&s.seed===recipe.seed&&s.doctrine===recipe.doctrine&&s.playerPolicy===null&&s.rivalPolicy===null?s:null;}
 return {recipe:canonical,engine,initial,restore};
}
