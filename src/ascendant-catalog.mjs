import * as crucible from './ascendant-crucible-qualified-draft.mjs';
import * as meridian from './ascendant-meridian-qualified-draft.mjs';
import {RULES as NORMAL} from './expedition-split-sequence-battle.mjs';
import {RULES as SPECIALIST} from './expedition-split-reactive-sequence-battle.mjs';
import {createAscendantCatalog} from './ascendant-series.mjs';
const data=[crucible,meridian];
const entries=data.map((d,i)=>({id:d.map.id,title:d.map.title,revision:1,rankedSeed:d.config.seed,mapId:d.map.id,rules:i===0?SPECIALIST:NORMAL,sector:i===0?'astral-foundry':'null-meridian',rivals:Object.fromEntries(Object.entries(d.config.ai).map(([o,x])=>[o,{doctrine:d.config.doctrines[o],policy:x.policy}])),objective:i===0?'Earn 125 supplied Circuit points, then pay 50 at each marked Vault while keeping 14 units in garrison.':'Earn 150 supplied Circuit points, then pay 52 and 56 at the marked Vaults while keeping 15 units in garrison.',mastery:'Complete both actual stages on the same battlefield; a natural conquest still clears without the signature.',specialist:i===0?'Advanced positional rival on Standard and Expert; no intrinsic stat changes.':'Existing named rival strategy.'}));
export const {ASCENDANTS,layouts,availableAscendantLoadouts,initAscendant,ascendantView,quoteTransfer,quoteObjectiveOrder,legalOrders,legalObjectiveOrders,submit,step,retryAscendant,serializeAscendant,restoreAscendant}=createAscendantCatalog({entries,maps:data.map(d=>d.map),layouts:Object.fromEntries(data.map(d=>[d.map.id,d.organicLayout]))});
export const labels=Object.freeze(Object.fromEntries(data.map(d=>[d.map.id,Object.freeze({...d.labels})])));
