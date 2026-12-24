import {createSpatialCampaignAuthority,MODE as BASE_MODE} from './earned/learning-earned-authority.mjs';
import {createEarnedSkillCampaignAuthority,MODE as SKILL_MODE} from './earned/learning-earned-skill-authority.mjs';
import {learningChapter as chapter,LEARNING_SPECS,learningId} from './earned/spatial/learning-catalogue.mjs';
import {skillObjective,EARNED_MANEUVERS,approvedSkillPin} from './earned/learning-skill-objective.mjs';
export const MAPS=Object.freeze(chapter.catalogue.map(x=>({id:x.id,title:x.title,objective:x.objective})));
export const BRANCHES=EARNED_MANEUVERS;
const KEY='siderveil.spatial-earned-campaign-learning.v2.slot.',validSlot=x=>[1,2,3].includes(x);
export const slotKey=n=>{if(!validSlot(n))throw Error('Slot');return KEY+n};
const cp=x=>JSON.parse(JSON.stringify(x)),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),assert=(v,m)=>{if(!v)throw Error(m)};
const defaultUI=()=>({ready:true,paused:false,speed:1,pct:50,rivals:true,showSupply:true});
function uiShape(x){assert(x&&typeof x.ready==='boolean'&&typeof x.paused==='boolean'&&[1,2].includes(x.speed)&&[25,50,75,100].includes(x.pct)&&x.rivals===true&&typeof x.showSupply==='boolean','Invalid save controls');return {ready:x.ready,paused:x.paused,speed:x.speed,pct:x.pct,rivals:true,showSupply:x.showSupply}}
function createRawLearningSlots(storage){
 const opened=new Map();let current=null;
 const session=()=>{assert(current,'No selected campaign slot');return current};
 const mode=s=>s.stage==='skill'?SKILL_MODE:BASE_MODE;
 const summary=s=>s.api.summary(s.head);
 function commit(s,a,offer){const q=s.api.quote(s.head,a),r=s.api.commit(s.head,a,q.revision,offer);s.head=r.state;return r.effect}
 function load(n){if(opened.has(n))return opened.get(n);const disk=storage.getItem(slotKey(n));let stage='base',api,head,ui=defaultUI();
 if(disk!==null){const x=JSON.parse(disk);assert(x.schema===1&&x.slot===n&&['base','skill'].includes(x.stage)&&typeof x.raw==='string','Invalid campaign slot');stage=x.stage;api=stage==='skill'?createEarnedSkillCampaignAuthority():createSpatialCampaignAuthority();head=api.restore(x.raw);assert(head&&api.serialize(head)===x.raw,'Campaign save did not replay exactly');ui=uiShape(x.ui);assert(same(x,{schema:1,slot:n,stage,raw:x.raw,ui}),'Invalid slot envelope');if(ui.ready&&head.active){const b=api.activeState(head);assert(!b.battle.tick&&!b.battle.commands.length&&!b.result,'Invalid ready state');}}
 else{api=createSpatialCampaignAuthority();head=api.fresh();}
 const s={n,stage,api,head,ui,disk,terminal:null,persisted:true};opened.set(n,s);return s}
 function save(ui){const s=session();if(ui)s.ui=uiShape({...ui,rivals:true});const raw=JSON.stringify({schema:1,slot:s.n,stage:s.stage,raw:s.api.serialize(s.head),ui:s.ui});try{assert(storage.getItem(slotKey(s.n))===s.disk,'Slot changed elsewhere. Reload before saving.');storage.setItem(slotKey(s.n),raw);assert(storage.getItem(slotKey(s.n))===raw,'Save verification failed');s.disk=raw;s.persisted=true;return {ok:true,raw}}catch(e){s.persisted=false;return {ok:false,reason:e.message}}}
 function select(n){current=load(n);return info()}
 function info(){const s=session(),q=summary(s),first=MAPS.findIndex(m=>!q.distinctMaps.includes(m.id));return {...q,slot:s.n,stage:s.stage,persisted:s.persisted,active:q.active,ui:cp(s.ui),nextIndex:first<0?MAPS.length:first,unlocked:MAPS.filter((_,i)=>first<0||i<=first).map(m=>m.id),compatible:MAPS.filter(m=>{if(!q.foundation)return true;try{approvedSkillPin(m.id,7,q.foundation.skill);return true}catch{return false}}).map(m=>m.id),last:s.terminal?cp(s.terminal.effect):null}}
 function wrap(b){return {...b,earnedCampaign:true,earnedSlot:session().n}}
 function active(){const s=session();return s.head.active?wrap(s.api.activeState(s.head)):null}
 function raw(){const s=session();return s.head.active?s.api.activeRaw(s.head):s.terminal?.raw??null}
 function start(id,{retry=false}={}){const s=session(),q=info();assert(q.unlocked.includes(id),'Win the preceding operation first');assert(s.stage==='skill'||q.earned<3,'Choose an earned maneuver first');assert(q.compatible.includes(id),'Practice only for this maneuver');const oldRaw=s.api.serialize(s.head),oldUI=s.ui,oldTerminal=s.terminal,oldPersisted=s.persisted;if(s.head.active){assert(retry&&s.head.active.launch.map===id,'Continue or explicitly retry active operation');commit(s,{kind:'abandon',launch:s.head.active.launch.id})}
 s.terminal=null;commit(s,{kind:'start',mode:mode(s),map:id,seed:7});s.ui=defaultUI();const b=active();s.ui.showSupply=b.objective.kind==='hold';const result=save(s.ui);if(!result.ok){const api=s.stage==='skill'?createEarnedSkillCampaignAuthority():createSpatialCampaignAuthority(),head=api.restore(oldRaw);assert(head,'Could not recover prior campaign');Object.assign(s,{api,head,ui:oldUI,terminal:oldTerminal,persisted:oldPersisted});throw Error(result.reason)}return b}
 function choose(branch){const s=session();assert(s.stage==='base'&&!s.head.active&&summary(s).earned>=3,'Maneuver not available');const previous={stage:s.stage,api:s.api,head:s.head,ui:s.ui,terminal:s.terminal,persisted:s.persisted},old=s.api.serialize(s.head),next=createEarnedSkillCampaignAuthority(),head=next.freshFromPrior(old);s.stage='skill';s.api=next;s.head=head;commit(s,{kind:'foundation',branch});const r=save(defaultUI());if(!r.ok){Object.assign(s,previous);throw Error(r.reason);}return info()}
 function intent(c){if(c.kind==='skill')return {kind:'skill',siteId:c.siteId,skill:c.skill};if(c.kind==='develop')return {kind:'develop',siteId:c.siteId,action:c.action,role:c.role};if(c.type==='cancel')return {type:'cancel',orders:c.orders};return {sources:c.sources,target:c.target,pct:c.pct}}
 function action(c){const s=session();return {kind:'player',launch:s.head.active.launch.id,intent:intent(c)}}
 function quote(c){const s=session();if(!s.head.active||c?.owner!=='teal')return {ok:false,reason:'owner-authority'};try{return {...s.api.quote(s.head,action(c)).terms}}catch(e){return {ok:false,reason:e.message.replace(/^Player quote refused: /,'').replace(/^.*Unearned or unapproved maneuver.*$/,'unequipped')}}}
 function submit(c){const s=session(),q=quote(c);if(!q.ok)return q;if(q.stamp!==c.stamp)return {ok:false,reason:'stale-offer'};try{const effect=commit(s,action(c),c.stamp);return {...effect.receipt,commandId:effect.command.id}}catch(e){return {ok:false,reason:e.message}}}
 function advance(ticks){const s=session();commit(s,{kind:'advance',launch:s.head.active.launch.id,ticks});return active()}
 function surrender(){const s=session();try{commit(s,{kind:'surrender',launch:s.head.active.launch.id});return {ok:true,state:active()}}catch(e){return {ok:false,reason:e.message}}}
 function finish(ui){const s=session();if(s.terminal)return save(ui);const b=active();assert(b?.result,'No terminal result');const r=b.result,raw0=raw();let effect={insight:0,terminal:r};if(s.stage==='skill')effect=commit(s,{kind:'finish',mode:mode(s),launch:s.head.active.launch.id});else if(r.winner==='teal')effect=commit(s,{kind:'award',mode:mode(s),launch:s.head.active.launch.id});else commit(s,{kind:'abandon',launch:s.head.active.launch.id});s.terminal={raw:raw0,effect:cp(effect)};return save(ui)}
 function view(b){return (b.rules==='siderveil-spatial-learning2-skill-objective-proof-1'?skillObjective:chapter).view(b)}
 return Object.freeze({select,info,active,raw,start,choose,quote,submit,advance,surrender,finish,save,view,selected:()=>current?.n??null});
}

// UI uses old base labels without changing exact objective/receipt identity.
export const learningBase=id=>LEARNING_SPECS.find(s=>s.id===id)?.learningCandidate.source??null;
export function createLearningSlots(storage){const api=createRawLearningSlots(storage),base=id=>learningBase(id)??id,actual=id=>learningId(id)??id,info=()=>{const q=api.info();return {...q,family:'learning',actualDistinctMaps:q.distinctMaps,distinctMaps:q.distinctMaps.map(base),unlocked:q.unlocked.map(base),compatible:q.compatible.map(base)}};return Object.freeze({...api,info,select(n){api.select(n);return info()},choose(branch){api.choose(branch);return info()},start(id,o){return api.start(actual(id),o)}})}
