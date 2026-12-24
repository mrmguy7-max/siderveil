import {createCapstone,CAPSTONE_RULES} from './spatial-capstone.mjs';
import {capstoneRegistry,CAPSTONE_A,CAPSTONE_ROUTES} from './spatial-capstone-fronts.mjs';
export const CAPSTONE_ID='spatial-triune-accord',CAPSTONE_KEY='siderveil.spatial-capstone-pilot.v1',CAPSTONE_ALT_KEY=CAPSTONE_KEY+'.alternate';
export const isCapstone=id=>id===CAPSTONE_ID;
// Detached read snapshot for the existing renderer and fair rival policy; authority stays in the opaque wrapper.
export function makeCapstoneAdapter(){const api=createCapstone({seed:7}),handles=new WeakMap();
 function sync(s,h=handles.get(s)){const receipt=JSON.parse(api.serialize(h)),active=JSON.parse(receipt.active),v=api.view(h);Object.assign(s.battle,JSON.parse(active.battle));s.objective=active.objective;s.result=active.result;s.capstone={...v,battle:undefined};s.spec=capstoneRegistry.catalogue.find(x=>x.id===active.id);s.snapshot=v.battle;return s;}
 function wrap(h){const s={id:CAPSTONE_ID,player:'teal',battle:{}};handles.set(s,h);return sync(s,h);}
 const handle=s=>handles.get(s);
 function invoke(s,method,...args){const h=handle(s),r=api[method](h,...args);if(r?.ok)sync(s);return r;}
 return {catalogue:[{id:CAPSTONE_ID,title:'Triune Accord'}],begin:()=>wrap(api.begin()),quote:(s,...args)=>api.quote(handle(s),...args),submit:(s,...args)=>invoke(s,'submit',...args),advance:(s,n)=>{api.advance(handle(s),n);return sync(s)},view:s=>s.snapshot,serialize:s=>api.serialize(handle(s)),restore:raw=>{const h=api.restore(raw);return h?wrap(h):null},surrender:(s,owner)=>invoke(s,'surrender',owner),chooseRoute:(s,route)=>invoke(s,'chooseRoute',route),retry:s=>invoke(s,'retry'),alternate:(s,route)=>{const r=api.beginAlternate(handle(s),route);return r.ok?{...r,scenario:wrap(r.state)}:r},routes:CAPSTONE_ROUTES,rule:CAPSTONE_RULES};
}
export function augmentScenarioRouter(base,cap=makeCapstoneAdapter()){
 const dispatch=(name)=>(s,...args)=>(isCapstone(s.id)?cap:base)[name](s,...args);
 return {...base,catalogue:[...base.catalogue,...cap.catalogue],begin:(id,...args)=>isCapstone(id)?cap.begin():base.begin(id,...args),quote:dispatch('quote'),submit:dispatch('submit'),advance:dispatch('advance'),view:dispatch('view'),serialize:dispatch('serialize'),surrender:dispatch('surrender'),restore:raw=>{try{return JSON.parse(raw).rules===cap.rule?cap.restore(raw):base.restore(raw)}catch{return null}},cap};
}
