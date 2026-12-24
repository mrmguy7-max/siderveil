import {linkedRegistry as registry} from './linked-fronts.mjs';
import {conservation} from './free-space-core.mjs';
export const LINKED_RULES='siderveil-spatial-linked-operations-pilot-1';
const LIMIT=4,MAX_SAVE=48*1024*1024;
const clone=x=>JSON.parse(JSON.stringify(x)), bad=reason=>({ok:false,reason});
const win=s=>s?.result?.winner==='teal'&&s.result.signature===true;
const failure=s=>!!s?.result&&!win(s);
const ids={choir:['spatial-choirs-heart-a','spatial-choirs-heart-b','spatial-choir-heart-west'],crown:['spatial-crown-stars-a','spatial-crown-stars-b','spatial-crown-gate-west','spatial-crown-stars-c','spatial-crown-stars-east']};
function captureMark(s){
 const event=s.battle.events.find(e=>e.kind==='capture'&&['b','c'].includes(e.site)&&e.to==='teal');
 return event?{site:event.site,tick:event.tick,mark:event.site==='b'?'copper-first':'violet-first'}:{site:null,tick:null,mark:'no-core-capture'};
}
function choicesFor(kind,completed){
 const i=completed.length-1, prior=completed[i];
 if(!win(prior))return [];
 if(kind==='choir'&&i===0)return [
  {id:'east-refrain',frontId:ids.choir[1],title:'East Refrain',consequence:'Claim east Relay, central relay, then west Relay; keep earlier sites supplied.',earned:'Both protected Forges secured'},
  {id:'west-refrain',frontId:ids.choir[2],title:'West Refrain',consequence:'Claim west Relay, central relay, then east Relay; keep earlier sites supplied.',earned:'Both protected Forges secured'}];
 if(kind==='crown'&&i===0){
  const mark=captureMark(prior),west=mark.mark==='violet-first';
  return [{id:west?'west-gate':'east-gate',frontId:ids.crown[west?2:1],title:west?'West Gate':'East Gate',consequence:west?'Your first captured rival Core was Violet. The follow-on objective now opens in the west: claim the west Relay first.':'The follow-on objective opens in the east: claim the east Relay first. The receipt shows which rival Core, if any, you captured first.',earned:mark}];
 }
 if(kind==='crown'&&i===1)return [
  {id:'west-charter',frontId:ids.crown[3],title:'West Charter',consequence:'The Bastion has a direct Core conduit; build a second independent path to the Crown.',earned:'All three ordered positions secured'},
  {id:'east-charter',frontId:ids.crown[4],title:'East Charter',consequence:'The Bastion depends on your east-side Relay, but capturing the far eastern Relay gives a direct Core path, bypassing the nearer Relay. Choose a vulnerable early Bastion or a stronger eastern route.',earned:'All three ordered positions secured'}];
 return [];
}
const length=kind=>kind==='choir'?2:3;
const raw=s=>registry.serialize(s);
const read=(value,id)=>{const s=registry.restore(value);return s&&s.id===id?s:null;};
const totals=s=>Object.fromEntries(Object.entries(conservation(s.battle)).map(([o,x])=>{if(x.delta!==0)throw Error('conservation');return [o,x.site+x.fleet];}));
const boundary=(first,next)=>({retired:totals(first),newFrontInitial:totals(next),carried:0,reset:'All units, routes, and development reset. The receipt establishes the next objective or entry only.'});
export function createLinkedOperation({kind,seed}){
 if(!ids[kind]||!Number.isSafeInteger(seed)||seed<0||seed>2147483645)throw Error('explicit-operation-seed-required');
 const issued=new WeakMap(),issue=s=>{const h=Object.freeze({});issued.set(h,s);return h;},valid=h=>{const s=issued.get(h);if(!s)throw Error('unknown-linked-state');return s;};
 const begin=()=>issue({completed:[],routes:[],active:registry.begin(ids[kind][0]),failed:[[]],aborted:false,alternateOf:null});
 const phase=s=>s.aborted?'aborted':!s.active.result?'battle':win(s.active)?s.completed.length===length(kind)-1?'complete':'branch-choice':s.active.result.winner==='teal'?'objective-incomplete':'defeated';
 const choices=s=>phase(s)==='branch-choice'?choicesFor(kind,[...s.completed,s.active]).map(x=>({...x,frontSeed:seed,boundary:boundary(s.active,registry.begin(x.frontId))})):[];
 const view=h=>{const s=valid(h),p=phase(s);return {rules:LINKED_RULES,kind,seed,frontSeed:seed,frontIndex:s.completed.length,frontCount:length(kind),frontId:s.active.id,frontTitle:registry.catalogue.find(m=>m.id===s.active.id).title,frontRequirement:clone(s.active.objective),phase:p,routes:clone(s.routes),choices:choices(s),receipts:s.completed.map((f,i)=>({id:f.id,result:clone(f.result),boundary:boundary(f,registry.begin(i===s.completed.length-1?s.active.id:s.completed[i+1].id))})),attempts:s.failed.map(x=>x.length),result:clone(s.active.result),battle:registry.view(s.active),complete:p==='complete',ranked:false,canRetry:['defeated','objective-incomplete'].includes(p)&&s.failed.at(-1).length<LIMIT,alternate:!!s.alternateOf};};
 const choose=(h,id)=>{const s=valid(h),choice=choices(s).find(x=>x.id===id);if(!choice)return bad('route-unavailable');const receipt=read(raw(s.active),s.active.id);if(!win(receipt))return bad('invalid-receipt');s.completed.push(receipt);s.routes.push(id);s.active=registry.begin(choice.frontId);s.failed.push([]);return {ok:true,...choice};};
 const retry=h=>{const s=valid(h);if(!['defeated','objective-incomplete'].includes(phase(s))||s.failed.at(-1).length>=LIMIT)return bad('retry-unavailable');const receipt=read(raw(s.active),s.active.id);if(!failure(receipt))return bad('invalid-receipt');s.failed.at(-1).push(raw(receipt));s.active=registry.begin(s.active.id);return {ok:true,frontSeed:seed,frontId:s.active.id};};
 const abort=h=>{const s=valid(h);if(['aborted','complete'].includes(phase(s)))return bad('abort-unavailable');s.aborted=true;return {ok:true};};
 const call=name=>(h,...args)=>{const s=valid(h);return phase(s)==='battle'?registry[name](s.active,...args):bad('battle-not-active');};
 const advance=(h,t=1)=>{const s=valid(h);if(phase(s)==='battle')registry.advance(s.active,t);return h;};
 function serialize(h){const s=valid(h);let value=JSON.stringify({schema:1,rules:LINKED_RULES,kind,seed,phase:phase(s),completed:s.completed.map(raw),routes:s.routes,active:raw(s.active),failed:s.failed,aborted:s.aborted,alternateOf:s.alternateOf});if(value.length>MAX_SAVE)throw Error('linked-save-capacity');return value;}
 function restore(value){try{
 if(typeof value!=='string'||value.length>MAX_SAVE)return null;const x=JSON.parse(value);
 if(x.schema!==1||x.rules!==LINKED_RULES||x.kind!==kind||x.seed!==seed||!Array.isArray(x.completed)||!Array.isArray(x.routes)||!Array.isArray(x.failed)||x.completed.length>=length(kind)||x.routes.length!==x.completed.length||x.failed.length!==x.completed.length+1||typeof x.aborted!=='boolean')return null;
 let expected=ids[kind][0],completed=[];
 for(let i=0;i<=x.completed.length;i++){
   if(!Array.isArray(x.failed[i])||x.failed[i].length>LIMIT||x.failed[i].some(r=>!failure(read(r,expected))))return null;
   if(i===x.completed.length)break;
   const receipt=read(x.completed[i],expected);if(!win(receipt))return null;completed.push(receipt);
   const route=choicesFor(kind,completed).find(r=>r.id===x.routes[i]);if(!route)return null;expected=route.frontId;
 }
 const active=read(x.active,expected);if(!active||x.aborted&&completed.length===length(kind)-1&&win(active))return null;
 const alternateOf=x.alternateOf;
 if(alternateOf!==null){
  if(completed.length!==length(kind)-1||typeof alternateOf!=='object'||alternateOf.route===x.routes.at(-1))return null;
  const prior=choicesFor(kind,completed).find(c=>c.id===alternateOf.route);if(!prior||!win(read(alternateOf.terminal,prior.frontId)))return null;
 }
 const h=issue({completed,routes:[...x.routes],active,failed:x.failed.map(a=>[...a]),aborted:x.aborted,alternateOf});
 return serialize(h)===value?h:null;
 }catch{return null;}}
 function beginAlternate(h,id){
 const s=valid(h);if(phase(s)!=='complete'||s.alternateOf||id===s.routes.at(-1))return bad('alternate-unavailable');
 const route=choicesFor(kind,s.completed).find(c=>c.id===id);if(!route)return bad('alternate-unavailable');
 const completed=s.completed.map(f=>read(raw(f),f.id)),prior=read(raw(s.active),s.active.id);if(!win(prior)||completed.some(f=>!win(f)))return bad('invalid-receipt');
 const state=issue({completed,routes:[...s.routes.slice(0,-1),id],active:registry.begin(route.frontId),failed:[...s.failed.slice(0,-1).map(a=>[...a]),[]],aborted:false,alternateOf:{route:s.routes.at(-1),terminal:raw(prior)}});
 return {ok:true,state,frontSeed:seed,boundary:boundary(completed.at(-1),registry.begin(route.frontId))};
 }
 return {begin,view,choices:h=>choices(valid(h)),chooseRoute:choose,quote:call('quote'),submit:call('submit'),advance,surrender:call('surrender'),retry,abort,beginAlternate,serialize,restore};
}
