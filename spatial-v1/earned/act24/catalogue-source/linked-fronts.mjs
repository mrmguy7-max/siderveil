import {fourChapterCandidate,createZenithRegistry} from './spatial-zenith-chapter.mjs';
const get=id=>JSON.parse(JSON.stringify(fourChapterCandidate.catalogue.find(x=>x.id===id)));
const alter=(id,variant,title,fn)=>{let x=get(id);x.id=variant;x.map.id=variant;x.title=title;x.revision=1;fn(x);return x};
const west=(x)=>{const o=x.objective;o.steps=[{sites:['c'],ticks:o.steps[0].ticks},o.steps[1],{sites:['e'],ticks:o.steps[2].ticks}];o.sites=o.steps.flatMap(s=>s.sites);x.map.protectedSites=o.sites;x.lesson='Claim the west Relay, central objective, then east Relay. Keep every earlier claim supplied.';};
export const CHOIR_W=alter('spatial-choirs-heart-b','spatial-choir-heart-west','Choirs Heart: West Refrain',west);
export const GATE_W=alter('spatial-crown-stars-b','spatial-crown-gate-west','Crown of Stars: West Gate',west);
export const CROWN_E=alter('spatial-crown-stars-c','spatial-crown-stars-east','Crown of Stars: East Charter',x=>{x.lesson='Choose a vulnerable early Bastion in exchange for a direct far-eastern Relay supply route. Secure the Crown Vault with two independent paths.';x.map.supplyLinks=x.map.supplyLinks.map(e=>e.includes('a')&&e.includes('m')?['e','m']:e.includes('e')&&e.includes('k')?['a','k']:e);});
export const LINKED_VARIANTS=[CHOIR_W,GATE_W,CROWN_E];
export const linkedRegistry=createZenithRegistry([...fourChapterCandidate.catalogue,...LINKED_VARIANTS]);
