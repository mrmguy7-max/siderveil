import {maps as baseline,layouts,metadata as meta} from './null-meridian-pilot.mjs';
import {maps as pressure}from './null-meridian-pressure-study.mjs';
export{layouts};
export const maps=baseline.map(m=>{
 if(m.id==='null-proto-ring')return {...m,nodes:m.nodes.map(n=>n.id.startsWith('bridge-')?{...n,owner:m.factions[Number(n.id.split('-').at(-1))],units:12}:n)};
 if(m.id==='null-proto-hold'){const x=structuredClone(pressure.find(z=>z.id===m.id));x.nodes=x.nodes.map(n=>n.id==='ridge-r'?{...n,owner:'copper',units:12}:n.id==='bank-r'?{...n,owner:'copper',units:14}:n);return x}
 return m;
});
export const metadata={...meta,
 'null-proto-ring':{...meta['null-proto-ring'],note:'Three independent factions each start with one Core and inner Relay already connected; each neighboring border mark has two rival approaches. No hidden seat bonus.'},
 'null-proto-hold':{...meta['null-proto-hold'],note:'Rival begins with Ridge Bastion and Bank Vault. Your isolated Forge can reconnect through Cut Relay; use either Core, contest the central Hinge, and hold Anchor and Mirror. This visible asymmetric scenario is identical across difficulty settings.'}
};
