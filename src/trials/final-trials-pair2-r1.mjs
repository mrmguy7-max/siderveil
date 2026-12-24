import*as base from'./src/expedition-battle.mjs';import*as dual from'./src/expedition-dual-battle.mjs';
const O={P:'teal',A:'copper',B:'violet',N:null},T={C:'core',F:'forge',R:'relay',V:'vault',B:'bastion'};
const map=(id,title,ns,es,objective)=>({id,title,player:'teal',factions:['teal','copper','violet'],nodes:ns.trim().split(/\n/).map(x=>{const [id,t,a,b,o,u]=x.trim().split(/ +/);return{id,type:T[t],x:+a,y:+b,owner:O[o],units:+u}}),edges:es.trim().split(/ +/).map(x=>{const [from,to,t,w]=x.split(':');return{id:[from,to].sort().join('-'),from,to,ticks:+t,...(w?{window:{period:260,fastDuration:80,offset:+w,fastTicks:31}}:{})}}),objective});
export const pact=map('trial-crownless-pact','Crownless Pact',`
home C 45 490 P 34
north F 210 90 P 15
south F 220 900 P 14
center B 235 510 P 12
upper R 430 90 N 11
lower R 430 900 N 11
pact R 465 510 N 11
mark-a R 645 90 N 13
mark-b R 645 900 N 13
copper-mark R 810 100 A 13
violet-mark R 810 900 B 13
copper C 960 160 A 27
violet C 960 840 B 26
`,'home:north:54 home:south:55 home:center:54 north:upper:61 south:lower:63 center:pact:61 upper:pact:66 lower:pact:66 upper:mark-a:61 lower:mark-b:63 pact:mark-a:66 pact:mark-b:68 mark-a:copper-mark:62 mark-b:violet-mark:62 copper-mark:copper:58 violet-mark:violet:57',{kind:'circuit',nodes:['mark-a','mark-b','copper-mark','violet-mark'],scoreGoal:124,periodTicks:20});
export const passageA=map('trial-crownless-passage-gate','Crownless Passage: gate',`
home C 45 480 P 33
upper F 210 100 P 15
lower F 220 900 P 14
middle R 240 510 P 12
ridge R 430 100 N 11
dock B 430 900 N 11
seal R 470 510 N 11
gate-a B 645 100 A 12
gate-b B 645 900 B 12
copper-f F 815 100 A 10
copper C 960 160 A 26
violet-f F 815 900 B 10
violet C 960 840 B 27
`,'home:upper:54 home:lower:54 home:middle:53 upper:ridge:61 lower:dock:62 middle:seal:61 ridge:seal:66 dock:seal:66 ridge:gate-a:63 dock:gate-b:64 seal:gate-a:68 seal:gate-b:68 gate-a:copper-f:61 gate-b:violet-f:61 copper-f:copper:56 violet-f:violet:56',{kind:'hold',nodes:['gate-a','gate-b'],ticks:240});
export const passageB=map('trial-crownless-passage-toll','Crownless Passage: toll',`
north C 45 170 P 22
south C 45 850 P 22
upper F 215 100 P 14
lower F 220 900 P 14
cross B 240 510 N 10
ridge R 430 100 N 11
dock R 430 900 N 11
toll V 470 510 N 12
copper-mark R 645 100 A 12
violet-mark R 650 900 B 12
copper-f F 815 100 A 10
copper C 960 160 A 26
violet-f F 815 900 B 10
violet C 960 840 B 26
`,'north:upper:54 south:lower:55 north:cross:61 south:cross:63 upper:ridge:61 lower:dock:62 cross:toll:61 ridge:toll:66 dock:toll:66 ridge:copper-mark:64 dock:violet-mark:64 copper-mark:toll:68 violet-mark:toll:68 copper-mark:copper-f:60 violet-mark:violet-f:60 copper-f:copper:57 violet-f:violet:56',{kind:'commit',sites:['toll'],scoreGoal:86,minGarrison:12});
export const maps=[pact,passageA,passageB];
export function proof(m,s){const r=base.endReport(s),v=base.view(s),p=m.player,n=id=>v.nodes.find(x=>x.id===id),ev=r.events;if(r.result?.winner!==p||!r.conserved)return{pass:false};
const noRoot=!ev.some(x=>x.kind==='capture'&&['copper','violet'].includes(x.node)&&x.to===p);
if(m.id===pact.id){const pts=ev.filter(x=>x.kind==='circuit-point'&&x.owner===p);return{pass:r.result.reason==='circuit'&&['mark-a','mark-b'].every(id=>pts.some(x=>x.node===id))&&n('copper-mark').owner==='copper'&&n('violet-mark').owner==='violet'&&n('pact').owner===p&&n('pact').connected,first:pts.find(x=>['mark-a','mark-b'].includes(x.node))?.node}}
if(m.id===passageA.id){const cap=ev.find(x=>x.kind==='capture'&&x.to===p&&m.objective.nodes.includes(x.node));return{pass:r.result.reason==='hold'&&noRoot&&n('seal').owner===p&&n('seal').connected,first:cap?.node}}
const cap=ev.find(x=>x.kind==='capture'&&x.to===p&&(x.node==='copper-mark'&&x.from==='copper'||x.node==='violet-mark'&&x.from==='violet'));return{pass:r.result.reason==='commit'&&noRoot&&!!cap&&ev.some(x=>x.kind==='commit'&&x.owner===p&&x.tick>cap.tick)&&['north','south'].every(id=>n(id).owner===p),first:cap?.node}
}
for(const m of maps)base.init(m);
