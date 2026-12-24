import {capstoneRegistry as registry,CAPSTONE_A,CAPSTONE_ROUTES,CAPSTONE_BUDGET} from './spatial-capstone-fronts.mjs';
import {conservation} from './free-space-core.mjs';
export const CAPSTONE_RULES='siderveil-spatial-triune-capstone-pilot-1';
const MAX_RETRIES=4,MAX_SAVE=32*1024*1024;
const clone=x=>JSON.parse(JSON.stringify(x));const bad=reason=>({ok:false,reason});
const won=(s)=>s?.result?.winner==='teal'&&s.result.signature===true;
const terminalFailure=s=>!!s?.result&&!won(s);
const findRoute=id=>CAPSTONE_ROUTES.find(r=>r.id===id);
const alive=s=>{const a=conservation(s.battle).teal;if(!a||a.delta!==0)throw Error('invalid-conservation');return a.site+a.fleet;};
const routeList=first=>alive(first)>=8?CAPSTONE_ROUTES.filter(x=>x.carry===8):CAPSTONE_ROUTES.filter(x=>x.carry===0);
const exactFront=(raw,id)=>{if(typeof raw!=='string')return null;const s=registry.restore(raw);return s&&s.id===id?s:null;};
const startCount=(front,owner)=>front.battle.sites.filter(x=>x.owner===owner).reduce((n,x)=>n+x.units,0);
const boundaryFor=(first,route)=>{
 const r=findRoute(route);if(!won(first)||!r||!routeList(first).some(x=>x.id===route))throw Error('route-unavailable');
 const fresh=registry.begin(r.frontId),survivors=alive(first),carried=r.carry,initial=startCount(fresh,'teal');
 if(initial!==CAPSTONE_BUDGET||carried>survivors||carried>initial)throw Error('invalid-redeployment');
 const site=fresh.battle.sites.find(x=>x.id===r.allocationSite);
 if(carried&&(!site||site.owner!=='teal'||site.units<carried))throw Error('invalid-redeployment-site');
 const retired=survivors-carried,newEntrants=initial-carried;
 if(survivors+newEntrants!==initial+retired)throw Error('boundary-conservation');
 return {firstSurvivors:survivors,carried,retired,newEntrants,secondInitial:initial,allocationSite:r.allocationSite,delta:survivors+newEntrants-initial-retired};
};
function phase(s){
 if(s.aborted)return 'aborted';
 if(!s.active.result)return 'battle';
 if(s.route===null&&won(s.active))return 'branch-choice';
 if(s.route!==null&&won(s.active))return 'complete';
 return s.active.result.winner==='teal'?'objective-incomplete':'defeated';
}
export function createCapstone({seed}){
 if(!Number.isSafeInteger(seed)||seed<0||seed>2147483645)throw Error('explicit-seed-required');
 const issued=new WeakMap();
 function issue(s){const handle=Object.freeze({});issued.set(handle,s);return handle;}
 function valid(handle){const s=issued.get(handle);if(!s)throw Error('unknown-capstone-state');return s;}
 const begin=()=>issue({route:null,first:null,active:registry.begin(CAPSTONE_A),failedA:[],failedB:[],aborted:false,alternateOf:null});
 const seedFor=s=>s.route===null?seed:seed+1;
 function frontSeed(handle){return seedFor(valid(handle));}
 const choicesFor=s=>phase(s)==='branch-choice'?routeList(s.active).map(r=>({...clone(r),boundary:boundaryFor(s.active,r.id),seed:seed+1})):[];
 function choices(handle){return choicesFor(valid(handle));}
 function view(handle){const s=valid(handle);const stage=phase(s);return {rules:CAPSTONE_RULES,seed,frontSeed:seedFor(s),phase:stage,front:s.route===null?'12A':'12B',route:s.route,result:clone(s.active.result),choices:choicesFor(s),boundary:s.first?boundaryFor(s.first,s.route):null,firstResult:s.first?clone(s.first.result):null,failedA:s.failedA.length,failedB:s.failedB.length,alternate:!!s.alternateOf,ranked:false,completed:stage==='complete',canRetry:['defeated','objective-incomplete'].includes(stage)&&(s.route===null?s.failedA:s.failedB).length<MAX_RETRIES,battle:registry.view(s.active)};}
 function chooseRoute(handle,route){
  const s=valid(handle);if(phase(s)!=='branch-choice')return bad('route-unavailable');if(!choicesFor(s).some(x=>x.id===route))return bad('route-unavailable');
  const first=registry.restore(registry.serialize(s.active));if(!first||!won(first))return bad('invalid-first-receipt');
  const r=findRoute(route),boundary=boundaryFor(first,route);s.first=first;s.route=route;s.active=registry.begin(r.frontId);return {ok:true,route,boundary,frontSeed:seed+1};
 }
 function quote(handle,c,origin='player'){const s=valid(handle);return phase(s)==='battle'?registry.quote(s.active,c,origin):bad('battle-not-active');}
 function submit(handle,c,origin='player'){const s=valid(handle);return phase(s)==='battle'?registry.submit(s.active,c,origin):bad('battle-not-active');}
 function advance(handle,ticks=1){const s=valid(handle);if(phase(s)==='battle')registry.advance(s.active,ticks);return handle;}
 function surrender(handle,owner){const s=valid(handle);return phase(s)==='battle'?registry.surrender(s.active,owner):bad('battle-not-active');}
 function retry(handle){const s=valid(handle);const p=phase(s);if(!['defeated','objective-incomplete'].includes(p))return bad('retry-unavailable');const a=s.route===null?s.failedA:s.failedB;if(a.length>=MAX_RETRIES)return bad('retry-limit');const raw=registry.serialize(s.active),prior=exactFront(raw,s.active.id);if(!terminalFailure(prior))return bad('invalid-attempt');a.push(raw);s.active=registry.begin(s.active.id);return {ok:true,frontSeed:seedFor(s),frontId:s.active.id};}
 function abort(handle){const s=valid(handle);if(['complete','aborted'].includes(phase(s)))return bad('abort-unavailable');s.aborted=true;return {ok:true};}
 function beginAlternate(handle,route){
  const s=valid(handle);if(phase(s)!=='complete'||s.alternateOf||route===s.route||!s.first)return bad('alternate-unavailable');
  const first=registry.restore(registry.serialize(s.first)),prior=registry.restore(registry.serialize(s.active));
  if(!first||!won(first)||!prior||!won(prior)||!routeList(first).some(x=>x.id===route))return bad('alternate-unavailable');
  const a=issue({first,route,active:registry.begin(findRoute(route).frontId),failedA:[...s.failedA],failedB:[],aborted:false,alternateOf:{route:s.route,terminal:registry.serialize(prior)}});
  return {ok:true,state:a,boundary:boundaryFor(first,route)};
 }
 function serialize(handle){const s=valid(handle);const raw=JSON.stringify({schema:1,rules:CAPSTONE_RULES,seed,phase:phase(s),route:s.route,first:s.first?registry.serialize(s.first):null,active:registry.serialize(s.active),failedA:s.failedA,failedB:s.failedB,aborted:s.aborted,alternateOf:s.alternateOf,boundary:s.first?boundaryFor(s.first,s.route):null});if(raw.length>MAX_SAVE)throw Error('capstone-save-capacity');return raw;}
 function restore(raw){try{
  if(typeof raw!=='string'||raw.length>MAX_SAVE)return null;const x=JSON.parse(raw);if(x.schema!==1||x.rules!==CAPSTONE_RULES||x.seed!==seed||typeof x.aborted!=='boolean'||!Array.isArray(x.failedA)||!Array.isArray(x.failedB)||x.failedA.length>MAX_RETRIES||x.failedB.length>MAX_RETRIES)return null;
  if(x.failedA.some(r=>!terminalFailure(exactFront(r,CAPSTONE_A))))return null;
  let first=null,active;
  if(x.route===null){
   if(x.first!==null||x.failedB.length||x.alternateOf!==null)return null;
   active=exactFront(x.active,CAPSTONE_A);if(!active)return null;
  }else{
   const r=findRoute(x.route);first=exactFront(x.first,CAPSTONE_A);
   if(!r||!won(first)||!routeList(first).some(y=>y.id===x.route))return null;
   active=exactFront(x.active,r.frontId);if(!active||x.failedB.some(z=>!terminalFailure(exactFront(z,r.frontId))))return null;
   if(x.alternateOf!==null){const priorRoute=findRoute(x.alternateOf?.route);if(!priorRoute||priorRoute.id===x.route||!routeList(first).some(y=>y.id===priorRoute.id)||!won(exactFront(x.alternateOf?.terminal,priorRoute.frontId)))return null;}
  }
  // Aborting a completed real two-front result is never legal.
  if(x.aborted&&x.route!==null&&won(active))return null;
  const s=issue({route:x.route,first,active,failedA:[...x.failedA],failedB:[...x.failedB],aborted:x.aborted,alternateOf:x.alternateOf?{route:x.alternateOf.route,terminal:x.alternateOf.terminal}:null});
  return serialize(s)===raw?s:null;
 }catch{return null;}}
 return {begin,frontSeed,choices,view,chooseRoute,quote,submit,advance,surrender,retry,abort,beginAlternate,serialize,restore};
}
