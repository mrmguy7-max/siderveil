import {maps as baseline,layouts,metadata} from './null-meridian-pilot.mjs';
export {layouts,metadata};
const source=baseline.find(x=>x.id==='null-proto-hold');
const hold=structuredClone(source);
hold.nodes=hold.nodes.map(n=>n.id.startsWith('home-')?{...n,units:25}:n.id.startsWith('spare-')?{...n,units:5}:n.id.startsWith('upper-')?{...n,units:8}:n.id==='anchor'?{...n,units:39}:n.id==='mirror'?{...n,units:37}:n);
hold.edges.push({id:'hinge-mirror',from:'hinge',to:'mirror',ticks:88});
export const maps=baseline.map(m=>m.id===hold.id?hold:m);
