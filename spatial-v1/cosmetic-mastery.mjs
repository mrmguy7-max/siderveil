export const COSMETIC_VERSION='siderveil-mastery-appearance-1',COSMETIC_KEY='siderveil.appearance.v1';
export const MATERIALS=Object.freeze({
 default:Object.freeze({title:'Original',stars:0,head:'#e1fff8',trail:'#43e8da',accent:'#64efdd',motif:'original'}),
 'glacial-pearl':Object.freeze({title:'Glacial Pearl',stars:3,head:'#f8fdff',trail:'#bce7f7',accent:'#def6ff',motif:'glacial'}),
 'verdant-crown':Object.freeze({title:'Verdant Crown',stars:6,head:'#ecffd4',trail:'#92e67f',accent:'#b4f5a0',motif:'verdant'}),
 'ember-forge':Object.freeze({title:'Ember Forge',stars:9,head:'#ffb5a7',trail:'#ff7069',accent:'#ffb2a2',motif:'ember'}),
 'amethyst-veil':Object.freeze({title:'Amethyst Veil',stars:12,head:'#e3c2ff',trail:'#c08aff',accent:'#e4c2ff',motif:'amethyst'}),
 'prismatic-thread':Object.freeze({title:'Prismatic Thread',stars:18,head:'#ead0ff',trail:'#c1d8ff',accent:'#e5e1ff',motif:'prismatic'})
});
const known=x=>typeof x==='string'&&Object.hasOwn(MATERIALS,x);
export const previewMaterial=id=>known(id)?id:'default';
export function materialPalette(id,index=0){const m=MATERIALS[previewMaterial(id)];return id==='prismatic-thread'?{head:index%2?'#ffe5ad':m.head,trail:index%2?'#c2e8b9':m.trail,materialGlow:index%2?'#c2e8b9':m.trail}: {head:m.head,trail:m.trail,materialGlow:m.trail};}
// Input is a trusted authority callback, not raw caller-provided score or localStorage.
// The app must bind the callback to an issued, verified current campaign aggregate;
// unconnected preview has no authority and cannot persist earned appearance.
export function createAppearanceStore(storage,{readEntitlement,namespace='spatial-mastery-v1'}={}){
 const valid=()=>{if(typeof readEntitlement!=='function')return null;let e;try{e=readEntitlement();}catch{return null;}if(!e||e.namespace!==namespace||!Number.isSafeInteger(e.bestStars)||e.bestStars<0||e.bestStars>10000||e.policy!=='sum-best-map-difficulty')return null;return e;};
 function list(){const e=valid();return {authorityConnected:!!e,bestStars:e?.bestStars??null,materials:Object.entries(MATERIALS).map(([id,m])=>({id,title:m.title,stars:m.stars,unlocked:id==='default'||!!e&&e.bestStars>=m.stars}))};}
 function selected(){const e=valid();if(!e)return 'default';try{const raw=storage.getItem(COSMETIC_KEY),x=JSON.parse(raw);if(!x||Object.keys(x).sort().join(',')!=='id,namespace,version'||x.version!==COSMETIC_VERSION||x.namespace!==namespace||!known(x.id)||e.bestStars<MATERIALS[x.id].stars)return 'default';return x.id;}catch{return 'default';}}
 function select(id){if(!known(id))return {ok:false,reason:'unknown-material'};const e=valid();if(!e)return {ok:false,reason:'mastery-authority-unavailable'};if(e.bestStars<MATERIALS[id].stars)return {ok:false,reason:'not-earned'};try{storage.setItem(COSMETIC_KEY,JSON.stringify({version:COSMETIC_VERSION,namespace,id}));return {ok:true,id};}catch{return {ok:false,reason:'storage-unavailable'};}}
 return Object.freeze({list,selected,select,preview:previewMaterial});
}
