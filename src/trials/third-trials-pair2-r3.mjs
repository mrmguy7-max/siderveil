import * as base from './src/expedition-battle.mjs';import * as dual from './src/expedition-dual-battle.mjs';
const O={P:'teal',A:'copper',B:'violet',N:null},T={C:'core',F:'forge',R:'relay',V:'vault',B:'bastion'};
const map=(id,title,ns,es,objective,factions=['teal','copper'])=>({id,title,player:'teal',factions,nodes:ns.trim().split(/\n/).map(x=>{const [id,t,a,b,o,u]=x.trim().split(/ +/);return{id,type:T[t],x:+a,y:+b,owner:O[o],units:+u}}),edges:es.trim().split(/ +/).map(x=>{const [from,to,t,w]=x.split(':');return{id:[from,to].sort().join('-'),from,to,ticks:+t,...(w?{window:{period:260,fastDuration:80,offset:+w,fastTicks:31}}:{})}}),objective});
export const invoice=map('trial-smithy-founders-invoice','Founders’ Invoice',`
home C 55 460 P 29
upper F 200 120 P 11
dock F 210 830 P 11
gate B 385 90 N 12
near V 385 490 N 11
shoal R 400 885 N 10
bridge R 560 80 N 9
deep V 655 190 P 16
shelf F 620 810 N 9
cross B 590 510 N 13
host F 800 90 A 11
seat C 950 300 A 26
rival F 800 840 B 9
rival-seat C 950 900 B 27
`,'home:upper:55 home:dock:65 home:near:78 upper:gate:61 gate:bridge:72:30 bridge:deep:54 deep:host:60 host:seat:55 gate:near:74 dock:shoal:58 shoal:shelf:69 near:cross:63 cross:bridge:67 cross:shelf:69 cross:deep:76 shelf:rival:59 rival:rival-seat:61 deep:seat:83',{kind:'commit',sites:['near','deep'],scoreGoal:92,minGarrison:10,siteGoals:{near:34,deep:58}},['teal','copper','violet']);
export const bank=map('trial-cold-far-bank-watch','Far Bank Watch',`
home C 50 450 P 31
upper R 210 120 P 10
lower F 200 870 P 13
north B 390 90 P 9
south R 390 900 N 10
shelter F 250 500 P 10
gate R 560 60 N 10
reserve V 675 210 P 14
first R 610 520 N 12
second B 680 870 N 11
toll R 440 530 P 8
copper-f F 825 90 A 10
copper C 955 330 A 24
violet-f F 820 870 B 9
violet C 950 920 B 25
`,'home:upper:57 home:lower:59 home:shelter:64 upper:north:64 north:gate:82:65 gate:reserve:50 reserve:copper-f:58 copper-f:copper:58 shelter:toll:58 toll:first:61 first:reserve:56 toll:south:73 lower:south:61 south:second:70 second:violet-f:59 violet-f:violet:56 first:second:64 first:copper:85',{kind:'hold',nodes:['first','second'],ticks:240},['teal','copper','violet']);
export const maps=[invoice,bank];export const engine=m=>m.id===invoice.id?dual:base;
export function proof(m,s){
 const d=engine(m),v=d.view(s),r=d.endReport(s),p=m.player,n=id=>v.nodes.find(x=>x.id===id),events=r.events;
 if(r.result?.winner!==p||!r.conserved)return{pass:false};
 if(m.id===invoice.id){let first=null,paid={near:0,deep:0};for(const e of events.filter(x=>x.kind==='commit'&&x.owner===p)){first??=e.node;if(e.node!==first&&paid[first]!==m.objective.siteGoals[first])return{pass:false,reason:'mixed-order'};paid[e.node]+=e.count}return{pass:r.result.reason==='commit'&&paid.near===34&&paid.deep===58,first,paid}}
 const re=events.find(e=>e.kind==='reconnected'&&e.owner===p&&e.node==='reserve'),first=events.find(e=>e.kind==='capture'&&e.to===p&&['first','second'].includes(e.node));
 return{pass:r.result.reason==='hold'&&!!re&&n('reserve').owner===p&&n('reserve').connected,first:first?.node,re:re?.tick,route:events.filter(e=>e.kind==='capture'&&e.to===p&&e.tick===re?.tick).map(e=>e.node)};
}
for(const m of maps)engine(m).init(m);



