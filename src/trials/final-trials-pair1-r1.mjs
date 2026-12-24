import*as base from'./src/expedition-battle.mjs';import*as dual from'./src/expedition-dual-battle.mjs';
const O={P:'teal',A:'copper',B:'violet',N:null},T={C:'core',F:'forge',R:'relay',V:'vault',B:'bastion'};
const map=(id,title,ns,es,objective)=>({id,title,player:'teal',factions:['teal','copper','violet'],nodes:ns.trim().split(/\n/).map(x=>{const [id,t,a,b,o,u]=x.trim().split(/ +/);return{id,type:T[t],x:+a,y:+b,owner:O[o],units:+u}}),edges:es.trim().split(/ +/).map(x=>{const [from,to,t,w]=x.split(':');return{id:[from,to].sort().join('-'),from,to,ticks:+t,...(w?{window:{period:260,fastDuration:80,offset:+w,fastTicks:31}}:{})}}),objective});
export const mandate=map('trial-republic-mandate','Republic Mandate',`
home C 45 480 P 34
north F 210 100 P 14
south F 220 900 P 14
center B 240 510 P 12
upper R 420 90 N 11
lower R 430 900 N 11
civic R 460 510 P 12
mark-a R 640 90 N 12
mark-b R 650 900 N 12
mark-c R 650 510 N 12
copper-b B 810 340 A 12
copper-f F 815 90 A 10
copper C 960 150 A 26
violet-f F 815 900 B 10
violet C 960 840 B 27
`,'home:north:55 home:south:55 home:center:53 north:upper:61 south:lower:63 center:civic:56 upper:civic:63 lower:civic:64 upper:mark-a:62 lower:mark-b:62 civic:mark-c:59 mark-a:mark-c:67 mark-b:mark-c:67 mark-a:copper-f:60 copper-f:copper:56 copper-f:copper-b:61 copper-b:mark-c:62 mark-b:violet-f:60 violet-f:violet:56',{kind:'circuit',nodes:['mark-a','mark-b','mark-c'],scoreGoal:120,periodTicks:20});
export const assemblyA=map('trial-assembly-quorum','Assembly Watch: quorum',`
west C 45 150 P 23
south C 45 850 P 20
upper F 220 100 P 14
lower R 220 900 P 13
cross B 240 510 N 11
ridge R 430 100 N 10
dock R 440 900 N 10
council V 470 510 P 12
seat-a B 645 100 N 12
seat-b R 650 900 N 11
copper-f F 815 100 A 10
copper C 960 180 A 26
violet-f F 815 900 B 11
violet C 960 830 B 26
`,'west:upper:53 south:lower:54 west:cross:62 south:cross:63 upper:ridge:61 lower:dock:62 cross:council:61 ridge:council:67 dock:council:66 ridge:seat-a:61 dock:seat-b:62 council:seat-a:69 council:seat-b:69 seat-a:copper-f:60 seat-b:violet-f:60 copper-f:copper:57 violet-f:violet:56',{kind:'hold',nodes:['seat-a','seat-b'],ticks:240});
export const assemblyB=map('trial-assembly-treasury','Assembly Watch: treasury',`
home C 45 480 P 34
upper F 215 100 P 14
lower F 220 900 P 13
core B 240 500 P 10
small V 430 95 N 11
large V 430 900 N 13
cross R 465 510 N 12
north R 650 90 N 11
south R 650 900 N 11
reserve V 650 510 P 12
copper-f F 815 100 A 10
copper C 960 180 A 26
violet-f F 815 900 B 10
violet C 960 840 B 26
`,'home:upper:54 home:lower:55 home:core:53 upper:small:61 lower:large:64 core:cross:60 small:cross:65 large:cross:66 small:north:61 large:south:62 cross:reserve:60 north:reserve:67 south:reserve:67 north:copper-f:60 south:violet-f:60 copper-f:copper:57 violet-f:violet:56',{kind:'commit',sites:['small','large'],scoreGoal:110,minGarrison:12,siteGoals:{small:44,large:66}});
export const maps=[mandate,assemblyA,assemblyB],engine=m=>m.objective.siteGoals?dual:base;
export function proof(m,s){const e=engine(m),r=e.endReport(s),v=e.view(s),p=m.player,n=id=>v.nodes.find(x=>x.id===id),ev=r.events;if(r.result?.winner!==p||!r.conserved)return{pass:false};
if(m.id===mandate.id){const own=ev.filter(x=>x.kind==='circuit-point'&&x.owner===p),first=own.find(x=>['mark-a','mark-b'].includes(x.node)),other=first?.node==='mark-a'?'mark-b':'mark-a',mid=first&&own.find(x=>x.node==='mark-c'&&x.tick>first.tick),last=mid&&own.find(x=>x.node===other&&x.tick>mid.tick);return{pass:r.result.reason==='circuit'&&!!last&&n('civic').owner===p&&n('civic').connected,first:first?.node,middle:mid?.tick,last:last?.tick}}
if(m.id===assemblyA.id){const re=ev.find(x=>x.kind==='reconnected'&&x.node==='council'&&x.owner===p);return{pass:r.result.reason==='hold'&&!!re&&n('council').owner===p&&n('council').connected&&['west','south'].every(id=>n(id).owner===p),re:re?.tick,route:ev.filter(x=>x.kind==='capture'&&x.to===p&&x.tick===re?.tick).map(x=>x.node)}}
return{pass:r.result.reason==='commit'&&r.objective.siteScores[p].small===44&&r.objective.siteScores[p].large===66&&n('reserve').owner===p&&n('reserve').connected&&n('reserve').units>=12,first:ev.find(x=>x.kind==='commit'&&x.owner===p)?.node,reserve:n('reserve').units}
}
for(const m of maps)engine(m).init(m);
