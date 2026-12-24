/** Authored original campaign data. Core remains the only rules authority.
 * Import existingSlice from exact core maps.mjs; never fork its mechanics.
 * Mirror pairs express fairness; display coordinates do not define edge costs.
 */
const node=(id,type,x,y,owner,units)=>({id,type,x,y,owner,units});
const edge=(from,to,ticks)=>({id:[from,to].sort().join('-'),from,to,ticks});
const mirror=id=>id.endsWith('-l')?id.slice(0,-2)+'-r':id.endsWith('-r')?id.slice(0,-2)+'-l':id;
const roles=['core','forge','relay','bastion'];
function authored(id,title,pairs,shared,links,central=[],objective={kind:'conquest'}){
 const nodes=[],edges=[];
 for(const [key,type,x,y,owner,units] of pairs){
   nodes.push(node(key+'-l',type,x,y,owner?'teal':null,units),node(key+'-r',type,1000-x,y,owner?'copper':null,units));
 }
 for(const [key,type,x,y,units] of shared)nodes.push(node(key,type,x,y,null,units));
 for(const [a,b,t] of links){edges.push(edge(a,b,t));const ar=mirror(a),br=mirror(b);if([ar,br].sort().join('-')!==[a,b].sort().join('-'))edges.push(edge(ar,br,t));}
 for(const [a,b,t] of central)edges.push(edge(a,b,t));
 return {id,title,factions:['teal','copper'],player:'teal',objective,nodes,edges};
}
const C='core',F='forge',R='relay',B='bastion',N=false,Y=true;
const fresh={
 // An explicit fork with a shorter Relay route, slower growth-oriented Forge
 // route and one shared relay bridge. Opportunity cost on each opening.
 'twin-halos':authored('twin-halos','Twin Halos',
 [['home',C,80,500,Y,28],['forge',F,260,235,N,8],['relay',R,260,765,N,6]],
 [['bridge',R,500,500,12]],
 [['home-l','forge-l',76],['home-l','relay-l',55],['forge-l','bridge',84],['relay-l','bridge',58],['forge-l','forge-r',118],['relay-l','relay-r',82]]),
 // Short defensive door, open longer economy bypass; two central junctions.
 'obsidian-door':authored('obsidian-door','Obsidian Door',
 [['home',C,80,470,Y,30],['approach',R,285,150,N,7],['bypass',F,270,970,N,8]],
 [['door',B,500,150,17],['spring',F,500,700,13]],
 [['home-l','approach-l',55],['approach-l','door',58],['home-l','bypass-l',89],['bypass-l','spring',95],['home-l','spring',154]],
 [['door','spring',108]]),
 // Owned economies depend on relay. Cross-neutral back path creates paid
 // recovery opportunity, not an irreversible single-point failure.
 'severed-star':authored('severed-star','A Severed Star',
 [['home',C,85,500,Y,24],['neck',R,280,500,Y,11],['upper',F,315,230,Y,9],['lower',F,290,880,Y,9],['backdoor',R,95,150,N,7]],
 [['hinge',B,500,500,15]],
 [['home-l','neck-l',60],['neck-l','upper-l',48],['neck-l','lower-l',48],['neck-l','hinge',58],['upper-l','backdoor-l',74],['home-l','backdoor-l',76],['upper-l','upper-r',118]],[],{kind:'hold',nodes:['hinge'],ticks:700}),
 // Crown ring: central defensive shortcut plus two independent economy
 // branches and meaningful lateral support anchor.
 'first-crown':authored('first-crown','The First Crown',
 [['home',C,65,500,Y,32],['north',F,250,185,N,9],['south',F,250,815,N,9],['guard',R,300,500,N,7]],
 [['crown',B,500,500,19],['halo',R,500,145,12],['well',F,500,850,15]],
 [['home-l','north-l',83],['home-l','south-l',83],['home-l','guard-l',55],['north-l','halo',72],['south-l','well',72],['guard-l','crown',58],['north-l','guard-l',62],['south-l','guard-l',62]]),
 // Rotational appearance via diagonal geometry, graph mirrors equal cost.
 // Asymmetric branch art/angles are not a hidden resource disadvantage.
 'ember-loom':authored('ember-loom','Ember Loom',
 [['home',C,90,180,Y,28],['quick',R,290,100,N,6],['bloom',F,190,520,N,8],['post',B,320,780,N,14]],
 [['loom',F,500,510,14],['ember',R,500,145,12],['seal',R,500,880,10]],
 [['home-l','quick-l',49],['quick-l','ember',62],['home-l','bloom-l',84],['bloom-l','loom',88],['bloom-l','post-l',76],['post-l','seal',72],['loom','post-l',78]],
 [['ember','loom',91],['loom','seal',85]]),
 // Bastion soft cap 75 is current supported reserve; no new Vault role.
 'glass-reservoir':authored('glass-reservoir','Glass Reservoir',
 [['home',C,75,500,Y,34],['inlet',F,250,190,N,8],['sill',R,275,810,N,7],['guard',B,335,490,N,12]],
 [['reservoir',B,500,500,23],['spillway',F,500,850,12]],
 [['home-l','inlet-l',82],['home-l','sill-l',76],['home-l','guard-l',62],['inlet-l','guard-l',70],['sill-l','spillway',68],['guard-l','reservoir',52],['sill-l','guard-l',75],['inlet-l','inlet-r',105]],
 [['reservoir','spillway',76]]),
 // Staggered fork: two Bastion gates face each other; alternate long path
 // past relay and two Forges protects against one connector loss.
 'broken-sigil':authored('broken-sigil','The Broken Sigil',
 [['home',C,65,540,Y,29],['gate',B,250,190,N,15],['link',R,220,580,N,7],['outer',F,270,880,N,8]],
 [['lock',R,500,245,12],['sigil',F,500,610,15],['bough',F,500,900,13]],
 [['home-l','gate-l',65],['gate-l','lock',60],['home-l','link-l',42],['link-l','sigil',80],['home-l','outer-l',93],['outer-l','bough',83],['link-l','outer-l',66]],
 [['lock','sigil',82],['sigil','bough',71]]),
 // Hold BOTH marked sites simultaneously for20s. Third arch is staging
 // economy and does not count toward objective. No hidden win clock.
 'three-arches':authored('three-arches','Three Arches',
 [['home',C,70,500,Y,35],['north',R,250,190,N,7],['south',R,250,810,N,7],['heart',F,265,500,N,10]],
 [['sun',B,500,170,14],['station',F,500,500,12],['moon',R,500,830,14]],
 [['home-l','north-l',72],['home-l','south-l',72],['home-l','heart-l',60],['north-l','sun',64],['south-l','moon',64],['heart-l','station',57],['north-l','heart-l',72],['south-l','heart-l',72]],
 [['sun','station',78],['station','moon',78]],{kind:'hold',nodes:['sun','moon'],ticks:400}),
 // Two actual supply Cores per side, weak front root explicitly visible.
 // Core capture matters but does not instantly remove all supply.
 'double-lens':authored('double-lens','The Double Lens',
 [['home',C,65,500,Y,26],['upper',F,230,150,N,8],['lower',F,230,850,N,8],['front',C,290,500,Y,12],['beam',R,360,260,N,9],['shade',R,360,885,N,9]],
 [['lens',B,500,440,21],['cusp',F,500,145,14]],
 [['home-l','upper-l',80],['home-l','lower-l',80],['home-l','front-l',60],['upper-l','beam-l',58],['lower-l','shade-l',58],['front-l','beam-l',65],['front-l','shade-l',65],['front-l','lens',54],['beam-l','cusp',62],['shade-l','shade-r',75]],
 [['lens','cusp',82]],{kind:'hold',nodes:['lens'],ticks:600})
};
// Explicit portrait layout derived by quarter-turn preserving graph topology;
// small per-map authored refinements keep visible lanes and avoid dense labels.
const portrait=Object.fromEntries(Object.values(fresh).map(m=>[m.id,Object.fromEntries(m.nodes.map(n=>[n.id,[n.y,n.x]]))]));
export const CAMPAIGN_NEW=Object.freeze(fresh);
const landscapeEdits={
 'twin-halos':{'relay-l':[260,970],'relay-r':[740,970],bridge:[500,420]},
 'broken-sigil':{'link-l':[220,440],'link-r':[780,440],'outer-l':[270,980],'outer-r':[730,980]}
};
export const CAMPAIGN_LAYOUTS=Object.freeze(Object.fromEntries(Object.values(fresh).map(m=>[m.id,{portrait:portrait[m.id],landscape:{...Object.fromEntries(m.nodes.map(n=>[n.id,[n.x,n.y]])),...landscapeEdits[m.id]}}])));
export const CAMPAIGN_PATH=Object.freeze([
 ['tutorial','Take the Relay and hold it for 20 seconds.','Core, Forge, Relay; dispatch and hold'],
 ['twin-halos','Choose the quick lower route or build through the upper Forges.','Route timing, reserve'],
 ['obsidian-door','Defeat the fortified door or grow through the longer bypass.','Bastion defense'],
 ['fork','Press several connected routes at once.','Parallel transfers and coordinated staging'],
 ['severed-star','Hold the center for 35 seconds. Cut or restore supply to a production pocket.','Supply grace and recovery'],
 ['first-crown','Balance both economy branches against the central defense.','Integrated strategy; doctrine unlock candidate'],
 ['ember-loom','Use the quick Relay arch, or build through the slower Forge bend.','Doctrine comparison; route asymmetry within each seat'],
 ['glass-reservoir','Reinforce the central reserve above its production cap.','Staging; supported Bastion, not unreleased Vault'],
 ['broken-sigil','Switch between the defensive gate and the longer economy branch.','Redundant supply'],
 ['three-arches','Hold both marked relics at once continuously for 20 seconds.','Multi-node actual hold'],
 ['double-lens','Hold the central Lens for 30 seconds. Keep alternative supply roots connected.','Two Cores per side'],
 ['crossroads','Three independent factions compete for the shared lattice.','Independent three-faction conquest']
].map(([mapId,hint,introduction],i)=>({mapId,sector:i<6?'The Luminous Reach':'The Fractured Prism',order:i+1,hint,introduction})));
export function campaignMaps(existingSlice){return Object.fromEntries(CAMPAIGN_PATH.map(x=>[x.mapId,existingSlice[x.mapId]??fresh[x.mapId]]));}
export {mirror};








// Optional isolated correction to existing Triune: presentation only. Root
// approval required. Existing portrait and actual graph rule data unchanged.
export const PROPOSED_TRIUNE_LAYOUT=Object.freeze({landscape:Object.freeze({a:[500,0],b:[40,910],c:[960,910],d:[221,139],e:[779,139],f:[80,470],g:[920,470],h:[273,878],m:[727,878],i:[300,390],k:[700,390],j:[500,970],l:[500,650]})});

