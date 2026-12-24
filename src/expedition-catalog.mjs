import {createExpeditionSeries} from './expedition-series.mjs';
import {maps as nullMaps,layouts as nullLayouts,metadata as nullMetadata} from './null-meridian-qualified-study.mjs';
import {maps as cohortMaps,layouts as cohortLayouts,metadata as cohortMetadata,itineraries,labels} from './foundry-null-qualified-data.mjs';
import {maps as archiveMaps,layouts as archiveLayouts,metadata as archiveMetadata} from './empyrean-archive-qualified-study.mjs';
import {maps as archiveCohortMaps,layouts as archiveCohortLayouts,metadata as archiveCohortMetadata,itineraries as archiveCohortItineraries,labels as archiveCohortLabels} from './archive-qualified-data.mjs';
import {maps as sovereignMaps,layouts as sovereignLayouts,metadata as sovereignMetadata,itineraries as sovereignItineraries,labels as sovereignLabels} from './sovereign-throne-qualified-data.mjs';
import {maps as sovereignFullMaps,layouts as sovereignFullLayouts,metadata as sovereignFullMetadata,itineraries as sovereignFullItineraries,labels as sovereignFullLabels} from './sovereign-qualified-data.mjs';
const nullMeridian={id:'null-meridian-proto',revision:2,rankedSeed:640437848,title:'Null Meridian: The Silent Crossing',fronts:nullMaps.map(m=>m.id),rivals:nullMaps.map(m=>Object.fromEntries(Object.entries(nullMetadata[m.id].rivalDoctrines).map(([owner,doctrine])=>[owner,{doctrine,policy:owner==='violet'?'cut':'expansion'}])))};
const existing=new Set(['exp-proto-circuit','exp-proto-commit','exp-proto-final',...nullMeridian.fronts]);
const extraMaps=cohortMaps.filter(m=>!existing.has(m.id));
const extraLayouts=Object.fromEntries(extraMaps.map(m=>[m.id,cohortLayouts[m.id]]));
const entries=itineraries.filter(e=>e.id!=='astral-foundry-proto').map(e=>e.id===nullMeridian.id?nullMeridian:{
 id:e.id,revision:1,rankedSeed:e.rankedSeed,title:e.name,sector:e.sector,lesson:e.lesson,fronts:e.fronts,
 rivals:e.fronts.map(id=>Object.fromEntries(Object.entries(cohortMetadata[id].rivalDoctrines).map(([owner,doctrine])=>[owner,{doctrine,policy:owner==='violet'?'cut':'expansion'}])))
});
const archiveItinerary={id:'empyrean-archive-proto',name:'The Living Index',sector:'empyrean-archive',rankedSeed:1,fronts:archiveMaps.map(m=>m.id),lesson:'Race three independent Seals for the exposed Index, secure both Locked Volumes with paid commitments along timed flanks, then hold all Three Lost Pages despite rival gates.'};
const archiveEntry={id:archiveItinerary.id,revision:1,rankedSeed:1,title:archiveItinerary.name,sector:archiveItinerary.sector,lesson:archiveItinerary.lesson,fronts:archiveItinerary.fronts,rivals:archiveMaps.map(m=>Object.fromEntries(Object.entries(archiveMetadata[m.id].rivalDoctrines).map(([owner,doctrine])=>[owner,{doctrine,policy:owner==='violet'?'cut':'expansion'}])))};
const archiveLabels=Object.fromEntries(archiveMaps.map(m=>[m.id,Object.fromEntries(m.nodes.map(n=>{
 const [part,suffix]=n.id.split('-');let label;
 if(m.id==='archive-proto-circuit')label=n.id==='index'?'Living Index':(['Aster','Lyra','Vesper'][Number(suffix)]+' '+({home:'Core',gate:'Gate Bastion',forge:'Forge',seal:'Seal Relay'})[part]);
 else if(suffix==='l'||suffix==='r')label=(suffix==='l'?'Aster ':'Vesper ')+({home:'Core',root:'Reserve Core',spare:'Reserve Core',forge:'Forge',shelf:'Shelf Relay',guard:'Guard Bastion',store:'Store Vault',cut:'Cut Relay',north:'North Bastion',south:'Southern Vault'})[part];
 else label=({folio:'Folio Vault',wall:'Archive Wall',codex:'Codex Vault','page-a':'First Page Relay','page-b':'Second Page Relay','page-c':'Third Page Relay'})[n.id];
 if(!label||label.includes('undefined'))throw TypeError('unlabeled Archive node '+n.id);return [n.id,label]}))]));
const archiveExtraMaps=archiveCohortMaps.filter(m=>!archiveEntry.fronts.includes(m.id));
const archiveExtraLayouts=Object.fromEntries(archiveExtraMaps.map(m=>[m.id,archiveCohortLayouts[m.id]]));
const archiveExtraItineraries=archiveCohortItineraries.filter(e=>e.id!==archiveEntry.id);
const archiveExtraEntries=archiveExtraItineraries.map(e=>({
 id:e.id,revision:1,rankedSeed:e.rankedSeed,title:e.name,sector:e.sector,lesson:e.lesson,fronts:e.fronts,
 rivals:e.fronts.map(id=>Object.fromEntries(Object.entries(archiveCohortMetadata[id].rivalDoctrines).map(([owner,doctrine])=>[owner,{doctrine,policy:owner==='violet'?'cut':'expansion'}])))
}));
const sovereignExtraItineraries=sovereignFullItineraries.filter(e=>!sovereignItineraries.some(p=>p.id===e.id));
const sovereignExtraMaps=sovereignFullMaps.filter(m=>!sovereignMaps.some(p=>p.id===m.id));
const sovereignExtraLayouts=Object.fromEntries(sovereignExtraMaps.map(m=>[m.id,sovereignFullLayouts[m.id]]));
const sovereignEntries=[...sovereignItineraries,...sovereignExtraItineraries].map(e=>({id:e.id,revision:1,rankedSeed:e.rankedSeed,title:e.name,sector:e.sector,lesson:e.lesson,fronts:e.fronts,rivals:e.fronts.map(id=>Object.fromEntries(Object.entries((sovereignMetadata[id]??sovereignFullMetadata[id]).rivalDoctrines).map(([owner,doctrine])=>[owner,{doctrine,policy:owner==='violet'?'cut':'expansion'}])))}));
const allMaps=[...nullMaps,...extraMaps,...archiveMaps,...archiveExtraMaps,...sovereignMaps,...sovereignExtraMaps];
const microEntry=e=>{const frontRules=e.fronts.map(id=>{const m=allMaps.find(x=>x.id===id);return m.objective.kind==='commit'&&m.objective.siteGoals?'siderveil-expedition-dual-micro-1':'siderveil-expedition-front-1'});return frontRules.includes('siderveil-expedition-dual-micro-1')?{...e,revision:e.revision+(sovereignEntries.some(x=>x.id===e.id)?0:1),frontRules}:e};
export const series=createExpeditionSeries({operations:[...entries,archiveEntry,...archiveExtraEntries,...sovereignEntries].map(microEntry),maps:allMaps,layouts:{...nullLayouts,...extraLayouts,...archiveLayouts,...archiveExtraLayouts,...sovereignLayouts,...sovereignExtraLayouts}});
export const {EXPEDITIONS,initOperation,operationView,availableOperationDoctrines,quoteTransfer,quoteObjectiveOrder,legalOrders,legalObjectiveOrders,submit,step,advanceFront,retryFront,serializeOperation,restoreOperation}=series;
export const nullMeridianLayouts=nullLayouts;
export const metadata=Object.freeze({...cohortMetadata,...nullMetadata,...archiveCohortMetadata,...archiveMetadata,...sovereignFullMetadata,...sovereignMetadata});
export const expeditionLayouts=series.layouts;
const immutable=x=>{if(x&&typeof x==='object'){for(const v of Object.values(x))immutable(v);Object.freeze(x)}return x};
export const expeditionItineraries=immutable(structuredClone([...itineraries,archiveItinerary,...archiveExtraItineraries,...sovereignItineraries,...sovereignExtraItineraries]));
export const expeditionNodeLabels=immutable(structuredClone({...labels,...archiveCohortLabels,...archiveLabels,...sovereignFullLabels,...sovereignLabels}));
