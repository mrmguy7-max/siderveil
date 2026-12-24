/** Cosmetic site names. Never write them into the authoritative model/saves.
 * The paired labels are constellation identities, not screen directions;
 * they remain consistent across portrait/landscape and seat selection.
 */
const role={core:'Core',forge:'Forge',relay:'Relay',bastion:'Bastion',vault:'Vault'};
const existing={
 tutorial:{a:'Dawn Core',b:'Dawn Forge',c:'First Light Relay',d:'Dusk Forge',e:'Dusk Core'},
 fork:{a:'Dawn Core',b:'Dawn Forge',c:'Dawn Relay',d:'Meridian Bastion',e:'Meridian Relay',f:'Dusk Forge',g:'Dusk Relay',h:'Dusk Core',i:'Meridian Forge'},
 crossroads:{a:'Aster Core',b:'Lyra Core',c:'Vesper Core',d:'Aster Sun Forge',e:'Aster Moon Forge',f:'Lyra Sun Forge',g:'Vesper Sun Forge',h:'Lyra Moon Forge',m:'Vesper Moon Forge',i:'Aster Relay',j:'Lyra Relay',k:'Vesper Relay',l:'Triune Bastion'}
};
const pairedMaps=new Set(['twin-halos','obsidian-door','severed-star','first-crown','ember-loom','glass-reservoir','broken-sigil','three-arches','double-lens','tides-glass','pale-circuit','prismatic-crossing','quiet-eclipse','choirs-heart','darkwater-mirror','three-seals','lattice-riven','veilstorm','lonely-star','lonely-filament-test']);
const rotatingMaps=new Set(['orbitfall','crown-stars']);
const names={
 home:'', forge:'', relay:'', vault:'', core:'', bastion:'', left:'',right:'',
 upper:'Upper',lower:'Lower',north:'North',south:'South',northbank:'North Bank',southbank:'South Bank',
 approach:'Approach',bypass:'Bypass',neck:'Supply',backdoor:'Backdoor',guard:'Guard',quick:'Swift',bloom:'Bloom',
 post:'Post',inlet:'Inlet',sill:'Sill',gate:'Gate',link:'Link',outer:'Outer',heart:'Heart',front:'Forward',
 beam:'Beam',shade:'Shade',dock:'Dock',shelf:'Shelf',spire:'Spire',root:'Second',reserve:'Reserve',pulse:'Pulse',
 ray:'Ray',bank:'Bank',ridge:'Ridge',grove:'Grove',inner:'Inner',sentry:'Sentry',keep:'Keep',spare:'Second',
 shore:'Shore',deep:'Deep',foot:'Foot',middle:'Middle',storm:'Storm',calm:'Calm',stash:'Stash'
};
const shared={
 bridge:'Bridge',door:'Obsidian Door',spring:'Spring',hinge:'Hinge',crown:'Crown',halo:'Halo',well:'Well',
 loom:'Loom',ember:'Ember',seal:'Seal',reservoir:'Reservoir',spillway:'Spillway',lock:'Lock',sigil:'Sigil',
 bough:'Bough',sun:'Sun',station:'Station',moon:'Moon',lens:'Lens',cusp:'Cusp',tide:'Tide',glass:'Glass',
 pool:'Pool',gate:'Gate',circuit:'Circuit',prism:'Prism',cross:'Crossing',shade:'Shade',flare:'Flare',
 echo:'Echo',orbit:'Orbit',song:'Song',heart:'Heart',hymn:'Hymn',mirror:'Mirror',water:'Water',
 'seal-a':'First Seal','seal-b':'Second Seal','seal-c':'Third Seal',riven:'Riven',lower:'Lower Bridge',
 gust:'Gust',eye:'Eye',haven:'Haven',star:'Lonely Star',trail:'Trail'
};
const prefix={'l':'Dawn','r':'Dusk','0':'Aster','1':'Lyra','2':'Vesper'};
function alphabet(n){let x=n+1,s='';while(x){x--;s=String.fromCharCode(65+x%26)+s;x=Math.floor(x/26);}return s}
export function nodeLabelsForMap(map){
 if(!map||!Array.isArray(map.nodes))return {};
 const labels={},counts={},seen=new Set();
 for(const n of map.nodes){
  const type=role[n.type]??'Site',i=counts[type]??0;counts[type]=i+1;
  const pair=pairedMaps.has(map.id)?/^(.+)-(l|r)$/.exec(n.id):rotatingMaps.has(map.id)?/^(.+)-(0|1|2)$/.exec(n.id):null;
  let title=existing[map.id]?.[n.id];
  if(!title&&pair&&Object.hasOwn(names,pair[1]))title=[prefix[pair[2]],names[pair[1]],type].filter(Boolean).join(' ');
  if(!title&&(pairedMaps.has(map.id)||rotatingMaps.has(map.id))&&Object.hasOwn(shared,n.id))title=shared[n.id]+' '+type;
  if(!title||seen.has(title))title=type+' '+alphabet(i);
  let j=i;while(seen.has(title))title=type+' '+alphabet(++j);
  seen.add(title);labels[n.id]=title;
 }
 return labels;
}
export function campaignLabels(maps){return Object.fromEntries(Object.entries(maps??{}).map(([id,map])=>[id,nodeLabelsForMap(map)]))}
