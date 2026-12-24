/** Second cohort candidate. Core 9a5887bb supports Vault; all timed windows
 * and temporary Filament mechanics remain explicitly out of this data until
 * independently qualified. First cohort is imported, never duplicated. */
import {campaignMaps,CAMPAIGN_PATH,CAMPAIGN_LAYOUTS} from './campaign.mjs';
const C='core',F='forge',R='relay',B='bastion',V='vault',Y=true,N=false;
const node=(id,type,x,y,owner,units)=>({id,type,x,y,owner,units});
const edge=(from,to,ticks)=>({id:[from,to].sort().join('-'),from,to,ticks});
const mirror=id=>id.endsWith('-l')?id.slice(0,-2)+'-r':id.endsWith('-r')?id.slice(0,-2)+'-l':id;
const hold=(nodes,ticks)=>({kind:'hold',nodes,ticks});
function paired(id,title,pairs,shared,links,central=[],objective={kind:'conquest'}){
 const nodes=[],edges=[];
 for(const [key,type,x,y,owner,units] of pairs)nodes.push(node(key+'-l',type,x,y,owner?'teal':null,units),node(key+'-r',type,1000-x,y,owner?'copper':null,units));
 for(const [key,type,x,y,units] of shared)nodes.push(node(key,type,x,y,null,units));
 for(const [a,b,t] of links){edges.push(edge(a,b,t));const ar=mirror(a),br=mirror(b);if([ar,br].sort().join('-')!==[a,b].sort().join('-'))edges.push(edge(ar,br,t));}
 for(const [a,b,t] of central)edges.push(edge(a,b,t));
 return {id,title,factions:['teal','copper'],player:'teal',objective,nodes,edges};
}
const rotate=([x,y],i)=>{const a=i*2*Math.PI/3,dx=x-500,dy=y-500;return [Math.round(500+dx*Math.cos(a)-dy*Math.sin(a)),Math.round(500+dx*Math.sin(a)+dy*Math.cos(a))]};
function rotating(id,title,pieces,links,ringLinks,shared,sharedLinks,objective){
 const factions=['teal','copper','violet'],nodes=[],edges=[];
 for(let i=0;i<3;i++){
  const suffix='-'+i;
  for(const [key,type,x,y,owned,units] of pieces){const [px,py]=rotate([x,y],i);nodes.push(node(key+suffix,type,px,py,owned?factions[i]:null,units));}
  for(const [a,b,t] of links)edges.push(edge(a+suffix,b+suffix,t));
  for(const [a,b,t] of ringLinks)edges.push(edge(a+suffix,b+'-'+((i+1)%3),t));
  for(const [a,b,t] of sharedLinks)edges.push(edge(a+suffix,b,t));
 }
 for(const [id,type,x,y,units] of shared)nodes.push(node(id,type,x,y,null,units));
 return {id,title,factions,player:'teal',objective,nodes,edges};
}
const maps={
 // First actual Vault. Outer routes claim growth; slower central reserves are
 // vulnerable to both branches. Hold only the Vault, not all nodes.
 'tides-glass':paired('tides-glass','Tides of Glass',
 [['home',C,60,500,Y,34],['dock',R,200,140,N,7],['forge',F,200,850,N,10],['shelf',B,330,500,N,13],['spire',R,350,160,N,9]],
 [['tide',R,500,125,15],['glass',V,500,500,20],['pool',F,500,900,15]],
 [['home-l','dock-l',64],['home-l','forge-l',78],['home-l','shelf-l',61],['dock-l','spire-l',50],['spire-l','tide',62],['shelf-l','glass',56],['forge-l','pool',76],['forge-l','shelf-l',72]],
 [['tide','glass',78],['pool','glass',82]],hold(['glass'],600)),
 'pale-circuit':paired('pale-circuit','The Pale Circuit',
 [['home',C,65,500,Y,24],['root',C,245,500,Y,12],['upper',R,220,160,N,9],['lower',F,220,880,N,10],['reserve',V,375,310,N,14],['pulse',R,365,780,N,10]],
 [['gate',B,500,500,20],['circuit',R,500,110,10]],
 [['home-l','root-l',58],['home-l','upper-l',74],['home-l','lower-l',79],['root-l','reserve-l',62],['root-l','pulse-l',62],['reserve-l','upper-l',61],['pulse-l','lower-l',60],['reserve-l','gate',58],['pulse-l','gate',72],['upper-l','circuit',96],['pulse-l','pulse-r',80]],
 [['gate','circuit',96]],hold(['gate','circuit'],500)),
 // Two simultaneous relics selected, short and long branches use different
 // role advantages. No unimplemented ANY objective.
 'prismatic-crossing':paired('prismatic-crossing','Prismatic Crossing',
 [['home',C,70,510,Y,35],['ray',R,220,120,N,6],['bank',F,210,860,N,9],['north',B,360,200,N,14],['south',V,350,800,N,14]],
 [['prism',R,500,160,16],['cross',R,500,820,16]],
 [['home-l','ray-l',64],['home-l','bank-l',76],['ray-l','north-l',58],['bank-l','south-l',80],['north-l','prism',56],['south-l','cross',58],['north-l','south-l',103]],
 [['prism','cross',120]],hold(['prism','cross'],500)),
 // No hidden powers. Central reserve can support the fork but expensive
 // side Bastions are slower; deliberate bypass is an actual attack option.
 'quiet-eclipse':paired('quiet-eclipse','The Quiet Eclipse',
 [['home',C,65,480,Y,32],['ridge',B,220,130,N,12],['grove',F,205,880,N,8],['inner',R,330,500,N,8],['sentry',F,355,150,N,12]],
 [['shade',V,500,490,20],['flare',B,500,125,18],['echo',R,500,870,13]],
 [['home-l','ridge-l',64],['home-l','grove-l',76],['home-l','inner-l',58],['ridge-l','sentry-l',61],['sentry-l','flare',60],['inner-l','shade',63],['grove-l','echo',77],['grove-l','inner-l',69]],
 [['flare','shade',80],['echo','shade',76]]),
 // Three independently owned home sectors and rotating symmetric approach
 // roads. Objective is real center hold, avoiding 3-way conquest stalemate.
 'orbitfall':rotating('orbitfall','Orbitfall',
 [['home',C,500,65,Y,33],['left',F,315,170,N,8],['right',V,685,170,N,11],['inner',B,500,360,N,14]],
 [['home','left',64],['home','right',64],['left','inner',62],['right','inner',62]],
 [['right','left',87],['inner','inner',65]],
 [['orbit',R,500,500,17]],[['inner','orbit',52]],hold(['orbit'],600)),
 'choirs-heart':paired('choirs-heart',"The Choir's Heart",
 [['home',C,60,500,Y,35],['north',R,190,120,N,7],['south',R,190,880,N,7],['northbank',F,340,140,N,11],['southbank',F,340,860,N,11],['keep',B,310,500,N,16]],
 [['song',F,500,145,15],['heart',V,500,500,21],['hymn',F,500,855,15]],
 [['home-l','north-l',78],['home-l','south-l',78],['home-l','keep-l',64],['north-l','northbank-l',62],['south-l','southbank-l',62],['northbank-l','song',55],['southbank-l','hymn',55],['keep-l','heart',53],['northbank-l','keep-l',74],['southbank-l','keep-l',74]],
 [['song','heart',72],['heart','hymn',72]],hold(['song','hymn'],500)),
 'darkwater-mirror':paired('darkwater-mirror','Darkwater Mirror',
 [['home',C,60,500,Y,26],['spare',C,230,900,Y,12],['shore',F,185,125,N,8],['reserve',V,355,165,N,15],['deep',B,340,480,N,15],['foot',R,365,865,N,10]],
 [['mirror',V,500,420,19],['water',F,500,875,14]],
 [['home-l','shore-l',76],['home-l','deep-l',76],['home-l','spare-l',85],['shore-l','reserve-l',64],['spare-l','foot-l',56],['reserve-l','mirror',74],['deep-l','mirror',50],['foot-l','water',59],['deep-l','foot-l',81],['reserve-l','reserve-r',103]],
 [['mirror','water',88]]),
 // Three actual required seals. Short timer gives defender counterplay
 // during divided ownership, not a hidden "any two" objective.
 'three-seals':paired('three-seals','The Three Seals',
 [['home',C,55,500,Y,38],['north',F,190,100,N,8],['middle',R,220,500,N,8],['south',F,190,900,N,8],['upper',B,355,100,N,13],['lower',B,355,900,N,13]],
 [['seal-a',R,500,100,15],['seal-b',V,500,500,20],['seal-c',R,500,900,15]],
 [['home-l','north-l',72],['home-l','middle-l',54],['home-l','south-l',72],['north-l','upper-l',56],['south-l','lower-l',56],['upper-l','seal-a',54],['middle-l','seal-b',90],['lower-l','seal-c',54],['upper-l','middle-l',76],['lower-l','middle-l',76]],
 [['seal-a','seal-b',90],['seal-b','seal-c',90]],hold(['seal-a','seal-b','seal-c'],300)),
 // Strong start pockets can be cut from either bridge. Alternate paths are
 // real, all factions share identical neutral costs and starting nodes.
 'lattice-riven':paired('lattice-riven','The Lattice Riven',
 [['home',C,55,500,Y,25],['root',C,200,130,Y,10],['upper',R,350,150,N,9],['neck',R,195,500,Y,9],['forge',F,180,880,Y,10]],
 [['riven',B,500,500,18],['bridge',R,500,130,12],['lower',R,500,850,12]],
 [['home-l','root-l',81],['home-l','neck-l',55],['neck-l','forge-l',60],['root-l','upper-l',53],['upper-l','bridge',60],['neck-l','riven',70],['forge-l','lower',82],['lower','neck-l',76],['upper-l','neck-l',76]],
 [['bridge','riven',79]]),
 'veilstorm':paired('veilstorm','Veilstorm',
 [['home',C,55,500,Y,36],['storm',R,180,110,N,8],['calm',F,180,890,N,9],['north',R,335,140,N,12],['south',B,335,850,N,14],['reserve',V,300,500,N,16]],
 [['gust',R,500,120,16],['eye',B,500,500,22],['haven',F,500,870,14]],
 [['home-l','storm-l',58],['home-l','calm-l',79],['home-l','reserve-l',73],['storm-l','north-l',58],['calm-l','south-l',64],['north-l','gust',58],['south-l','haven',72],['reserve-l','eye',56],['north-l','reserve-l',76],['south-l','reserve-l',76]],
 [['gust','eye',74],['eye','haven',95]],hold(['gust','haven'],700)),
 // Explicit isolated owned production pockets at start. Both seats have
 // identical disconnected components; reconnect through the nearby neutral
 // Relay or through the longer contested bypass. No secret handicap.
 'lonely-star':paired('lonely-star','The Lonely Star',
 [['home',C,65,510,Y,23],['neck',R,210,510,N,7],['vault',V,350,510,Y,12],['forge',F,350,160,Y,9],['ridge',R,180,150,N,8],['bypass',F,220,880,N,9]],
 [['star',B,500,500,20],['halo',R,500,150,12],['trail',R,500,875,11]],
 [['home-l','neck-l',55],['neck-l','vault-l',58],['vault-l','forge-l',62],['home-l','ridge-l',71],['ridge-l','forge-l',76],['home-l','bypass-l',82],['bypass-l','trail',88],['vault-l','star',60],['forge-l','halo',60],['vault-l','bypass-l',86]],
 [['halo','star',80],['star','trail',80]],hold(['star'],700)),
 // Final larger 3-fold symmetric graph. Three real supply roots, two
 // choices per opening, inner alternate route from Vault. A long hold at
 // central Crown permits opportunistic third opponent counterplay.
 'crown-stars':rotating('crown-stars','The Crown of Stars',
 [['home',C,500,35,Y,38],['left',F,260,125,N,10],['right',V,740,125,N,14],['gate',B,500,230,N,15],['inner',R,500,370,N,13]],
 [['home','left',70],['home','right',70],['left','inner',76],['right','inner',76],['home','gate',69],['gate','inner',54]],
 [['right','left',96]],
 [['crown',B,500,500,23]],[['inner','crown',52]],hold(['crown'],900))
};
export const LATE_MAPS=Object.freeze(maps);
export const LATE_PATH=Object.freeze([
 ['tides-glass','Hold the central Vault for 30 seconds; reserve is not a production-speed bonus.','Vault and staging'],
 ['pale-circuit','Hold both the Gate and Circuit for 25 seconds; preserve the second supply root.','Dual roots and large reserve'],
 ['prismatic-crossing','Hold both prisms for 25 seconds. Choose each approach separately.','Dual-route synchronized hold'],
 ['quiet-eclipse','Grow through the outer branch or attack through the fortified inner shortcut.','Reserve counterplay'],
 ['orbitfall','Hold the center for 30 seconds. Each of the three factions has its own agenda.','Independent three-faction hold'],
 ['choirs-heart','Hold Song and Hymn for 25 seconds; keep their support routes linked.','Split objectives and reserves'],
 ['darkwater-mirror','Conquer the network. Preserve alternate supply and stage reserves.','Distributed supply and pressure'],
 ['three-seals','Hold all three seals simultaneously for 15 seconds.','Explicit three-site control'],
 ['lattice-riven','Cut a bridge, preserve production, or take the alternate flank.','Multi-root logistics'],
 ['veilstorm','Hold Gust and Haven for 35 seconds; the center alone does not win.','Alternating concentration'],
 ['lonely-star','Your two production sites start disconnected. Reconnect them and hold the Star for 35 seconds.','Explicit symmetrical recovery challenge'],
 ['crown-stars','Hold the Crown for 45 seconds while facing two independent rivals.','Three-faction finale']
].map(([mapId,hint,introduction],i)=>({mapId,sector:i<6?'The Celestial Choir':'The Sable Zenith',order:i+13,hint,introduction})));
const edits={
 'pale-circuit':{'upper-l':[200,40],'upper-r':[800,40],'reserve-l':[365,430],'reserve-r':[635,430],'pulse-l':[365,970],'pulse-r':[635,970],gate:[500,490]},
 'prismatic-crossing':{},
 'quiet-eclipse':{},
 'orbitfall':{'home-0':[492,0],'left-0':[186,100],'right-0':[744,1],'inner-0':[547,319],'home-1':[965,869],'left-1':[946,492],'right-1':[747,981],'inner-1':[530,732],'home-2':[25,928],'left-2':[263,875],'right-2':[54,488],'inner-2':[212,668],orbit:[490,550]},
 'crown-stars':{'home-0':[496,56],'left-0':[35,97],'right-0':[525,226],'gate-0':[401,270],'inner-0':[525,446],'home-1':[968,877],'left-1':[990,376],'right-1':[615,987],'gate-1':[928,715],'inner-1':[688,700],'home-2':[0,941],'left-2':[202,935],'right-2':[59,410],'gate-2':[163,777],'inner-2':[329,591],crown:[488,683]}
};
const portraitEdits={'prismatic-crossing':{'home-l':[512,60],'home-r':[530,908],'ray-l':[108,223],'ray-r':[117,793],'bank-l':[860,210],'bank-r':[860,790],'north-l':[209,343],'north-r':[200,640],'south-l':[803,341],'south-r':[804,647],prism:[168,509],cross:[837,497]},'orbitfall':{'home-0':[568,85],'left-0':[364,116],'right-0':[744,117],'inner-0':[528,298],'home-1':[992,697],'left-1':[772,439],'right-1':[714,778],'inner-1':[630,614],'home-2':[96,771],'left-2':[361,789],'right-2':[55,491],'inner-2':[381,639],orbit:[488,524]},'lonely-star':{'home-l':[453,183],'home-r':[423,973],'neck-l':[389,311],'neck-r':[561,822],'vault-l':[404,383],'vault-r':[466,643],'forge-l':[223,393],'forge-r':[71,654],'ridge-l':[327,122],'ridge-r':[315,709],'bypass-l':[822,138],'bypass-r':[881,865],star:[499,534],halo:[172,550],trail:[932,422]}};
export const LATE_LAYOUTS=Object.freeze(Object.fromEntries(Object.values(maps).map(m=>[m.id,{portrait:{...Object.fromEntries(m.nodes.map(n=>[n.id,m.factions.length===2?[n.y,n.x]:[n.x,n.y]])),...portraitEdits[m.id]},landscape:{...Object.fromEntries(m.nodes.map(n=>[n.id,[n.x,n.y]])),...edits[m.id]}}])));
export const ALL_CAMPAIGN_PATH=Object.freeze([...CAMPAIGN_PATH,...LATE_PATH]);
export const ALL_CAMPAIGN_LAYOUTS=Object.freeze({...CAMPAIGN_LAYOUTS,...LATE_LAYOUTS});
export function allCampaignMaps(existingSlice){return {...campaignMaps(existingSlice),...maps};}








// Explicit late authored variants for the approved timed-window composition.
// They replace the matching baseline ID only when the combined core and
// renderer preview/support pass; never silently apply to every map.
const windows={
 'tides-glass':{'glass-tide':{period:240,fastDuration:80,fastTicks:46,offset:0},'glass-pool':{period:240,fastDuration:80,fastTicks:48,offset:120}},
 'veilstorm':{'gust-north-l':{period:240,fastDuration:80,fastTicks:36,offset:0},'gust-north-r':{period:240,fastDuration:80,fastTicks:36,offset:0},'haven-south-l':{period:240,fastDuration:80,fastTicks:42,offset:120},'haven-south-r':{period:240,fastDuration:80,fastTicks:42,offset:120}}
};
export const TIMED_LATE_MAPS=Object.freeze(Object.fromEntries(Object.entries(windows).map(([id,edges])=>[id,{...maps[id],edges:maps[id].edges.map(e=>edges[e.id]?{...e,window:{...edges[e.id]}}:e)}])));
export const TIMED_LATE_HINTS=Object.freeze({'tides-glass':'Hold the central Vault for 30 seconds. Tide currents alternate between fast and normal travel; a launched packet keeps its displayed ETA.','veilstorm':'Hold Gust and Haven for 35 seconds. Upper and lower currents alternate; time your orders without blocking either path.'});

export const ALL_TIMED_CAMPAIGN_PATH=Object.freeze(ALL_CAMPAIGN_PATH.map(row=>TIMED_LATE_HINTS[row.mapId]?{...row,hint:TIMED_LATE_HINTS[row.mapId]}:row));
export function allCampaignMapsWithTimed(existingSlice){return {...allCampaignMaps(existingSlice),...TIMED_LATE_MAPS};}


