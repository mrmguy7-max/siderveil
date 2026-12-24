// First Light Learning opening reserve is a map-data revision, not a rules change.
// Keep the original authored map immutable for old active games and Echo recordings.
import {authoredMaps} from './progression.mjs';
const copy=x=>JSON.parse(JSON.stringify(x));
const freeze=x=>{if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x)}return x};
export const FIRST_LIGHT_LEARNING_REVISION='first-light-learning-opening-1';
const revised=copy(authoredMaps.tutorial);
revised.nodes.find(n=>n.id==='a'&&n.owner==='teal'&&n.type==='core').units=30;
revised.revision=FIRST_LIGHT_LEARNING_REVISION;
export const FIRST_LIGHT_LEARNING_MAP=freeze(revised);
export const firstLightLearning=(id,tier)=>id==='tutorial'&&tier==='learning';
export function freshOrdinaryMap(id,tier){return firstLightLearning(id,tier)?FIRST_LIGHT_LEARNING_MAP:authoredMaps[id]}
const exact=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
export function knownOrdinaryMap(map,tier,eq=exact){
 if(!map||!Object.hasOwn(authoredMaps,map.id))return false;
 return eq(map,authoredMaps[map.id])||(firstLightLearning(map.id,tier)&&eq(map,FIRST_LIGHT_LEARNING_MAP));
}
export const FIRST_LIGHT_LEARNING_BRIEF='Learning opening reserve: your Core starts with 30 units; Copper starts with 24. The central Relay still requires an uninterrupted 20-second hold.';
export const FIRST_LIGHT_GUIDE='First Light on Learning gives your starting Core 30 units against Copper’s 24. Send a large opening fleet to capture the Forge, then keep reinforcements moving through it to the central Relay. Hold the Relay for 20 uninterrupted seconds. Standard and Expert start with 24 units each; existing saved battles retain their original opening.';
