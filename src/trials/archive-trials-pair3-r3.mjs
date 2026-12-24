import * as base from './src/expedition-battle.mjs';import * as dual from './src/expedition-dual-battle.mjs';
const O={P:'teal',A:'copper',B:'violet',N:null},T={C:'core',F:'forge',R:'relay',V:'vault',B:'bastion'};
const map=(id,title,ns,es,objective,factions=['teal','copper'])=>({id,title,player:'teal',factions,nodes:ns.trim().split(/\n/).map(x=>{const [id,t,a,b,o,u]=x.trim().split(/ +/);return{id,type:T[t],x:+a,y:+b,owner:O[o],units:+u}}),edges:es.trim().split(/ +/).map(x=>{const [from,to,t,w]=x.split(':');return{id:[from,to].sort().join('-'),from,to,ticks:+t,...(w?{window:{period:260,fastDuration:80,offset:+w,fastTicks:31}}:{})}}),objective});
export const ledger=map('trial-archive-ledger-keys','Ledger of Keys',`
home C 45 490 P 30
north F 210 100 P 13
south F 245 890 P 12
seal B 220 510 P 12
small V 430 110 N 11
large V 450 900 N 13
cross R 430 480 N 10
upper B 640 80 N 10
lower F 640 900 N 9
reserve V 625 510 N 12
copper-f F 810 100 A 9
copper C 955 150 A 25
violet-f F 810 900 B 9
violet C 955 850 B 25
`,'home:north:54 home:south:57 home:seal:55 north:small:61 south:large:65 seal:cross:63 small:cross:64 large:cross:66 cross:reserve:58 small:upper:60 large:lower:58 upper:reserve:69 lower:reserve:69 upper:copper-f:60 lower:violet-f:59 copper-f:copper:57 violet-f:violet:57',{kind:'commit',sites:['small','large'],scoreGoal:94,minGarrison:10,siteGoals:{small:34,large:60}},['teal','copper','violet']);
export const rivalA=map('trial-index-rivals-supply','Index of Rivals: supply',`
home C 45 250 P 25
north F 210 85 P 12
reserve-root C 50 850 P 20
south F 210 910 P 12
cross B 240 500 N 10
upper R 420 110 P 8
lower R 420 880 P 8
index R 580 560 N 11
copper-neck F 650 90 A 10
copper-mark R 655 315 A 10
copper-b B 820 380 A 10
copper C 950 90 A 26
violet-neck F 650 910 B 10
violet-mark R 655 715 B 10
violet C 950 910 B 26
`,'home:north:56 reserve-root:south:57 home:cross:52 reserve-root:cross:64 north:upper:58 south:lower:60 upper:copper-neck:78:25 lower:violet-neck:80:140 cross:index:61 upper:index:62 lower:index:64 copper-neck:copper-mark:52 copper-neck:copper:62 copper-neck:copper-b:64 copper-b:index:62 violet-neck:violet-mark:51 violet-neck:violet:62 copper-mark:index:59 violet-mark:index:63',{kind:'circuit',nodes:['index','copper-mark','violet-mark'],scoreGoal:105,periodTicks:20},['teal','copper','violet']);
export const rivalB=map('trial-index-rivals-folio','Index of Rivals: folio',`
home C 45 250 P 25
supply F 200 80 P 12
quay F 210 910 P 11
center B 230 500 N 9
upper R 420 100 N 9
lower F 415 890 N 10
folio V 610 500 P 12
north B 620 90 N 9
south R 620 900 N 10
copper-f F 810 90 A 9
copper C 950 170 A 26
violet-f F 810 880 B 9
violet C 950 850 B 25
`,'home:supply:56 home:quay:57 home:center:60 supply:upper:58 quay:lower:60 center:folio:66 upper:folio:64 lower:folio:66 upper:north:59 lower:south:59 north:copper-f:59 south:violet-f:61 copper-f:copper:57 violet-f:violet:57',{kind:'commit',sites:['folio'],scoreGoal:78,minGarrison:12},['teal','copper','violet']);
export const maps=[ledger,rivalA,rivalB],engine=m=>m.id===ledger.id?dual:base;
export function proof(m,s){const e=engine(m),r=e.endReport(s),v=e.view(s),p=m.player,n=id=>v.nodes.find(x=>x.id===id),events=r.events;if(r.result?.winner!==p||!r.conserved)return{pass:false};
if(m.id===ledger.id){return{pass:r.result.reason==='commit'&&r.objective.siteScores[p].small===34&&r.objective.siteScores[p].large===60&&n('reserve').owner===p&&n('reserve').connected,first:events.find(x=>x.kind==='commit'&&x.owner===p)?.node,paid:r.objective.siteScores[p]}}
if(m.id===rivalA.id){const cuts=events.filter(x=>x.kind==='cut'&&((x.node==='copper-mark'&&x.owner==='copper')||(x.node==='violet-mark'&&x.owner==='violet')));const cut=cuts.find(x=>events.some(y=>y.kind==='circuit-point'&&y.owner===p&&y.node==='index'&&y.tick>x.tick));return{pass:r.result.reason==='circuit'&&!!cut&&n('home').owner===p&&n('reserve-root').owner===p,rival:cut?.owner,cut:cut?.tick}}
const re=events.find(x=>x.kind==='reconnected'&&x.owner===p&&x.node==='folio');return{pass:r.result.reason==='commit'&&!!re&&r.by[p].objectiveWithdrawn===78,re:re?.tick,route:events.filter(x=>x.kind==='capture'&&x.to===p&&x.tick===re?.tick).map(x=>x.node)};
}
for(const m of maps)engine(m).init(m);



