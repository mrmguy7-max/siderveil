import {FRONTS as weft,labels as weftLabels,layouts as weftLayouts} from './fracture-weft-maps.mjs';
import {FRONTS as sable,labels as sableLabels,layouts as sableLayouts} from './fracture-sable-maps.mjs';
import {FRONTS as ash,labels as ashLabels,layouts as ashLayouts} from './fracture-ash-maps.mjs';
import {FRACTURE_THEATRES} from './fracture-campaign-catalog.mjs';
// The assembler is data-only. A future theatre adds its authored pack and
// catalogue entry; no renderer, model, save schema or fixed station count changes.
const ensure=(ok,reason)=>{if(!ok)throw TypeError('Fracture catalogue: '+reason)};
const mergeUnique=(sets)=>{const result={};for(const obj of sets)for(const [key,value] of Object.entries(obj)){ensure(!Object.hasOwn(result,key),'duplicate map metadata '+key);result[key]=value;}return Object.freeze(result);};
export function assembleFractureMaps(theatres,packs){
 const FRONTS=Object.freeze(packs.flatMap(p=>p.fronts)),labels=mergeUnique(packs.map(p=>p.labels)),layouts=mergeUnique(packs.map(p=>p.layouts));
 const frontTheatre={},mapTheatre={},seen=new Set(),actual=new Map();
 for(const f of FRONTS){ensure(!actual.has(f.id),'duplicate front '+f.id);actual.set(f.id,f);}
 for(const t of theatres){
  for(const op of Object.values(t.operations))for(const [index,id] of op.fronts.entries()){
   ensure(!Object.hasOwn(frontTheatre,id)&&actual.has(id),'missing or duplicate itinerary front '+id);
   frontTheatre[id]=t.id;const f=actual.get(id),entries=new Set(f.entries.map(e=>e.id));
   ensure(entries.size===f.entries.length&&entries.has('default'),'missing default or duplicate entry '+id);
   const policy=t.entryPolicy?.[id]??'default';
   if(policy==='previous'||policy==='branch'||policy==='majority'){
    ensure(entries.has('anchor')&&entries.has('passage'),'missing marked entry '+id);
    if(index===0&&policy!=='majority')ensure(entries.has('anchor-rechart')&&entries.has('passage-rechart'),'missing paired rechart '+id);
   }else if(index===0&&['anchor','passage'].includes(op.id))ensure(entries.has('rechart'),'missing branch rechart '+id);
   for(const e of f.entries){
    const key=e.map.id;ensure(!seen.has(key),'duplicate authored map '+key);seen.add(key);mapTheatre[key]=t.id;
    ensure(Object.hasOwn(labels,key)&&Object.hasOwn(layouts,key),'missing labels/layout '+key);
    ensure(e.map.nodes.every(n=>typeof labels[key][n.id]==='string'&&labels[key][n.id].length>0),'missing node label '+key);
   }
  }
 }
 ensure(Object.keys(frontTheatre).length===FRONTS.length,'unlisted authored front');
 ensure(Object.keys(labels).length===seen.size&&Object.keys(layouts).length===seen.size,'orphan map metadata');
 return Object.freeze({FRONTS,labels,layouts,frontTheatreIds:Object.freeze(frontTheatre),mapTheatreIds:Object.freeze(mapTheatre)});
}
export const {FRONTS,labels,layouts,frontTheatreIds,mapTheatreIds}=assembleFractureMaps(FRACTURE_THEATRES,[
 {fronts:weft,labels:weftLabels,layouts:weftLayouts},
 {fronts:sable,labels:sableLabels,layouts:sableLayouts},
 {fronts:ash,labels:ashLabels,layouts:ashLayouts}
]);
