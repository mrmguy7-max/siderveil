import {createObjectiveRegistry} from './spatial-objective.mjs';
import {middle} from './spatial-middle-chapter.mjs';
const clone=x=>JSON.parse(JSON.stringify(x));
const freeze=x=>{if(x&&typeof x==='object'){for(const v of Object.values(x))freeze(v);Object.freeze(x);}return x;};
const get=id=>middle.catalogue.find(x=>x.id===id);
const originalA=get('spatial-triune-accord-a'),originalB=get('spatial-triune-accord-b');
const variant=(route,title,change)=>{
 const m=clone(originalB);m.id=m.map.id='spatial-triune-accord-b-'+route;m.revision=1;m.title=title;m.lesson=route==='anchor'?'Anchor the left approach: Forge support starts near the western protected Relay.':'Choose the eastern passage: Forge support starts behind the eastern Relay; the western supply route runs through the center.';
 const core=m.map.sites.find(n=>n.id==='a'),forge=m.map.sites.find(n=>n.id==='b');core.units=34;forge.units=18;change(m,forge);return m;
};
const anchor=variant('anchor','Triune Accord: Western Anchor',(_m,b)=>{b.x=200;b.y=745;});
const passage=variant('passage','Triune Accord: Eastern Passage',(m,b)=>{
 b.x=795;b.y=865;m.map.supplyLinks=m.map.supplyLinks.filter(e=>!((e.includes('b')&&e.includes('c'))||(e.includes('b')&&e.includes('d'))));m.map.supplyLinks.push(['b','e'],['d','c']);
});
export const CAPSTONE_ROUTES=freeze([
 {id:'anchor',title:'Western Anchor',frontId:anchor.id,carry:8,allocationSite:'b',description:'Redeploy 8 surviving units within the fixed 52-unit reserve at the western Forge, close to the left protected Relay. Direct flights remain legal.'},
 {id:'passage',title:'Eastern Passage',frontId:passage.id,carry:8,allocationSite:'b',description:'Redeploy 8 surviving units within the fixed 52-unit reserve at the eastern Forge; the western Relay must be supplied through the center. Direct flights remain legal.'},
 {id:'regroup',title:'Regroup',frontId:originalB.id,carry:0,allocationSite:null,description:'If fewer than 8 survivors remain, start the original field with 52 fresh reserves. All earlier forces retire.'}
]);
export const capstoneRegistry=createObjectiveRegistry([originalA,originalB,anchor,passage]);
export const CAPSTONE_A=originalA.id,CAPSTONE_BUDGET=52;
