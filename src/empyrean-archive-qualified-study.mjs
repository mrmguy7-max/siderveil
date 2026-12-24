import {maps as base,layouts,metadata as meta}from './empyrean-archive-pilot.mjs';
export{layouts};
export const maps=base.map(m0=>{const m=structuredClone(m0);if(m.id==='archive-proto-circuit'){m.objective.nodes.push('index');m.nodes=m.nodes.map(n=>n.id==='index'?{...n,type:'relay',owner:null,units:2}:n)}return m});
export const metadata={...meta,'archive-proto-circuit':{...meta['archive-proto-circuit'],note:'Every faction starts scoring one supplied Seal. The neutral central Index Relay has only two defenders, but each rival can send from its own Seal. Commit early to the exposed shared point or cut rival Gate supply while retaining your initial Seal.'}};
