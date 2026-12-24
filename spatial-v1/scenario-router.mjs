// UI route dispatch only. Imports exact sealed interpreters; no objective rule edits.
import * as core from './free-space-core.mjs';
import {tutorialBattleIdentity,TUTORIAL_SAVE_KEY} from './free-space-tutorial.mjs';
export const TUTORIAL_ID='tutorial',FORK_ID='fork',FAIR_CROSSWIND_ID='fair-crosswind',SKILL_SANDBOX_ID='skill-sandbox',SKILL_PRACTICE_ID='skill-practice';
export const ADVANCED_ID='advanced-sandbox',UNIFIED_ID='skill-tree-sandbox',SUPPORT_ID='goal-support-preview',APPEARANCE_ID='appearance-preview';
export const isOrdinarySkillLab=id=>id===SKILL_SANDBOX_ID||id===SKILL_PRACTICE_ID;
export const isSkillLab=id=>isOrdinarySkillLab(id)||id===ADVANCED_ID||id===UNIFIED_ID||id===SUPPORT_ID||id===APPEARANCE_ID;
export const SKILL_LAB_IDS=Object.freeze(['relay-surge','accelerate','ward']);
export const validSkill=id=>SKILL_LAB_IDS.includes(id)?id:'relay-surge';
const DIRECT=new Set([TUTORIAL_ID,FORK_ID,FAIR_CROSSWIND_ID,SKILL_SANDBOX_ID,SKILL_PRACTICE_ID,ADVANCED_ID,UNIFIED_ID,SUPPORT_ID,APPEARANCE_ID]);
export const isDirect=id=>DIRECT.has(id);
export const DIRECT_TITLES=Object.freeze({tutorial:'Learning guide',fork:'Freeplay rehearsal','fair-crosswind':'Counterstroke rehearsal','skill-sandbox':'Skill Sandbox','skill-practice':'Skill Practice','advanced-sandbox':'Advanced Sandbox','skill-tree-sandbox':'Skill Tree Lab','goal-support-preview':'Goal Support Preview','appearance-preview':'Appearance Preview'});
export function directStorageKey(id){return id===TUTORIAL_ID?TUTORIAL_SAVE_KEY:id===FORK_ID?'siderveil.free-space-fair-rival-pilot.fork.v1':id===FAIR_CROSSWIND_ID?'siderveil.free-space-fair-rival-pilot.crosswind.v1':null;}
export function makeScenarioRouter(objective,maps,{pace=2}={}){
 const config=(id,maneuver,advanced,tree)=>({speed:id===FAIR_CROSSWIND_ID||id===ADVANCED_ID||id===UNIFIED_ID||id===SUPPORT_ID?5000:10000,dispatchMode:'staggered',unitsPerTick:id===FAIR_CROSSWIND_ID?4:id===TUTORIAL_ID?2:pace,development:'pilot',...(id===FAIR_CROSSWIND_ID?{maxTicks:500}:{}),...(id===SUPPORT_ID?tree:id===UNIFIED_ID?(tree??{treeMode:'sandbox',treeLoadouts:{teal:['weave','bloom','aegis'].map(branch=>({branch,stage:4})),copper:[{branch:'aegis',stage:3}]}}):id===ADVANCED_ID?{advancedMode:'sandbox',advancedLoadouts:advanced?.loadouts??{teal:{foldspace:3,starforge:3,horizon:3},copper:{horizon:2}},...(advanced?.mode==='repeat'?{advancedRepeat:true,advancedRepeatOwner:'teal'}:advanced?.mode==='unbound'?{advancedUnlimited:true,advancedUnlimitedOwner:'teal'}:{})}:isOrdinarySkillLab(id)?{skillMode:id===SKILL_SANDBOX_ID?'sandbox':'normal',skillLoadouts:{teal:id===SKILL_SANDBOX_ID?SKILL_LAB_IDS:[validSkill(maneuver)],copper:id===SKILL_SANDBOX_ID?SKILL_LAB_IDS:[validSkill(maneuver)]}}:{})});
 const wrap=(id,battle)=>({id,battle,player:'teal',objective:{kind:'rehearsal'},result:null});
 const begin=(id,{maneuver,advanced,tree}={})=>isDirect(id)?wrap(id,core.init(id===SUPPORT_ID||id===APPEARANCE_ID?maps[id]:isSkillLab(id)?maps[SKILL_SANDBOX_ID]:maps[id],config(id,maneuver,advanced,tree))):objective.begin(id);
 const quote=(s,c,origin='player')=>isDirect(s.id)?(((origin==='player')===(c?.owner===s.player)&&['player','rival'].includes(origin))?core.quote(s.battle,c):{ok:false,reason:'owner-authority'}):objective.quote(s,c,origin);
 const submit=(s,c,origin='player')=>isDirect(s.id)?(((origin==='player')===(c?.owner===s.player)&&['player','rival'].includes(origin))?core.submit(s.battle,c):{ok:false,reason:'owner-authority'}):objective.submit(s,c,origin);
 const view=s=>isDirect(s.id)?{...core.view(s.battle),objective:s.objective,holdProgress:{},result:null,canSurrender:false}:objective.view(s);
 const advance=(s,n)=>{if(isDirect(s.id)){core.step(s.battle,n);return s}return objective.advance(s,n)};
 const serialize=s=>isDirect(s.id)?core.serialize(s.battle):objective.serialize(s);
 const restoreDirect=(id,raw)=>{if(!isDirect(id)||isSkillLab(id))return null;const b=core.restore(raw);if(!b||core.serialize(b)!==raw)return null;const identity=tutorialBattleIdentity(begin(id).battle)(b)||(id===FORK_ID&&[2,4].some(n=>tutorialBattleIdentity(core.init(maps[id],{...config(id),unitsPerTick:n}))(b)));if(!identity)return null;return wrap(id,b)};
 const surrender=(s,owner)=>isDirect(s.id)?{ok:false,reason:'surrender-unavailable'}:objective.surrender(s,owner);
 return {catalogue:objective.catalogue,begin,quote,submit,view,advance,serialize,restore:objective.restore,restoreDirect,surrender};
}
