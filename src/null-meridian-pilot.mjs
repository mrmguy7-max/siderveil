const C='core',R='relay',F='forge',V='vault',B='bastion';
const N=(id,type,x,y,owner,units)=>({id,type,x,y,owner,units});
const E=(from,to,ticks,window)=>({id:[from,to].sort().join('-'),from,to,ticks,...(window?{window}:{})});
const mir=id=>id.endsWith('-l')?id.slice(0,-2)+'-r':id.endsWith('-r')?id.slice(0,-2)+'-l':id;
const fast=(offset=0,fastTicks=40)=>({period:240,fastDuration:80,offset,fastTicks});
function pair(id,title,local,center,links,centerLinks,objective){const nodes=[],edges=[];for(const [k,type,x,y,own,units]of local)nodes.push(N(k+'-l',type,x,y,own?'teal':null,units),N(k+'-r',type,1000-x,y,own?'copper':null,units));for(const a of center)nodes.push(N(a[0],a[1],a[2],a[3],null,a[4]));for(const [a,b,t,w]of links){edges.push(E(a,b,t,w));const x=mir(a),y=mir(b);if([a,b].sort().join('-')!==[x,y].sort().join('-'))edges.push(E(x,y,t,w))}for(const e of centerLinks)edges.push(E(...e));return {id,title,player:'teal',factions:['teal','copper'],nodes,edges,objective}}
function rotate(x,y,i){const a=i*Math.PI*2/3,dx=x-500,dy=y-500;return [Math.round(500+dx*Math.cos(a)-dy*Math.sin(a)),Math.round(500+dx*Math.sin(a)+dy*Math.cos(a))]}
const ringNodes=[],ringEdges=[],factions=['teal','copper','violet'];
// Rotationally fair: each sector has one Core, a Forge and protected Bastion,
// plus inner Relay. Each border mark is accessible from both neighbouring
// sectors; there is no center shortcut and every point has two approaches.
for(let i=0;i<3;i++){
 const suffix='-'+i,other='-'+((i+1)%3),prior='-'+((i+2)%3);
 for(const [key,type,x,y,own,units] of [['home',C,500,40,true,29],['forge',F,270,175,false,9],['keep',B,730,175,false,14],['bridge',R,500,325,false,12],['mark',R,855,420,false,18]]){
  const [px,py]=rotate(x,y,i);ringNodes.push(N(key+suffix,type,px,py,own?factions[i]:null,units));
 }
 ringEdges.push(E('home'+suffix,'forge'+suffix,72),E('home'+suffix,'keep'+suffix,74),E('home'+suffix,'bridge'+suffix,90),E('keep'+suffix,'mark'+suffix,85),E('forge'+other,'mark'+suffix,85),E('bridge'+suffix,'mark'+prior,92));
}
const ring={id:'null-proto-ring',title:'The Broken Orbit',player:'teal',factions,nodes:ringNodes,edges:ringEdges,objective:{kind:'circuit',nodes:['mark-0','mark-1','mark-2'],scoreGoal:100,periodTicks:20}};
const quota=pair('null-proto-quota','The Two Silent Wells',
 [['home',C,35,500,true,29],['pool',V,70,900,true,7],['forge',F,160,100,false,10],['route',R,300,210,false,12],['wall',B,320,730,false,18],['pivot',R,250,500,false,14]],
 [['well-north',V,500,90,33],['well-south',V,500,910,33],['junction',B,500,500,30]],
 [['home-l','forge-l',80],['home-l','pool-l',84],['home-l','pivot-l',72],['forge-l','route-l',75],['route-l','well-north',104,fast(0,44)],['pool-l','wall-l',70],['wall-l','well-south',84],['pivot-l','junction',86],['route-l','pivot-l',77],['wall-l','pivot-l',87]],[],{kind:'commit',sites:['well-north','well-south'],scoreGoal:85,minGarrison:10,siteGoals:{'well-north':42,'well-south':43}});
const severed=pair('null-proto-hold','The Severed Meridian',
 [['home',C,30,470,true,30],['spare',C,200,920,true,9],['upper',F,190,60,true,13],['cut',R,170,450,false,12],['ridge',B,355,100,false,19],['bank',V,350,840,false,16]],
 [['anchor',B,500,80,32],['hinge',R,500,470,27],['mirror',V,500,875,30]],
 [['home-l','cut-l',74],['home-l','spare-l',92],['cut-l','upper-l',85],['upper-l','ridge-l',75],['ridge-l','anchor',77],['cut-l','hinge',91],['spare-l','bank-l',80],['bank-l','mirror',86],['bank-l','hinge',92]], [['anchor','hinge',100]],{kind:'hold',nodes:['anchor','mirror'],ticks:700});
export const maps=[ring,quota,severed];
const ringLandscape={'home-0':[500,0],'forge-0':[265,0],'keep-0':[735,0],'bridge-0':[500,350],'mark-0':[850,500],
'home-1':[950,900],'forge-1':[940,350],'keep-1':[740,1000],'bridge-1':[655,665],'mark-1':[500,1000],
'home-2':[50,900],'forge-2':[260,1000],'keep-2':[60,350],'bridge-2':[345,665],'mark-2':[150,500]};
const ringPortrait={'home-0':[500,0],'forge-0':[175,80],'keep-0':[825,80],'bridge-0':[500,240],'mark-0':[900,450],
'home-1':[900,940],'forge-1':[900,680],'keep-1':[610,980],'bridge-1':[650,670],'mark-1':[500,840],
'home-2':[100,940],'forge-2':[390,980],'keep-2':[100,680],'bridge-2':[350,670],'mark-2':[100,450]};
export const layouts={ [ring.id]:{portrait:ringPortrait,landscape:Object.fromEntries(Object.entries(ringPortrait).map(([id,[x,y]])=>[id,[y,x]]))},...Object.fromEntries([quota,severed].map(m=>[m.id,{portrait:Object.fromEntries(m.nodes.map(n=>[n.id,[n.y,n.x]])),landscape:Object.fromEntries(m.nodes.map(n=>[n.id,[n.x,n.y]]))}]))};
export const metadata={
 [ring.id]:{kind:'circuit',rivalDoctrines:{copper:'expansion',violet:'fortification'},note:'Three factions score through competing border Relays. The inner bridge offers a second approach to one border mark; the Forge and Bastion lanes contest neighboring marks without a center shortcut.'},
 [quota.id]:{kind:'commit',rivalDoctrines:{copper:'deep-anchor'},note:'Secure both independent Wells; direct timed northern route versus slower guarded southern route. Center junction helps supply but cannot shortcut the separate quota.'},
 [severed.id]:{kind:'hold',rivalDoctrines:{copper:'fortification'},note:'An owned Forge begins cut. Reconnect through the Cut Relay or secure a marked front; two cores sustain alternative approaches. Hold the Anchor and Mirror simultaneously.'}
};
