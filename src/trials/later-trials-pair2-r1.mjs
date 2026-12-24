import * as base from'./src/expedition-battle.mjs';import*as dual from'./src/expedition-dual-battle.mjs';
const O={P:'teal',A:'copper',B:'violet',N:null},T={C:'core',F:'forge',R:'relay',V:'vault',B:'bastion'};
const map=(id,title,ns,es,objective,factions=['teal','copper'])=>({id,title,player:'teal',factions,nodes:ns.trim().split(/\n/).map(x=>{const [id,t,a,b,o,u]=x.trim().split(/ +/);return{id,type:T[t],x:+a,y:+b,owner:O[o],units:+u}}),edges:es.trim().split(/ +/).map(x=>{const [from,to,t,w]=x.split(':');return{id:[from,to].sort().join('-'),from,to,ticks:+t,...(w?{window:{period:260,fastDuration:80,offset:+w,fastTicks:31}}:{})}}),objective});
export const edition=map('trial-archive-final-edition','Final Edition',`
home C 45 480 P 30
upper F 210 100 P 12
lower F 220 900 P 12
base B 235 500 P 10
small V 430 90 N 10
large V 435 900 N 13
cross R 430 500 N 10
hold B 620 100 N 10
reserve V 620 510 P 14
dock R 640 900 N 10
copper-f F 810 100 A 10
copper C 950 160 A 26
violet-f F 815 900 B 10
violet C 955 840 B 25
`,'home:upper:54 home:lower:57 home:base:55 upper:small:61 lower:large:64 base:cross:61 small:cross:64 large:cross:67 cross:reserve:59 small:hold:62 large:dock:62 hold:reserve:66 dock:reserve:67 hold:copper-f:61 dock:violet-f:60 copper-f:copper:57 violet-f:violet:56',{kind:'commit',sites:['small','large'],scoreGoal:92,minGarrison:10,siteGoals:{small:32,large:60}},['teal','copper','violet']);
export const pageA=map('trial-page-return-recovery','A Page Returned: recovery',`
home C 45 490 P 32
top F 210 100 P 12
bottom F 215 900 P 12
middle B 240 500 N 11
upper R 425 100 N 10
lower R 425 900 N 10
page R 615 490 P 13
mark-a B 650 90 N 10
mark-b R 640 900 N 11
copper-f F 815 110 A 9
copper C 955 180 A 26
violet-f F 810 900 B 10
violet C 950 830 B 25
`,'home:top:53 home:bottom:54 home:middle:63 top:upper:61 bottom:lower:64 upper:page:65 lower:page:67 middle:page:66 upper:mark-a:61 lower:mark-b:62 page:mark-a:65 page:mark-b:66 mark-a:copper-f:58 mark-b:violet-f:60 copper-f:copper:57 violet-f:violet:55',{kind:'hold',nodes:['mark-a','mark-b'],ticks:240},['teal','copper','violet']);
export const pageB=map('trial-page-return-index','A Page Returned: index',`
home C 45 490 P 29
top F 210 90 P 11
bottom R 220 900 P 12
middle B 245 490 P 10
upper R 420 110 N 9
lower F 430 880 N 10
index R 600 490 N 12
mark-a R 640 100 N 11
mark-b R 650 900 N 11
copper-f F 810 90 A 10
copper C 955 150 A 26
violet-f F 810 900 B 9
violet C 955 850 B 25
`,'home:top:54 home:bottom:55 home:middle:52 top:upper:61 bottom:lower:62 middle:index:62 upper:mark-a:74:30 lower:mark-b:74:145 upper:index:65 lower:index:66 index:mark-a:66 index:mark-b:64 mark-a:copper-f:61 mark-b:violet-f:60 copper-f:copper:57 violet-f:violet:56',{kind:'circuit',nodes:['mark-a','mark-b','index'],scoreGoal:108,periodTicks:20},['teal','copper','violet']);
export const maps=[edition,pageA,pageB],engine=m=>m.id===edition.id?dual:base;
export function proof(m,s){const b=engine(m),r=b.endReport(s),v=b.view(s),p=m.player,n=id=>v.nodes.find(x=>x.id===id),ev=r.events;if(r.result?.winner!==p||!r.conserved)return{pass:false};
if(m.id===edition.id){let first=null,paid={small:0,large:0};for(const x of ev.filter(x=>x.kind==='commit'&&x.owner===p)){first??=x.node;if(x.node!==first&&paid[first]!==m.objective.siteGoals[first])return{pass:false};paid[x.node]+=x.count}return{pass:r.result.reason==='commit'&&paid.small===32&&paid.large===60&&n('reserve').owner===p&&n('reserve').connected&&n('reserve').units>=10,paid,first,reserve:n('reserve').units}}
if(m.id===pageA.id){const re=ev.find(x=>x.kind==='reconnected'&&x.node==='page'&&x.owner===p);if(!re)return{pass:false};const t=b.init(m,s.config),seen={upper:0,lower:0};function advance(dt){for(let i=0;i<dt&&!t.result;i++){const q=()=>t.nodes.find(x=>x.id==='page'),pp=t.tick+1>=re.tick&&q().owner===p&&q().connected?t.packets.filter(x=>x.owner===p&&x.target==='page'&&x.arrivalTick===t.tick+1&&Object.hasOwn(seen,x.source)):[];b.step(t,1);if(q().owner===p&&q().connected)for(const x of pp)seen[x.source]+=x.count}}for(const cmd of s.commands.filter(x=>x.origin==='player')){advance(cmd.tick-t.tick);if(!b.submit(t,cmd).ok)return{pass:false}}advance(s.tick-t.tick);return{pass:r.result.reason==='hold'&&Object.values(seen).some(x=>x>=12)&&n('page').owner===p&&n('page').connected&&b.serialize(s)===b.serialize(t),seen,re:re.tick}}
const pts=ev.filter(x=>x.kind==='circuit-point'&&x.owner===p);return{pass:r.result.reason==='circuit'&&['mark-a','mark-b','index'].every(id=>pts.some(x=>x.node===id)),first:pts.find(x=>['mark-a','mark-b'].includes(x.node))?.node};
}
for(const m of maps)engine(m).init(m);

