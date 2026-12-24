import*as base from'./src/expedition-battle.mjs';import*as dual from'./src/expedition-dual-battle.mjs';
const O={P:'teal',A:'copper',B:'violet',N:null},T={C:'core',F:'forge',R:'relay',V:'vault',B:'bastion'};
const map=(id,title,ns,es,objective)=>({id,title,player:'teal',factions:['teal','copper','violet'],nodes:ns.trim().split(/\n/).map(x=>{const [id,t,a,b,o,u]=x.trim().split(/ +/);return{id,type:T[t],x:+a,y:+b,owner:O[o],units:+u}}),edges:es.trim().split(/ +/).map(x=>{const [from,to,t,w]=x.split(':');return{id:[from,to].sort().join('-'),from,to,ticks:+t,...(w?{window:{period:260,fastDuration:80,offset:+w,fastTicks:31}}:{})}}),objective});
export const twins=map('trial-twin-ledger','Twin Ledger',`
west C 45 160 P 24
south C 45 850 P 23
upper F 210 100 P 14
lower F 220 900 P 14
bridge R 235 510 N 11
left V 430 90 N 12
right V 430 900 N 13
reserve V 470 510 P 12
ridge B 645 100 N 11
dock R 650 900 N 11
copper-f F 815 100 A 10
copper C 960 170 A 27
violet-f F 815 900 B 10
violet C 960 840 B 26
`,'west:upper:53 south:lower:54 west:bridge:62 south:bridge:63 upper:left:61 lower:right:63 bridge:reserve:60 left:reserve:66 right:reserve:66 left:ridge:61 right:dock:62 ridge:reserve:67 dock:reserve:67 ridge:copper-f:60 dock:violet-f:60 copper-f:copper:56 violet-f:violet:56',{kind:'commit',sites:['left','right'],scoreGoal:114,minGarrison:12,siteGoals:{left:54,right:60}});
export const reliefA=map('trial-twin-relief-bridge','Crossed Relief: bridge',`
west C 45 150 P 23
south C 45 850 P 22
upper F 220 100 P 13
lower F 220 900 P 13
cross B 240 510 N 10
north R 430 100 P 12
south-r R 430 900 P 12
bridge R 470 510 N 11
mark-a B 650 100 N 12
mark-b R 650 900 N 12
copper-f F 815 100 A 10
copper C 955 170 A 26
violet-f F 815 900 B 10
violet C 960 840 B 26
`,'west:upper:53 south:lower:54 west:cross:62 south:cross:63 upper:north:61 lower:south-r:62 north:bridge:66 south-r:bridge:67 cross:bridge:60 north:mark-a:63 south-r:mark-b:63 bridge:mark-a:68 bridge:mark-b:68 mark-a:copper-f:60 mark-b:violet-f:60 copper-f:copper:56 violet-f:violet:56',{kind:'hold',nodes:['mark-a','mark-b'],ticks:240});
export const reliefB=map('trial-twin-relief-signals','Crossed Relief: signals',`
home C 45 480 P 33
upper F 210 100 P 14
lower F 220 900 P 13
center B 240 510 P 12
ridge R 430 100 N 10
dock R 430 900 N 11
relay R 470 510 N 12
mark-a R 645 100 A 12
mark-b R 650 900 B 12
mark-c R 650 510 N 11
copper-f F 815 100 A 10
copper C 960 170 A 26
violet-f F 815 900 B 10
violet C 960 840 B 26
`,'home:upper:54 home:lower:55 home:center:53 upper:ridge:61 lower:dock:62 center:relay:60 ridge:relay:67 dock:relay:67 ridge:mark-a:62 dock:mark-b:62 relay:mark-c:61 mark-a:mark-c:67 mark-b:mark-c:67 mark-a:copper-f:60 mark-b:violet-f:60 copper-f:copper:57 violet-f:violet:56',{kind:'circuit',nodes:['mark-a','mark-b','mark-c'],scoreGoal:124,periodTicks:20});
export const maps=[twins,reliefA,reliefB],engine=m=>m.objective.siteGoals?dual:base;
export function proof(m,s){const e=engine(m),r=e.endReport(s),v=e.view(s),p=m.player,n=id=>v.nodes.find(x=>x.id===id),ev=r.events;if(r.result?.winner!==p||!r.conserved)return{pass:false};
if(m.id===twins.id){const paid={left:0,right:0},milestones=[];let first=null;for(const x of ev.filter(x=>x.kind==='commit'&&x.owner===p)){first??=x.node;paid[x.node]+=x.count;if(paid[x.node]===m.objective.siteGoals[x.node])milestones.push({...paid})}return{pass:r.result.reason==='commit'&&paid.left===54&&paid.right===60&&milestones[0]?.left>=27&&milestones[0]?.right>=30&&n('reserve').owner===p&&n('reserve').connected&&['west','south'].every(id=>n(id).owner===p),first,half:milestones[0]}}
if(m.id===reliefA.id){const t=e.init(m,s.config),seen={north:0,'south-r':0};function advance(dt){for(let i=0;i<dt&&!t.result;i++){const n=id=>t.nodes.find(x=>x.id===id),pp=t.packets.filter(x=>x.owner===p&&x.source==='bridge'&&Object.hasOwn(seen,x.target)&&x.arrivalTick===t.tick+1&&n(x.target).owner===p&&n(x.target).connected);e.step(t,1);for(const x of pp)if(n(x.target).owner===p&&n(x.target).connected)seen[x.target]+=x.count}}for(const cmd of s.commands.filter(x=>x.origin==='player')){advance(cmd.tick-t.tick);if(!e.submit(t,cmd).ok)return{pass:false}}advance(s.tick-t.tick);return{pass:r.result.reason==='hold'&&Object.values(seen).some(x=>x>=16)&&n('bridge').owner===p&&n('bridge').connected&&e.serialize(t)===e.serialize(s),seen}}
const pts=ev.filter(x=>x.kind==='circuit-point'&&x.owner===p),caps=ev.filter(x=>x.kind==='capture'&&x.to===p&&(x.node==='mark-a'&&x.from==='copper'||x.node==='mark-b'&&x.from==='violet'));return{pass:r.result.reason==='circuit'&&['mark-a','mark-b','mark-c'].every(id=>pts.some(x=>x.node===id))&&caps.some(x=>x.node==='mark-a')&&caps.some(x=>x.node==='mark-b'),first:caps[0]?.node}
}
for(const m of maps)engine(m).init(m);
