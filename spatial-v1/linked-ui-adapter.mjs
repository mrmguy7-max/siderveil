import {createLinkedOperation,LINKED_RULES} from './spatial-linked-operation.mjs';
import {linkedRegistry} from './linked-fronts.mjs';
export const LINKED_CHOIR_ID='spatial-choirs-heart',LINKED_CROWN_ID='spatial-crown-stars';
export const isLinked=id=>id===LINKED_CHOIR_ID||id===LINKED_CROWN_ID;
const kinds={ [LINKED_CHOIR_ID]:'choir',[LINKED_CROWN_ID]:'crown'},ids={choir:LINKED_CHOIR_ID,crown:LINKED_CROWN_ID};
export const linkedStorageKey=(id,alternate=false)=>'siderveil.spatial-linked-operation-pilot.v1.'+kinds[id]+(alternate?'.alternate':'');
export function makeLinkedAdapter(){const apis={choir:createLinkedOperation({kind:'choir',seed:7}),crown:createLinkedOperation({kind:'crown',seed:8})},handles=new WeakMap();
 function sync(s,h=handles.get(s)){const api=apis[kinds[s.id]],receipt=JSON.parse(api.serialize(h)),active=JSON.parse(receipt.active),v=api.view(h);Object.assign(s.battle,JSON.parse(active.battle));s.objective=active.objective;s.result=active.result;s.progress=active.progress;s.routeCounts=active.routeCounts;s.topologyKey=active.topologyKey;s.spec=linkedRegistry.catalogue.find(x=>x.id===active.id);s.linked={...v,battle:undefined};s.snapshot=v.battle;return s;}
 function wrap(kind,h){const s={id:ids[kind],player:'teal',battle:{}};handles.set(s,h);return sync(s,h);}
 const handle=s=>handles.get(s),api=s=>apis[kinds[s.id]];
 function invoke(s,method,...args){const h=handle(s),r=api(s)[method](h,...args);if(r?.ok)sync(s);return r;}
 return {catalogue:[{id:LINKED_CHOIR_ID,title:'Choir’s Heart'},{id:LINKED_CROWN_ID,title:'Crown of Stars'}],begin:id=>wrap(kinds[id],apis[kinds[id]].begin()),quote:(s,...args)=>api(s).quote(handle(s),...args),submit:(s,...args)=>invoke(s,'submit',...args),advance:(s,n)=>{api(s).advance(handle(s),n);return sync(s)},view:s=>s.snapshot,serialize:s=>api(s).serialize(handle(s)),restore:raw=>{try{const kind=JSON.parse(raw).kind;if(!apis[kind])return null;const h=apis[kind].restore(raw);return h?wrap(kind,h):null}catch{return null}},surrender:(s,owner)=>invoke(s,'surrender',owner),chooseRoute:(s,route)=>invoke(s,'chooseRoute',route),retry:s=>invoke(s,'retry'),alternate:(s,route)=>{const r=api(s).beginAlternate(handle(s),route);return r.ok?{...r,scenario:wrap(kinds[s.id],r.state)}:r},rule:LINKED_RULES};
}
export function augmentLinkedRouter(base,linked=makeLinkedAdapter()){
 const dispatch=name=>(s,...args)=>(isLinked(s.id)?linked:base)[name](s,...args);
 return {...base,catalogue:[...base.catalogue,...linked.catalogue],begin:(id,...args)=>isLinked(id)?linked.begin(id):base.begin(id,...args),quote:dispatch('quote'),submit:dispatch('submit'),advance:dispatch('advance'),view:dispatch('view'),serialize:dispatch('serialize'),surrender:dispatch('surrender'),restore:raw=>{try{return JSON.parse(raw).rules===linked.rule?linked.restore(raw):base.restore(raw)}catch{return null}},linked};
}
