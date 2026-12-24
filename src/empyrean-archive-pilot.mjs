const C='core',R='relay',F='forge',V='vault',B='bastion';
const N=(id,type,x,y,owner,units)=>({id,type,x,y,owner,units});
const E=(a,b,ticks,window)=>({id:[a,b].sort().join('-'),from:a,to:b,ticks,...(window?{window}:{})});
const mir=id=>id.endsWith('-l')?id.slice(0,-2)+'-r':id.endsWith('-r')?id.slice(0,-2)+'-l':id;
const fast=(offset,fastTicks)=>({period:240,fastDuration:80,offset,fastTicks});
function pair(id,title,local,center,links,central,objective){const nodes=[],edges=[];for(const [k,type,x,y,own,units]of local)nodes.push(N(k+'-l',type,x,y,own?'teal':null,units),N(k+'-r',type,1000-x,y,own?'copper':null,units));for(const [id,type,x,y,units]of center)nodes.push(N(id,type,x,y,null,units));for(const [a,b,t,w]of links){edges.push(E(a,b,t,w));const x=mir(a),y=mir(b);if([a,b].sort().join('-')!==[x,y].sort().join('-'))edges.push(E(x,y,t,w))}for(const e of central)edges.push(E(...e));return{id,title,player:'teal',factions:['teal','copper'],nodes,edges,objective}}
const factions=['teal','copper','violet'],rot=(x,y,i)=>{const a=i*2*Math.PI/3,dx=x-500,dy=y-500;return[Math.round(500+dx*Math.cos(a)-dy*Math.sin(a)),Math.round(500+dx*Math.sin(a)+dy*Math.cos(a))]};
const nodes=[],edges=[];
for(let i=0;i<3;i++){const z='-'+i,next='-'+((i+1)%3);for(const [id,type,x,y,own,units]of [['home',C,500,35,true,26],['gate',B,300,165,true,9],['forge',F,715,165,false,12],['seal',R,500,340,true,12]]){const [px,py]=rot(x,y,i);nodes.push(N(id+z,type,px,py,own?factions[i]:null,units));}
 edges.push(E('home'+z,'gate'+z,70),E('gate'+z,'seal'+z,74),E('home'+z,'forge'+z,81),E('forge'+z,'seal'+z,84),E('forge'+z,'gate'+next,98),E('seal'+z,'index',88));}
nodes.push(N('index',B,500,500,null,29));
const circuit={id:'archive-proto-circuit',title:'The Living Index',player:'teal',factions,nodes,edges,objective:{kind:'circuit',nodes:['seal-0','seal-1','seal-2'],scoreGoal:155,periodTicks:20}};
const quota=pair('archive-proto-quota','The Locked Volumes',
 [['home',C,30,500,true,27],['root',C,140,930,true,9],['forge',F,130,55,false,11],['shelf',R,325,80,false,14],['guard',B,275,480,false,22],['store',V,350,835,false,17]],
 [['folio',V,500,80,36],['wall',B,500,480,36],['codex',V,500,900,38]],
 [['home-l','forge-l',78],['home-l','root-l',86],['home-l','guard-l',82],['forge-l','shelf-l',76],['shelf-l','folio',95,fast(0,46)],['guard-l','wall',85],['root-l','store-l',81],['store-l','codex',94,fast(120,44)],['guard-l','shelf-l',88],['guard-l','store-l',88]],
 [],{kind:'commit',sites:['folio','codex'],scoreGoal:88,minGarrison:12,siteGoals:{folio:44,codex:44}});
quota.nodes=quota.nodes.map(n=>n.id==='guard-r'?{...n,owner:'copper',units:12}:n);
const hold=pair('archive-proto-hold','The Three Lost Pages',
 [['home',C,45,450,true,29],['spare',C,100,935,true,8],['forge',F,170,65,true,8],['cut',R,220,450,false,13],['north',B,350,105,false,22],['south',V,350,840,false,18]],
 [['page-a',R,500,80,31],['page-b',R,500,465,31],['page-c',R,500,920,31]],
 [['home-l','forge-l',76],['home-l','spare-l',87],['home-l','cut-l',75],['forge-l','north-l',82],['north-l','page-a',88],['cut-l','page-b',88],['spare-l','south-l',81],['south-l','page-c',88],['north-l','cut-l',86],['south-l','cut-l',88]],[],{kind:'hold',nodes:['page-a','page-b','page-c'],ticks:450});
hold.nodes=hold.nodes.map(n=>n.id==='north-r'?{...n,owner:'copper',units:12}:n.id==='cut-r'?{...n,owner:'copper',units:10}:n);
export const maps=[circuit,quota,hold];
const p={'home-0':[492,0],'gate-0':[186,100],'forge-0':[744,1],'seal-0':[547,319],'home-1':[965,869],'gate-1':[946,492],'forge-1':[747,981],'seal-1':[530,732],'home-2':[25,928],'gate-2':[263,875],'forge-2':[54,488],'seal-2':[212,668],index:[490,550]};
const l=Object.fromEntries(Object.entries(p).map(([id,[x,y]])=>[id,[y,x]]));
export const layouts={[circuit.id]:{portrait:p,landscape:l},...Object.fromEntries([quota,hold].map(m=>[m.id,{portrait:Object.fromEntries(m.nodes.map(n=>[n.id,[n.y,n.x]])),landscape:Object.fromEntries(m.nodes.map(n=>[n.id,[n.x,n.y]]))}]))};
export const metadata={
 [circuit.id]:{rivalDoctrines:{copper:'expansion',violet:'fortification'},note:'Every faction begins scoring one supplied Seal. The Archive Index is a neutral Bastion; use it to cut rival Seal supply or claim a second Seal. Alternative Forge links can restore supply and break an opening tie.'},
 [quota.id]:{rivalDoctrines:{copper:'deep-anchor'},note:'Both factions have two supply roots, limiting easy conquest shortcut. Rival controls the central Guard. Secure both exterior Vaults via opposite timed routes and commit 44 forces at each while leaving12.'},
 [hold.id]:{rivalDoctrines:{copper:'echo-root'},note:'Three disconnected neutral Pages require simultaneous defense. Rival owns northern gate and central cut; reclaim through separated routes, central Page alone cannot secure the mission.'}
};
