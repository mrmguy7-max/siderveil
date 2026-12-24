import {createHash} from '../portable-sha.mjs';
import {chapter as opening} from './catalogue-source/spatial-opening-chapter.mjs';
import {LATER,tierSpec} from './catalogue-source/tier-catalogue.mjs';
import {PROVISIONAL_TIER_SELECTION} from './catalogue-source/tier-provisional-selection.mjs';
import {LEARNING_SPECS} from '../spatial/learning-catalogue.mjs';
const cp=x=>JSON.parse(JSON.stringify(x)),freeze=x=>{if(x&&typeof x==='object'&&!Object.isFrozen(x)){Object.values(x).forEach(freeze);Object.freeze(x)}return x};
export const hash=x=>createHash('sha256').update(typeof x==='string'?x:JSON.stringify(x)).digest('hex');
export const ACT_RULES='siderveil-act24-candidate-authority-1',FRONT_RULES='siderveil-act24-skill5-objective-1',SCHEDULER='siderveil-act24-public-goal-policy-1';
export const STAGE_COSTS=freeze([3,3,2,8]),SEED=7;
const baseNumbers=opening.catalogue.map((s,i)=>({number:i+1,...cp(s)})).concat(cp(LATER));
const byBase=new Map(baseNumbers.map(s=>[s.id,s]));
const direct=n=>baseNumbers.find(x=>x.number===n).id;
const ops=Array.from({length:24},(_,i)=>{const n=i+1,id='act-operation-'+String(n).padStart(2,'0');if(n===12)return {id,number:n,title:'Triune Accord',kind:'triune',fronts:['spatial-triune-accord-a','spatial-triune-accord-b-anchor','spatial-triune-accord-b-passage','spatial-triune-accord-b'],requiredFronts:2};
 if(n===18)return {id,number:n,title:"Choir's Heart",kind:'choir',fronts:['spatial-choirs-heart-a','spatial-choirs-heart-b','spatial-choir-heart-west'],requiredFronts:2};
 if(n===24)return {id,number:n,title:'Crown of Stars',kind:'crown',fronts:['spatial-crown-stars-a','spatial-crown-stars-b','spatial-crown-gate-west','spatial-crown-stars-c','spatial-crown-stars-east'],requiredFronts:3};
 const base=direct(n);return{id,number:n,title:byBase.get(base).title,kind:'single',fronts:[base],requiredFronts:1};});
export const OPERATIONS=freeze(ops);
export const SECTIONS=freeze(Array.from({length:4},(_,i)=>({id:'act-section-'+(i+1),bonusInsight:1,operations:ops.slice(i*6,i*6+6).map(x=>x.id)})));
export const SOURCE_EVIDENCE=freeze({normal:'exact authored original identities; qualified older generic per-front evidence except Prismatic which requires authored/new-skill witness; new skill rule qualification pending',learning:'separate provisional calibrated identities; no complete tier claim',expert:'discrete only; not part of this candidate'});
export function frontSpec(base,tier='normal-candidate'){const b=byBase.get(base);if(!b)throw Error('Unknown authored front');if(tier==='normal-candidate')return cp(b);if(tier==='learning-candidate'){if(b.number<=6){const l=LEARNING_SPECS.find(x=>x.learningCandidate.source===base);return {...cp(l),number:b.number}}const p=PROVISIONAL_TIER_SELECTION[base];if(!p)throw Error('Unqualified learning front');return {...tierSpec(base,p.learning),number:b.number};}throw Error('Unapproved candidate tier');}
export function olderEvidence(base,tier){const b=byBase.get(base);if(!b)return false;if(b.number<=6)return tier==='normal-candidate'?'original-authored':base==='spatial-ashen-anchor'?'learning-native-unresolved':'learning-v2-model';return PROVISIONAL_TIER_SELECTION[base]?.evidenceStatus[tier==='normal-candidate'?'standard':'learning']?'older-front-holdout':'older-front-not-qualified';}
export const operationFor=id=>OPERATIONS.find(o=>o.id===id);
const planCache=new Map();
export function candidatePlan(tier='normal-candidate'){if(planCache.has(tier))return planCache.get(tier);const fronts=OPERATIONS.flatMap(o=>o.fronts).map(base=>{const spec=frontSpec(base,tier);return {base,id:spec.id,revision:spec.revision,specSha:hash(spec),mapSha:hash(spec.map),policySha:hash(spec.rivalPolicy),objectiveSha:hash(spec.objective),olderEvidence:olderEvidence(base,tier)}});
 const plan={version:ACT_RULES,tier,ranked:false,qualification:'private-research-only',operations:OPERATIONS,sections:SECTIONS,frontRules:FRONT_RULES,scheduler:SCHEDULER,seed:SEED,stageCosts:STAGE_COSTS,fronts};const result=freeze({...plan,sha:hash(plan)});planCache.set(tier,result);return result;}
