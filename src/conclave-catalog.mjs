import {maps,layouts,metadata,labels,branchPlan} from './conclave-branch-qualified-data.mjs';
import {createConclaveSeries} from './conclave-series.mjs';
import {RULES as BASE} from './expedition-battle.mjs';
import {RULES as DUAL} from './expedition-dual-battle.mjs';
const front=id=>{const m=maps.find(m=>m.id===id);return {mapId:id,rules:m.objective.siteGoals?DUAL:BASE,rivals:Object.fromEntries(Object.entries(metadata[id].rivalDoctrines).map(([o,doctrine])=>[o,{doctrine,policy:'expansion'}]))}};
const operation={id:branchPlan.id,title:branchPlan.name,revision:1,rankedSeed:branchPlan.rankedSeed,routes:branchPlan.routeChoice.map(r=>({id:r.id,title:r.id==='signal'?'Signal Gate':'Supply Cache',disclosedConsequence:r.disclosure,opening:front(r.opening),follow:front(r.follow),capstones:{signature:front(r.capstone),fallback:front(r.fallback)},signatureReason:r.signature}))};
export const {CONCLAVES,availableRouteDoctrines,initOperation,operationView,quoteTransfer,quoteObjectiveOrder,legalOrders,legalObjectiveOrders,submit,step,advanceFront,retryFront,serializeOperation,restoreOperation}=createConclaveSeries({operations:[operation],maps,layouts});
export {layouts,labels,metadata};
