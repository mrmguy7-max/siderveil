import{init,view,endReport,serialize,step,submit}from'./src/expedition-battle.mjs';
const O={P:'teal',A:'copper',B:'violet',N:null},T={C:'core',F:'forge',R:'relay',V:'vault',B:'bastion'};
const map=(id,title,ns,es,objective,factions=['teal','copper'])=>({id,title,player:'teal',factions,nodes:ns.trim().split(/\n/).map(x=>{const [id,t,a,b,o,u]=x.trim().split(/ +/);return{id,type:T[t],x:+a,y:+b,owner:O[o],units:+u}}),edges:es.trim().split(/ +/).map(x=>{const [from,to,t,w]=x.split(':');return{id:[from,to].sort().join('-'),from,to,ticks:+t,...(w?{window:{period:260,fastDuration:80,offset:+w,fastTicks:31}}:{})}}),objective});
export const exA=map('trial-archive-exile-rescue','The Exile Signal',`
home C 45 490 P 31
upper F 200 100 P 13
south R 210 880 P 11
center B 250 510 N 10
ridge R 400 90 N 10
ford F 415 910 N 9
far R 610 180 P 13
index R 610 520 N 12
quay R 640 890 N 10
copper-f F 810 90 A 9
copper C 950 150 A 26
violet-f F 810 880 B 10
violet C 955 900 B 25
`,'home:upper:56 home:south:57 home:center:67 upper:ridge:57 south:ford:62 ridge:far:76:20 ridge:index:64 center:index:63 ford:index:70 index:far:65 ford:quay:62 quay:violet-f:58 far:copper-f:62 index:copper-f:75 copper-f:copper:57 violet-f:violet:56',{kind:'circuit',nodes:['far','index','quay'],scoreGoal:100,periodTicks:20},['teal','copper','violet']);
export const exB=map('trial-archive-exile-crossing','The Return Crossing',`
west C 45 170 P 20
south C 45 850 P 18
upper F 215 100 P 10
lower R 205 900 P 10
mid B 230 500 N 11
ridge B 430 90 N 9
dock F 425 900 N 10
hub R 485 520 N 10
gate-a R 640 100 N 11
gate-b B 645 900 N 11
copper-f F 805 90 A 10
copper C 955 170 A 26
violet-f F 810 890 B 9
violet C 955 830 B 25
`,'west:upper:52 south:lower:54 west:mid:67 south:mid:69 upper:ridge:63 lower:dock:60 mid:hub:59 ridge:gate-a:64 dock:gate-b:65 ridge:hub:65 dock:hub:66 hub:gate-a:69 hub:gate-b:70 gate-a:copper-f:59 copper-f:copper:56 gate-b:violet-f:60 violet-f:violet:57',{kind:'hold',nodes:['gate-a','gate-b'],ticks:240},['teal','copper','violet']);
export const sanctuary=map('trial-archive-sanctuary','Sanctuary Delivery',`
home C 45 490 P 30
upper F 205 100 P 12
lower R 200 900 P 11
bridge R 410 90 N 10
wharf F 415 900 N 9
guard B 240 500 N 11
high R 610 110 N 10
refuge V 610 500 N 15
deep F 640 890 N 11
copper-f F 820 100 A 10
copper C 955 160 A 26
violet-f B 815 880 B 9
violet C 955 850 B 25
`,'home:upper:55 home:lower:54 home:guard:62 upper:bridge:62 lower:wharf:60 bridge:high:73:45 wharf:deep:72 high:refuge:61 deep:refuge:65 guard:refuge:68 high:copper-f:58 copper-f:copper:56 deep:violet-f:61 violet-f:violet:55',{kind:'commit',sites:['refuge'],scoreGoal:76,minGarrison:12},['teal','copper','violet']);
export const maps=[exA,exB,sanctuary];
export function proof(m,s){const r=endReport(s),p=m.player,v=view(s),n=id=>v.nodes.find(x=>x.id===id),e=r.events;if(r.result?.winner!==p||!r.conserved)return{pass:false};
if(m.id===exA.id){const re=e.find(x=>x.kind==='reconnected'&&x.owner===p&&x.node==='far'),pt=e.find(x=>x.kind==='circuit-point'&&x.owner===p&&x.node==='far'&&re&&x.tick>re.tick),idx=e.find(x=>x.kind==='circuit-point'&&x.owner===p&&x.node==='index');return{pass:r.result.reason==='circuit'&&!!pt&&!!idx,re:re?.tick,route:e.filter(x=>x.kind==='capture'&&x.to===p&&x.tick===re?.tick).map(x=>x.node)}}
if(m.id===exB.id){const first=e.find(x=>x.kind==='capture'&&x.to===p&&['gate-a','gate-b'].includes(x.node));return{pass:r.result.reason==='hold'&&n('west').owner===p&&n('south').owner===p&&n('hub').connected&&n('hub').owner===p,first:first?.node}}
const t=init(m,s.config),delivered={high:0,deep:0};function advance(dt){for(let i=0;i<dt&&!t.result;i++){const site=()=>t.nodes.find(x=>x.id==='refuge'),pp=site().owner===p&&site().connected?t.packets.filter(x=>x.owner===p&&x.target==='refuge'&&x.arrivalTick===t.tick+1&&Object.hasOwn(delivered,x.source)):[];step(t,1);if(site().owner===p&&site().connected)for(const x of pp)delivered[x.source]+=x.count}}
let before=null;for(const cmd of s.commands.filter(x=>x.origin==='player')){advance(cmd.tick-t.tick);if(cmd.type==='commit'&&!before)before={...delivered};if(!submit(t,cmd).ok)return{pass:false}}advance(s.tick-t.tick);return{pass:r.result.reason==='commit'&&r.by[p].objectiveWithdrawn===76&&serialize(t)===serialize(s)&&Object.values(before??{}).some(x=>x>=20),before};
}
for(const m of maps)init(m);

