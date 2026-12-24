import*as base from'./src/expedition-battle.mjs';import*as dual from'./src/expedition-dual-battle.mjs';
const O={P:'teal',A:'copper',B:'violet',N:null},T={C:'core',F:'forge',R:'relay',V:'vault',B:'bastion'};
const map=(id,title,ns,es,objective)=>({id,title,player:'teal',factions:['teal','copper','violet'],nodes:ns.trim().split(/\n/).map(x=>{const [id,t,a,b,o,u]=x.trim().split(/ +/);return{id,type:T[t],x:+a,y:+b,owner:O[o],units:+u}}),edges:es.trim().split(/ +/).map(x=>{const [from,to,t,w]=x.split(':');return{id:[from,to].sort().join('-'),from,to,ticks:+t,...(w?{window:{period:260,fastDuration:80,offset:+w,fastTicks:31}}:{})}}),objective});
export const tribute=map('trial-tribute-two-crowns','Tribute of Two Crowns',`
north C 45 150 P 22
south C 45 850 P 22
upper F 215 100 P 13
lower R 220 900 P 13
center F 230 510 N 11
north-v V 450 90 N 12
south-v V 450 900 N 14
gate B 470 510 N 13
ridge R 640 100 N 11
dock R 640 900 N 11
copper-f F 815 100 A 10
copper C 960 165 A 26
violet-f F 815 900 B 10
violet C 960 840 B 27
`,'north:upper:53 south:lower:54 north:center:63 south:center:64 upper:north-v:62 lower:south-v:65 center:gate:59 north-v:gate:68 south-v:gate:70 north-v:ridge:61 south-v:dock:62 gate:ridge:66 gate:dock:66 ridge:copper-f:60 dock:violet-f:60 copper-f:copper:56 violet-f:violet:56',{kind:'commit',sites:['north-v','south-v'],scoreGoal:106,minGarrison:12,siteGoals:{'north-v':50,'south-v':56}});
export const witnessA=map('trial-crown-witness-seat','Crown’s Witness: take a seat',`
home C 40 480 P 32
upper F 215 100 P 13
lower F 215 900 P 13
center B 240 500 P 10
ridge R 430 90 N 11
dock R 430 900 N 11
seal R 450 510 N 11
seat-a B 645 100 A 11
seat-b B 645 900 B 11
seat-c R 650 510 N 12
copper-f F 815 90 A 10
copper C 960 170 A 25
violet-f F 815 900 B 10
violet C 960 830 B 26
`,'home:upper:55 home:lower:56 home:center:55 upper:ridge:61 lower:dock:62 center:seal:62 ridge:seat-a:65 dock:seat-b:64 seal:seat-c:62 ridge:seal:67 dock:seal:67 seat-a:seat-c:66 seat-b:seat-c:66 seat-a:copper-f:60 seat-b:violet-f:60 copper-f:copper:58 violet-f:violet:56',{kind:'hold',nodes:['seat-a','seat-b','seat-c'],ticks:240});
export const witnessB=map('trial-crown-witness-record','Crown’s Witness: record it',`
west C 40 150 P 22
south C 40 850 P 21
top F 220 90 P 13
bottom R 220 900 P 12
center B 240 500 N 10
upper V 430 90 N 12
lower V 430 900 N 12
ledger R 470 500 N 11
crown V 650 500 P 12
watch R 650 100 N 11
dock F 650 900 N 10
copper-f F 815 100 A 10
copper C 960 160 A 25
violet-f F 815 900 B 10
violet C 960 840 B 26
`,'west:top:54 south:bottom:56 west:center:63 south:center:64 top:upper:61 bottom:lower:62 center:ledger:61 upper:ledger:65 lower:ledger:66 ledger:crown:62 upper:watch:61 lower:dock:61 watch:crown:68 dock:crown:68 watch:copper-f:60 dock:violet-f:60 copper-f:copper:57 violet-f:violet:56',{kind:'commit',sites:['crown'],scoreGoal:82,minGarrison:12});
export const maps=[tribute,witnessA,witnessB],engine=m=>m.objective.siteGoals?dual:base;
export function proof(m,s){const e=engine(m),r=e.endReport(s),v=e.view(s),p=m.player,n=id=>v.nodes.find(x=>x.id===id),ev=r.events;if(r.result?.winner!==p||!r.conserved)return{pass:false};
if(m.id===tribute.id){const paid={'north-v':0,'south-v':0};let first=null;for(const x of ev.filter(x=>x.kind==='commit'&&x.owner===p)){first??=x.node;paid[x.node]+=x.count}return{pass:r.result.reason==='commit'&&paid['north-v']===50&&paid['south-v']===56&&['north','south'].every(id=>n(id).owner===p)&&n('gate').owner===p&&n('gate').connected,first,paid}}
if(m.id===witnessA.id){const cap=ev.find(x=>x.kind==='capture'&&x.to===p&&(x.node==='seat-a'&&x.from==='copper'||x.node==='seat-b'&&x.from==='violet'));return{pass:r.result.reason==='hold'&&!!cap&&n('seal').owner===p&&n('seal').connected,first:cap?.node}}
return{pass:r.result.reason==='commit'&&ev.some(x=>x.kind==='reconnected'&&x.node==='crown'&&x.owner===p)&&['west','south'].every(id=>n(id).owner===p)&&n('ledger').owner===p&&n('ledger').connected}
}
for(const m of maps)engine(m).init(m);

