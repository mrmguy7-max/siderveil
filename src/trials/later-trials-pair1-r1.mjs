import{init,view,endReport}from'./src/expedition-battle.mjs';
const O={P:'teal',A:'copper',B:'violet',N:null},T={C:'core',F:'forge',R:'relay',V:'vault',B:'bastion'};
const map=(id,title,ns,es,objective,factions=['teal','copper'])=>({id,title,player:'teal',factions,nodes:ns.trim().split(/\n/).map(x=>{const [id,t,a,b,o,u]=x.trim().split(/ +/);return{id,type:T[t],x:+a,y:+b,owner:O[o],units:+u}}),edges:es.trim().split(/ +/).map(x=>{const [from,to,t,w]=x.split(':');return{id:[from,to].sort().join('-'),from,to,ticks:+t,...(w?{window:{period:260,fastDuration:80,offset:+w,fastTicks:31}}:{})}}),objective});
export const memory=map('trial-memory-anchor','Memory Anchor',`
home C 45 480 P 30
north F 210 100 P 12
south F 220 900 P 12
root R 210 500 P 10
memory R 430 510 P 12
upper B 430 100 N 10
lower R 435 900 N 10
mark-a R 630 110 N 12
mark-b R 630 900 N 12
writ R 640 510 N 11
copper-b B 810 360 A 10
copper-f F 815 90 A 10
copper C 960 140 A 25
violet-f F 815 900 B 10
violet C 960 850 B 25
`,'home:north:55 home:south:58 home:root:49 root:memory:61 north:upper:62 south:lower:58 upper:mark-a:64 lower:mark-b:67 upper:memory:65 lower:memory:68 memory:writ:60 mark-a:writ:63 mark-b:writ:66 mark-a:copper-f:61 copper-f:copper:58 copper-f:copper-b:62 copper-b:writ:61 mark-b:violet-f:61 violet-f:violet:58',{kind:'circuit',nodes:['mark-a','mark-b','writ'],scoreGoal:112,periodTicks:20},['teal','copper','violet']);
export const stolenA=map('trial-stolen-folio-taking','Stolen Folio: reclaim',`
home C 45 470 P 32
upper F 210 100 P 13
lower F 215 890 P 13
cross B 240 500 P 10
north R 420 80 N 10
south R 420 910 N 10
center R 440 500 N 10
left V 645 110 A 11
right V 645 900 B 11
upper-b B 810 80 A 9
lower-b B 815 900 B 9
copper C 955 180 A 25
violet C 955 820 B 25
`,'home:upper:55 home:lower:56 home:cross:54 upper:north:62 lower:south:63 cross:center:61 north:left:74:20 south:right:74:160 north:center:65 south:center:64 center:left:67 center:right:66 left:upper-b:60 right:lower-b:59 upper-b:copper:56 lower-b:violet:56',{kind:'commit',sites:['left','right'],scoreGoal:70,minGarrison:12},['teal','copper','violet']);
export const stolenB=map('trial-stolen-folio-hold','Stolen Folio: return',`
west C 45 180 P 22
south C 45 850 P 18
high F 230 90 P 11
low R 225 900 P 10
center F 235 500 N 11
ridge B 420 110 N 10
dock R 425 900 N 10
folio V 475 510 N 12
mark-a R 645 110 N 12
mark-b B 645 900 N 12
copper-f F 810 90 A 10
copper C 955 180 A 25
violet-f F 810 900 B 9
violet C 955 840 B 26
`,'west:high:52 south:low:54 west:center:62 south:center:64 high:ridge:61 low:dock:63 center:folio:62 ridge:mark-a:60 dock:mark-b:62 ridge:folio:67 dock:folio:66 folio:mark-a:69 folio:mark-b:69 mark-a:copper-f:60 copper-f:copper:57 mark-b:violet-f:60 violet-f:violet:59',{kind:'hold',nodes:['mark-a','mark-b'],ticks:240},['teal','copper','violet']);
export const maps=[memory,stolenA,stolenB];
export function proof(m,s){const r=endReport(s),v=view(s),p=m.player,n=id=>v.nodes.find(x=>x.id===id),e=r.events;if(r.result?.winner!==p||!r.conserved)return{pass:false};
if(m.id===memory.id){const bad=e.filter(x=>x.node==='memory'&&(x.kind==='capture'&&x.from===p||['cut','disconnected'].includes(x.kind)&&x.owner===p)),points=e.filter(x=>x.kind==='circuit-point'&&x.owner===p);return{pass:r.result.reason==='circuit'&&!bad.length&&['mark-a','mark-b'].every(id=>points.some(x=>x.node===id))&&n('memory').owner===p&&n('memory').connected,first:points.find(x=>['mark-a','mark-b'].includes(x.node))?.node,breaches:bad}}
if(m.id===stolenA.id){const paid={left:0,right:0};for(const x of e.filter(x=>x.kind==='commit'&&x.owner===p))paid[x.node]+=x.count;const target=paid.left===70?'left':paid.right===70?'right':null,from=target==='left'?'copper':'violet',cap=e.find(x=>x.kind==='capture'&&x.node===target&&x.from===from&&x.to===p);return{pass:r.result.reason==='commit'&&!!target&&!!cap,paid,target,cap:cap?.tick}}
const first=e.find(x=>x.kind==='capture'&&x.to===p&&m.objective.nodes.includes(x.node));return{pass:r.result.reason==='hold'&&m.objective.nodes.every(id=>n(id).connected)&&['west','south','folio'].every(id=>n(id).owner===p)&&n('folio').connected,first:first?.node};
}
for(const m of maps)init(m);

