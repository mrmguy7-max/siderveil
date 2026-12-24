import {AFTERIMAGE_MAPS,afterimageSpec} from './afterimage-maps.mjs';
import {createAfterimageRegistry} from './afterimage-objective.mjs';
import {chooseRivalSkill} from './expert-skill-policy.mjs';
import {chooseRival} from './spatial-rival.mjs';
import * as core from './free-space-core.mjs';
const PLAYER='teal',ROLE={core:12,forge:8,relay:6,bastion:5,vault:4};
export const AFTERIMAGE_SEED=47;
export const AFTERIMAGE_CARDS=Object.freeze(AFTERIMAGE_MAPS.map(m=>({id:m.id,title:m.title,lesson:m.lesson,kind:m.objective.kind})));
const variants=[[null,false],[null,true],['weave',true],['bloom',true],['aegis',true]];
const exact=createAfterimageRegistry(AFTERIMAGE_MAPS.flatMap(m=>variants.map(([b,r])=>afterimageSpec(m.id,b,r))));
export const afterimagePreview=id=>exact.catalogue.find(s=>s.id===id);
export const isAfterimage=id=>!!afterimagePreview(id);
export const afterimageId=(base,branch='none')=>afterimageSpec(base,branch==='none'?null:branch,true).id;
export const afterimageStorageKey=id=>'siderveil.spatial-afterimage.v1.'+id;
export function augmentAfterimageRouter(prior){
 const method=name=>(s,...args)=>isAfterimage(s.id)?exact[name](s,...args):prior[name](s,...args);
 return {...prior,catalogue:[...prior.catalogue,...exact.catalogue],begin:(id,...args)=>isAfterimage(id)?exact.begin(id):prior.begin(id,...args),quote:method('quote'),submit:method('submit'),advance:method('advance'),view:method('view'),serialize:method('serialize'),surrender:method('surrender'),restore:raw=>exact.restore(raw)??prior.restore(raw)};
}
const priority=(s,owner)=>{const o=s.objective;if(o.kind==='investment')return [...o.sites,o.investmentSite];if(o.kind==='relief')return [...o.sites,...o.preserve];if(o.kind==='braided'&&!s.stages[owner].stage)return [o.first];return o.sites;};
export function afterimageRivalTick(s,record=()=>{}){
 if(!isAfterimage(s.id)||s.result)return;
 const b=s.battle,p=afterimagePreview(s.id).rivalPolicy,t=b.tick;if(t%p.cadence!==0)return;
 const owners=b.map.owners,offset=(Math.floor(t/p.cadence)+AFTERIMAGE_SEED)%owners.length;
 const pay=(cmd,why)=>{const q=exact.quote(s,cmd,'rival');if(!q.ok)return false;const r=exact.submit(s,{...cmd,stamp:q.stamp},'rival');if(r.ok)record({kind:why,tick:t,owner:cmd.owner,command:cmd,accepted:r});return r.ok;};
 for(let i=0;i<owners.length;i++){const owner=owners[(offset+i)%owners.length];if(owner===PLAYER||s.result)continue;const holding=s.holdSince[owner]!==null,goals=priority(s,owner),roleInfo=n=>({value:(ROLE[n.type]??4)+(goals.includes(n.id)?15:0),rate:n.stats.rate/1000,cap:n.stats.cap});
  let developed=false;if(t%200===0&&!holding){const d=core.chooseDevelopment(b,owner,'dev-'+owner+'-'+t);if(d?.command&&pay(d.command,'development'))developed=true;}
  const decide=()=>chooseRival(b,owner,{seed:AFTERIMAGE_SEED,profile:p.profile,minimum:p.minimum,cadence:1,roleInfo});
  let d=decide();if(afterimagePreview(s.id).contract.rival){const skill=chooseRivalSkill(b,owner,d,roleInfo);if(skill&&pay(skill.command,'rival-skill')){if(s.result)continue;d=decide();}}
  if(!developed&&d?.kind==='order'&&(!holding||d.reason.kind==='reinforce-threat'))pay(d.cmd,d.reason.kind);
 }
}
const labels=ids=>ids.map(x=>x.toUpperCase()).join('/');
const branchName={weave:'Weave',bloom:'Bloom',aegis:'Aegis'};
export function afterimageBrief(v){
 const o=v.objective,p=afterimagePreview(v.scenarioId),branch=p?.contract.branch,t=o.ticks/core.HZ;
 switch(o.kind){
 case'investment':return 'Upgrade Forge B, then supply Vault E and hold for '+t+'s. Forge B must stay supplied.';
 case'relief':return 'Keep both enclaves D/F owned, reconnect their supply from home, then hold Vault H '+t+'s.';
 case'fourfold':return 'Four factions. Supply both Relay J/K and hold '+t+'s.';
 case'dual-root':return 'Supply Vault G from two DIFFERENT owned Cores using disjoint routes; hold '+t+'s.';
 case'braided':return 'Hold Vault F with two routes '+o.firstTicks/core.HZ+'s, then supply Relay H '+t+'s while retaining both routes.';
 case'branch-proof':return !branch?'Supply Vault E and hold '+t+'s. No-branch practice cannot earn this contract signature.':('Use '+branchName[branch]+' to '+({weave:'deliver six actual Foldspace units to Vault E',bloom:'redirect six actual Starforge production units',aegis:'delay six hostile units with Event Horizon'}[branch])+', then hold supplied Vault E '+t+'s.');
 }
 return '';
}
export function afterimageHint(id){
 const p=afterimagePreview(id);if(!p)return '';
 const rival=Object.entries(p.config.treeLoadouts??{}).filter(([o])=>o!=='teal').map(([o,v])=>o[0].toUpperCase()+o.slice(1)+': '+(v.length?branchName[v[0].branch]+' '+(v[0].stage===1?'base':'L'+(v[0].stage-1)):'no skill')).join(' · ');
 return (p.objective.kind==='relief'?'Protect western Forge D first; try supplied-home reinforcement or a direct rescue. A lost enclave prevents mastery, but you can finish the battle.':p.objective.kind==='branch-proof'?'Keep enough reserve to pay the chosen ability. Rival goal holds and ordinary conquest remain possible.':p.objective.kind==='fourfold'?'Three independently acting rivals: copper square, violet triangle, amber cross. Supply matters; flights remain free.': 'Free flights; supply lines show connections, not travel restrictions.')+(rival?' '+rival+'.':'');
}
export function afterimageStatus(v){
 const o=v.objective,p=v.holdProgress[PLAYER]??0,t=o.ticks/core.HZ,goal=o.sites.every(id=>v.sites.some(n=>n.id===id&&n.owner===PLAYER&&n.supplied));let detail=labels(o.sites)+' '+(p/core.HZ).toFixed(1)+'/'+t+'s',desc=goal?'Holding objective':'Capture and supply goal',max=o.ticks,value=p;
 if(o.kind==='investment'){desc=!v.investment[PLAYER]?'Upgrade Forge B first':!v.sites.some(n=>n.id==='b'&&n.owner===PLAYER&&n.supplied)?'Restore Forge B supply':desc;}
 if(o.kind==='relief'){const connected=o.preserve.filter(id=>v.sites.some(n=>n.id===id&&n.owner===PLAYER&&n.supplied)).length;desc=v.reliefLost.length?'Enclave lost: mastery unavailable':connected<2?'Reconnect enclaves '+connected+'/2':desc;}
 if(o.kind==='dual-root')desc='Distinct Core routes '+v.routeCounts[PLAYER]+'/2'+(v.routeCounts[PLAYER]===2?' · hold':'');
 if(o.kind==='braided'){const s=v.stages[PLAYER];if(!s.stage){max=o.firstTicks;value=s.since===null?0:v.tick-s.since;detail='1/2 · Vault F '+(value/core.HZ).toFixed(1)+'/'+o.firstTicks/core.HZ+'s';desc='Supply routes '+v.routeCounts[PLAYER]+'/2';}else{detail='2/2 · Relay H '+(p/core.HZ).toFixed(1)+'/'+t+'s';desc='Keep Vault F routes '+v.routeCounts[PLAYER]+'/2';}}
 if(o.kind==='branch-proof'){const b=afterimagePreview(v.scenarioId)?.contract.branch;if(!b)desc='Practice only · choose a branch for mastery';else if(v.branchEffects[b]<o.minimumEffect)desc=branchName[b]+' effect '+v.branchEffects[b]+'/'+o.minimumEffect;else desc=branchName[b]+' effect verified · '+(goal?'hold':'supply goal');}
 return {detail,desc,max,value};
}
export function afterimageSiteCue(s,id){
 if(!isAfterimage(s.id))return '';
 const o=s.objective;if(o.kind==='investment'&&id===o.investmentSite)return s.invested[PLAYER]?'Forge upgrade completed':'Required paid Forge upgrade';
 if(o.kind==='relief'&&o.preserve.includes(id))return s.reliefLost.includes(id)?'Enclave lost: mastery unavailable':'Protect this enclave';
 if(o.kind==='dual-root'&&o.sites.includes(id))return 'Distinct Core routes '+s.routeCounts[PLAYER]+' of 2';
 if(o.kind==='braided'&&id===o.first)return 'First goal: two supply routes '+s.routeCounts[PLAYER]+' of 2';
 if(o.kind==='braided'&&id===o.second)return 'Second goal';
 return '';
}
