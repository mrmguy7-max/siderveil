import {progressionTierLink} from './tier-navigation.mjs';
import {storage,defaults} from './storage.mjs';
import {canonicalActiveBattle} from './ordinary-active.mjs';
import {authoredMaps,MAP_IDS,SECTOR_NAMES,campaignPath,TIERS,isUnlocked,completedSector,DOCTRINES,doctrineAvailable} from './progression.mjs';
import {EXPEDITIONS,expeditionItineraries} from './expedition-catalog.mjs';
import {expeditionStore} from './expedition-store.mjs';
import {inspectOperation,specFor,validateTransition,historicalSpec} from './expedition-adapter.mjs';
import {OPENING_TRIALS} from './trial-suite.mjs';
import {openingTrialStore,trialUnlocked} from './opening-trial-store.mjs';
import {CONCLAVES} from './conclave-catalog.mjs';
import {conclaveStore,conclaveUnlocked} from './conclave-store.mjs';
import {SIEGES} from './siege-catalog.mjs';
import {siegeStore,siegeUnlocked} from './siege-store.mjs';
import {ASCENDANTS} from './ascendant-catalog.mjs';
import {ascendantStore,ascendantUnlocked} from './ascendant-store.mjs';
import {readRecording} from './echo-lab.mjs';
import {readEchoArchive} from './echo-archive.mjs';
import {customSlotAllowance} from './custom-chain.mjs';
import {FRACTURE_THEATRES} from './fracture-campaign-catalog.mjs';
import {createFractureBattleAdapter} from './fracture-battle-adapter.mjs';
import {scalableFractureStore} from './fracture-campaign-scale-store.mjs';
import {FRONTS as fractureFronts} from './fracture-maps.mjs';
const known=Object.freeze([...TIERS]);
const entry=(id,title,source,unlocked,desc)=>({id,title,source,unlocked,desc});
function safeLoad(ctor){try{const r=ctor();return r?.ok===true?{ok:true,value:r.value}:{ok:false,value:null};}catch{return{ok:false,value:null}}}
const legacyActive=(a,kind,r)=>!!canonicalActiveBattle(a,kind,r);
export function readChronicle(store){
 // Readers are permitted only getItem; an accidental mutation cannot touch records.
 const ro=Object.freeze({getItem:key=>store.getItem(key),setItem(){throw Error('Chronicle is read only')},removeItem(){throw Error('Chronicle is read only')}});
 const legacy=storage(ro,{canWrite:()=>false,validateActive:legacyActive});const base=legacy.load('ranked'),baseOK=!legacy.blocked.has('ranked');
 const exp=expeditionStore(ro,{inspectOperation,specFor,validateTransition,canArchivePrivate:(id,revision)=>!!historicalSpec(id,revision),canWrite:()=>false});
 const e=safeLoad(()=>exp.load('ranked'));const er=()=>e.value;
 const t=safeLoad(()=>openingTrialStore(ro,{readRanked:er,canWrite:()=>false}).load('ranked'));
 const c=safeLoad(()=>conclaveStore(ro,{readRanked:er,itineraries:expeditionItineraries,canWrite:()=>false}).load('ranked'));
 const s=safeLoad(()=>siegeStore(ro,{readRanked:er,itineraries:expeditionItineraries,canWrite:()=>false}).load('ranked'));
 const a=safeLoad(()=>ascendantStore(ro,{readRanked:()=>c.value,canWrite:()=>false}).load('ranked'));
 const fracture=safeLoad(()=>{const db=scalableFractureStore(ro,{adapter:createFractureBattleAdapter(fractureFronts),readConclave:()=>c.value,canWrite:()=>false});const loaded=db.load('ranked');if(!loaded.ok)return loaded;return{ok:true,value:Object.fromEntries(known.map(tier=>[tier,db.atlas('ranked',tier)]))}});
 let echo={ok:true,available:false,count:0};try{const archive=readEchoArchive(ro),record=readRecording(ro);echo={ok:true,available:!!record,count:archive.items.length,title:record?authoredMaps[record.mapId]?.title??'Saved battle':null}}catch{echo={ok:false,available:false,count:null}}
 return {settings:legacy.load('settings')??defaults(),base:{ok:baseOK,value:baseOK?base:null},exp:e,trial:t,conclave:c,siege:s,ascendant:a,fracture,echo};
}
export function initialChronicleTier(data){
 const base=data?.base; if(!base?.ok)return "learning";
 const record=base.value; if(known.includes(record?.active?.difficulty))return record.active.difficulty;
 return [...known].reverse().find(tier=>Object.values(record?.stars??{}).some(row=>(row?.[tier]??0)>0))??"learning";
}
function rowStatus(rows,tier,kind){const r=rows?.[tier];const clear=kind==='stars'?(Number.isInteger(r)&&r>0):kind==='act'?!!r?.main:!!(r?.wins>=1);const mastery=kind==='stars'?(r===3):kind==='signature'?(r?.signatureWins>=1):kind==='act'?!!r?.alternate:clear;return {clear,mastery,stars:kind==='stars'?(r||0):null};}
function group(id,title,tag,link,source,rows,kind,eligibility,tier,desc){
 const eligible=!!source.ok;const records=eligible?rows.map(r=>{const status=rowStatus(r.source,tier,kind);return {...r,...status,unlocked:status.clear||r.unlocked};}):[];
 const clears=eligible?records.filter(r=>r.clear).length:null,mastered=eligible?records.filter(r=>r.mastery).length:null;const next=eligible?(records.find(r=>r.unlocked&&!r.clear)??records.find(r=>r.clear&&!r.mastery&&['stars','signature','act'].includes(kind))):null;
 const available=records.some(r=>r.unlocked);return {id,title,tag,link,desc,count:rows.length,kind,eligible,eligibility,available,clears,mastered,records:records.map(({source,...r})=>r),next:next?{title:next.title,kind:next.clear?'mastery':'clear',desc:next.desc}:null};}
export function chronicleView(data,tier){
 if(!known.includes(tier))throw Error('Unknown chronicle tier');const br=data.base.value,er=data.exp.value,cr=data.conclave.value;
 const allBase=data.base.ok&&MAP_IDS.every(id=>TIERS.slice(TIERS.indexOf(tier)).some(t=>(br.stars[id]?.[t]??0)>0));
 const base=group('campaign','The Original Campaign','Stars','./index.html?view=campaign&tier='+encodeURIComponent(tier),data.base,MAP_IDS.map(id=>entry(id,authoredMaps[id].title,br?.stars?.[id],data.base.ok&&isUnlocked(br,id,tier),campaignPath.find(x=>x.mapId===id)?.hint)), 'stars','Complete each operation on this or a harder tier to unlock the next.',tier,'Learn the foundations, then earn the two tactical bonus stars for every map.');
 const exp=group('expeditions','Beyond the Veil','Seals',progressionTierLink('expeditions.html',tier),data.exp,EXPEDITIONS.map((x,i)=>entry(x.id,expeditionItineraries.find(y=>y.id===x.id)?.name??x.title,er?.records?.[x.id],allBase&&(i===0||TIERS.slice(TIERS.indexOf(tier)).some(t=>er?.records?.[EXPEDITIONS[i-1].id]?.[t]?.wins>=1)),expeditionItineraries.find(y=>y.id===x.id)?.lesson)), 'seal','Clear the original campaign to unlock ranked Expeditions; Practice is available.',tier,'Connect multiple fronts and earn each constellation’s seal.');
 const trials=group('trials','Trials','Certificates',progressionTierLink('trials.html',tier),data.trial,OPENING_TRIALS.map(x=>entry(x.id,x.title,data.trial.value?.records?.[x.id],data.exp.ok&&trialUnlocked(er,x.id,tier),'Complete the specific authored objective.')), 'certificate','Clear each Trial’s linked Expedition at this tier or higher; Practice is available.',tier,'Focused experiments test movement, economy and positional play.');
 const conclave=group('conclave','Conclave War','Signatures',progressionTierLink('conclave.html',tier),data.conclave,CONCLAVES.flatMap(x=>x.routes.map(r=>entry(r.id,r.title,cr?.records?.[x.id]?.[r.id],data.exp.ok&&conclaveUnlocked(er,expeditionItineraries,tier),r.disclosedConsequence))), 'signature','Clear the six Sovereign Convergence Expeditions at this tier or higher.',tier,'Branch through a rival’s response and win the intended signature.');
 const siege=group('siege','Siege Theatre','Signatures',progressionTierLink('siege.html',tier),data.siege,SIEGES.map(x=>entry(x.id,x.title,data.siege.value?.records?.[x.id],data.exp.ok&&siegeUnlocked(er,expeditionItineraries,x.id,tier),x.mastery)), 'signature','Clear the six Expeditions of the corresponding constellation.',tier,'Reopen severed routes or deny rival relief, then master the theatre.');
 const ascendant=group('ascendant','Ascendant Mastery','Signatures',progressionTierLink('ascendant.html',tier),data.ascendant,ASCENDANTS.map(x=>entry(x.id,x.title,data.ascendant.value?.records?.[x.id],data.conclave.ok&&ascendantUnlocked(cr,tier),x.mastery)), 'signature','Clear a full Conclave route at this tier or higher.',tier,'Hold the Circuit and complete the paid reserve stage.');
 const f=data.fracture?.value?.[tier],fs=f?.stations??[],fe=f?.earned??[];const fracture=group('fracture','The Fracture Accord','Act Marks',progressionTierLink('fracture.html',tier),data.fracture??{ok:false},FRACTURE_THEATRES.filter(t=>t.qualification!=='draft').map(t=>{const earned=fe.find(x=>x.theatreId===t.id),st=fs.find(x=>x.theatreId===t.id);return entry(t.id,t.title,{[tier]:{main:!!earned,alternate:!!earned?.alternate}},st?.status==='next'||st?.status==='cleared',t.brief);}), 'act','Clear a full Conclave route at this tier or higher. Practice is open.',tier,'Choose a route, spend limited Charter Seals and discover consequences in the next theatre.');fracture.actRewards=f?.rewards??[];
 const groups=[base,exp,trials,conclave,siege,ascendant,fracture];
 const doctrineCount=data.base.ok?DOCTRINES.filter(x=>x.afterSector<=completedSector(br)).length:null;
 const next=groups.filter(x=>x.eligible&&x.next).map(x=>({mode:x.title,link:x.id==='campaign'?'./index.html?view=campaign&tier='+encodeURIComponent(tier)+'&map='+encodeURIComponent(x.records.find(r=>r.title===x.next.title)?.id??''):x.link,...x.next}));
 const marks=groups.filter(x=>x.eligible).flatMap(g=>g.records.filter(r=>r.clear).map(r=>({mode:g.title,title:r.title,mark:r.mastery&&g.kind==='stars'?'★★★':g.kind==='stars'?'★'.repeat(r.stars):g.kind==='signature'?(r.mastery?'Signature':'Clear'):g.kind==='act'?(r.mastery?'Two Paths':'Theatre Seal'):g.kind==='seal'?'Seal':g.kind==='certificate'?'Certificate':g.tag})));
 // Difficulty is intentionally separate: a harder-tier unlock never earns the lower-tier badge.
 return {tier,groups,marks,doctrineCount,doctrineTotal:DOCTRINES.length,customSlots:data.exp.ok?customSlotAllowance(er,expeditionItineraries):null,echo:data.echo,next,unavailable:groups.filter(x=>!x.eligible).map(x=>x.title)};
}
