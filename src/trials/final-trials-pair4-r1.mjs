import*as base from'./src/expedition-battle.mjs';import*as dual from'./src/expedition-dual-battle.mjs';
const O={P:'teal',A:'copper',B:'violet',N:null},T={C:'core',F:'forge',R:'relay',V:'vault',B:'bastion'};
const map=(id,title,ns,es,objective)=>({id,title,player:'teal',factions:['teal','copper','violet'],nodes:ns.trim().split(/\n/).map(x=>{const [id,t,a,b,o,u]=x.trim().split(/ +/);return{id,type:T[t],x:+a,y:+b,owner:O[o],units:+u}}),edges:es.trim().split(/ +/).map(x=>{const [from,to,t,w]=x.split(':');return{id:[from,to].sort().join('-'),from,to,ticks:+t,...(w?{window:{period:260,fastDuration:80,offset:+w,fastTicks:31}}:{})}}),objective});
export const light=map('trial-ascendant-last-light','Last Light',`
west C 45 160 P 24
south C 45 850 P 23
north F 210 100 P 14
lower F 220 900 P 13
base R 245 510 P 11
upper R 430 90 N 11
dock B 430 900 N 11
lamp R 460 510 P 12
mark-a R 650 90 N 12
mark-b R 650 900 N 12
mark-c R 650 510 N 13
copper-mark R 810 315 A 11
copper-f F 815 90 A 11
copper C 960 150 A 27
violet-f F 815 900 B 10
violet C 960 840 B 26
`,'west:north:53 south:lower:54 west:base:62 south:base:62 north:upper:61 lower:dock:62 base:lamp:59 upper:lamp:66 dock:lamp:66 upper:mark-a:62 dock:mark-b:62 lamp:mark-c:61 mark-a:mark-c:67 mark-b:mark-c:67 mark-a:copper-f:60 copper-f:copper:56 copper-f:copper-mark:60 copper-mark:mark-c:62 mark-b:violet-f:60 violet-f:violet:56',{kind:'circuit',nodes:['mark-a','mark-b','mark-c','copper-mark'],scoreGoal:144,periodTicks:20});
export const charterA=map('trial-charter-equal-claim','Ascendant Charter: claim',`
home C 45 480 P 34
north F 210 100 P 15
south F 220 900 P 14
center B 240 510 P 11
ridge R 430 100 N 11
dock R 430 900 N 11
seal R 470 510 N 12
mark-a R 650 100 A 13
mark-b R 650 900 B 13
mark-c R 650 510 N 12
copper-f F 815 100 A 11
copper C 960 170 A 27
violet-f F 815 900 B 11
violet C 960 840 B 27
`,'home:north:54 home:south:55 home:center:53 north:ridge:61 south:dock:63 center:seal:61 ridge:seal:66 dock:seal:66 ridge:mark-a:62 dock:mark-b:62 seal:mark-c:61 mark-a:mark-c:67 mark-b:mark-c:67 mark-a:copper-f:60 mark-b:violet-f:60 copper-f:copper:57 violet-f:violet:56',{kind:'circuit',nodes:['mark-a','mark-b','mark-c'],scoreGoal:122,periodTicks:20});
export const charterB=map('trial-charter-common-trust','Ascendant Charter: trust',`
west C 45 160 P 24
south C 45 850 P 22
upper F 210 100 P 14
lower R 220 900 P 13
cross B 240 510 N 11
ridge R 430 100 N 11
dock F 430 900 N 11
trust V 470 510 P 13
north B 650 100 N 12
south-r R 650 900 N 12
copper-f F 815 100 A 10
copper C 960 160 A 26
violet-f F 815 900 B 11
violet C 960 840 B 26
`,'west:upper:54 south:lower:55 west:cross:62 south:cross:63 upper:ridge:61 lower:dock:62 cross:trust:61 ridge:trust:65 dock:trust:66 ridge:north:61 dock:south-r:62 north:trust:68 south-r:trust:68 north:copper-f:60 south-r:violet-f:60 copper-f:copper:56 violet-f:violet:56',{kind:'commit',sites:['trust'],scoreGoal:96,minGarrison:12});
export const charterC=map('trial-charter-seal','Ascendant Charter: seal',`
home C 45 490 P 35
upper F 210 100 P 14
lower F 220 900 P 14
base R 240 510 P 12
ridge R 430 100 N 11
dock R 430 900 N 11
reserve V 470 510 P 14
mark-a B 650 100 N 12
mark-b R 650 900 N 12
mark-c R 650 510 A 12
copper-f F 815 100 A 11
copper C 960 170 A 26
violet-f F 815 900 B 11
violet C 960 840 B 26
`,'home:upper:54 home:lower:55 home:base:53 upper:ridge:60 lower:dock:62 base:reserve:59 ridge:reserve:66 dock:reserve:66 ridge:mark-a:63 dock:mark-b:63 reserve:mark-c:61 mark-a:mark-c:67 mark-b:mark-c:67 mark-a:copper-f:60 mark-b:violet-f:61 copper-f:copper:56 violet-f:violet:56',{kind:'hold',nodes:['mark-a','mark-b','mark-c'],ticks:240});
export const maps=[light,charterA,charterB,charterC];
export function proof(m,s){const r=base.endReport(s),v=base.view(s),p=m.player,n=id=>v.nodes.find(x=>x.id===id),ev=r.events;if(r.result?.winner!==p||!r.conserved)return{pass:false};
if(m.id===light.id){const pts=ev.filter(x=>x.kind==='circuit-point'&&x.owner===p),bad=ev.filter(x=>x.node==='lamp'&&(x.kind==='capture'&&x.from===p||['cut','disconnected'].includes(x.kind)&&x.owner===p));return{pass:r.result.reason==='circuit'&&m.objective.nodes.every(id=>pts.some(x=>x.node===id))&&!bad.length&&n('lamp').owner===p&&n('lamp').connected&&['west','south'].every(id=>n(id).owner===p),first:pts.find(x=>['mark-a','mark-b'].includes(x.node))?.node}}
if(m.id===charterA.id){const pts=ev.filter(x=>x.kind==='circuit-point'&&x.owner===p),cap=ev.find(x=>x.kind==='capture'&&x.to===p&&['mark-a','mark-b'].includes(x.node));return{pass:r.result.reason==='circuit'&&m.objective.nodes.every(id=>pts.some(x=>x.node===id))&&ev.some(x=>x.kind==='circuit-point'&&x.owner==='copper'&&x.node==='mark-a'&&pts.some(y=>y.node==='mark-a'&&y.tick>x.tick))&&ev.some(x=>x.kind==='circuit-point'&&x.owner==='violet'&&x.node==='mark-b'&&pts.some(y=>y.node==='mark-b'&&y.tick>x.tick)),first:cap?.node}}
if(m.id===charterB.id){const t=base.init(m,s.config),seen={ridge:0,dock:0};let first=null,before=null;function advance(dt){for(let i=0;i<dt&&!t.result;i++){const n=()=>t.nodes.find(x=>x.id==='trust'),pp=n().owner===p&&n().connected?t.packets.filter(x=>x.owner===p&&Object.hasOwn(seen,x.source)&&x.target==='trust'&&x.arrivalTick===t.tick+1):[];base.step(t,1);if(n().owner===p&&n().connected)for(const x of pp){first??=x.source;seen[x.source]+=x.count}}}for(const cmd of s.commands.filter(x=>x.origin==='player')){advance(cmd.tick-t.tick);if(cmd.type==='commit'&&!before)before={...seen};if(!base.submit(t,cmd).ok)return{pass:false}}advance(s.tick-t.tick);return{pass:r.result.reason==='commit'&&before?.ridge>=12&&before?.dock>=12&&['west','south'].every(id=>n(id).owner===p)&&base.serialize(t)===base.serialize(s),seen,before,first}}
const bad=ev.filter(x=>x.node==='reserve'&&(x.kind==='capture'&&x.from===p||['cut','disconnected'].includes(x.kind)&&x.owner===p));return{pass:r.result.reason==='hold'&&!bad.length&&n('reserve').owner===p&&n('reserve').connected&&n('reserve').units>=12,first:ev.find(x=>x.kind==='capture'&&x.to===p&&m.objective.nodes.includes(x.node))?.node}
}
for(const m of maps)base.init(m);


