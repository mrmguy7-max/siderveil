import {init,restore,serialize,endReport,view,quoteTransfer,step,submit,edgePreview} from './src/expedition-battle.mjs';
const O={P:'teal',A:'copper',B:'violet',N:null};
const T={C:'core',F:'forge',R:'relay',V:'vault',B:'bastion'};
const map=(id,title,ns,es,objective,factions=['teal','copper'])=>({id,title,player:'teal',factions,nodes:ns.trim().split(/\n/).map(x=>{const [id,t,a,b,o,u]=x.trim().split(/ +/);return{id,type:T[t],x:+a,y:+b,owner:O[o],units:+u}}),edges:es.split(' ').map(x=>{const [from,to,t,w]=x.split(':');return{id:[from,to].sort().join('-'),from,to,ticks:+t,...(w?{window:{period:240,fastDuration:80,offset:+w,fastTicks:30}}:{})}}),objective});
export const casting=map('trial-quench-guarded-casting','Guarded Casting',`
home C 42 420 P 33
shelter B 220 110 P 12
forge F 230 450 P 10
lower R 220 875 N 8
guard B 420 90 P 9
mill F 440 880 N 8
vat V 520 510 N 16
ledge R 655 100 P 8
dock F 685 850 A 10
reserve V 845 90 P 14
gate B 815 510 A 10
seat C 958 850 A 25
`,'home:shelter:54 home:forge:48 home:lower:60 shelter:guard:58 guard:ledge:62 ledge:reserve:82:60 forge:vat:70 lower:mill:64 mill:dock:70:130 mill:vat:69 guard:vat:55 vat:gate:64 dock:gate:60 gate:reserve:73 dock:seat:52 gate:seat:67',{kind:'commit',sites:['vat'],scoreGoal:68,minGarrison:12});
export const gate=map('trial-smithy-borrowed-gate','Borrowed Gate',`
home C 42 500 P 32
step R 220 90 P 21
forge F 190 530 P 10
quay F 230 910 P 17
north B 430 90 N 9
fork R 440 520 N 10
south R 475 880 N 9
mark-a R 665 90 A 9
bridge B 665 500 N 13
mark-b B 735 880 N 11
store F 850 90 A 8
seat C 950 560 A 27
`,'home:step:55 home:forge:52 home:quay:64 step:north:105:0 forge:fork:60 quay:south:100:190 north:mark-a:65 north:fork:64 south:mark-b:59 south:fork:64 fork:bridge:59 bridge:mark-a:58 bridge:mark-b:59 mark-a:store:62 store:seat:76 mark-b:seat:62',{kind:'hold',nodes:['mark-a','mark-b'],ticks:240});
export const parallax=map('trial-parallax-return','Parallax Return',`
home C 45 590 P 29
north F 210 120 P 11
south F 200 880 P 10
relay R 405 120 N 9
pier R 410 870 N 10
beacon R 600 120 P 10
hub B 445 480 N 14
lens R 655 480 N 10
copper-core C 950 110 A 29
copper-neck F 800 110 A 9
copper-mark R 800 330 A 10
violet-mark R 790 700 B 10
violet-core C 940 900 B 27
`,'home:north:58 home:south:57 home:hub:80 north:relay:57 relay:beacon:69:30 relay:hub:58 hub:beacon:88 south:pier:62 pier:hub:63 pier:violet-mark:78:130 hub:lens:62 lens:copper-mark:64 lens:violet-mark:62 beacon:copper-neck:62 copper-neck:copper-mark:50 copper-neck:copper-core:55 violet-mark:violet-core:60',{kind:'circuit',nodes:['beacon','lens','copper-mark','violet-mark'],scoreGoal:88,periodTicks:20},['teal','copper','violet']);
export const cold=map('trial-cold-current-quay','Cold Quay',`
home C 45 400 P 31
high R 230 70 P 11
bank F 195 500 P 11
south F 220 905 N 8
north B 425 70 N 10
lower R 435 910 N 9
upper R 605 60 N 10
project V 565 500 N 16
wharf F 615 910 N 10
rise B 815 80 A 10
gate R 815 550 A 9
seat C 955 925 A 26
`,'home:high:57 home:bank:56 home:south:78 high:north:62 north:upper:83:45 bank:project:87 south:lower:64 lower:wharf:72 wharf:project:64 upper:project:56 upper:rise:56 rise:gate:64 gate:project:65 wharf:seat:83 gate:seat:70',{kind:'commit',sites:['project'],scoreGoal:70,minGarrison:10});
export const charterA=map('trial-foundry-charter-signal','Cinders under Seal',`
home C 50 530 P 29
west F 220 150 P 15
south R 230 865 P 9
gate B 430 100 N 8
mid F 420 520 N 10
salt R 430 900 N 11
spark R 650 100 N 12
seal R 650 520 N 13
tail R 650 900 N 9
spire F 820 110 A 8
shaft B 820 550 A 10
seat C 950 900 A 25
`,'home:west:55 home:south:58 home:mid:73 west:gate:64 gate:spark:80:28 gate:mid:62 south:salt:56 salt:tail:65 salt:mid:58 mid:seal:62 spark:seal:66 seal:tail:65 spark:spire:58 seal:shaft:57 tail:seat:71 spire:shaft:57 shaft:seat:64',{kind:'circuit',nodes:['spark','seal','tail'],scoreGoal:78,periodTicks:20});
export const charterB=map('trial-foundry-charter-finish','The Release Writ',`
west C 45 200 P 20
south C 45 850 P 17
mill F 250 120 P 8
lower R 250 900 P 8
cross B 250 500 N 11
ridge B 470 100 N 10
shoal R 480 900 N 8
mark-a R 660 100 N 12
mark-b B 660 900 N 12
center F 570 500 N 10
rival C 955 520 A 26
spur F 810 110 A 9
shelf B 815 890 A 9
`,'west:mill:50 west:cross:64 south:lower:52 south:cross:64 mill:ridge:60 lower:shoal:52 ridge:mark-a:62 shoal:mark-b:60 cross:center:61 center:mark-a:67 center:mark-b:66 mark-a:spur:62 mark-b:shelf:60 spur:rival:65 shelf:rival:63',{kind:'hold',nodes:['mark-a','mark-b'],ticks:240});
export const maps=[casting,gate,parallax,cold,charterA,charterB];
export function proof(m,s){
 const v=view(s),r=endReport(s),node=id=>v.nodes.find(n=>n.id===id),events=r.events,p=m.player;
 if(r.result?.winner!==p||!r.conserved)return {pass:false};
 if(m.id===casting.id)return {pass:r.result.reason==='commit'&&r.by[p].objectiveWithdrawn===68&&node('reserve').owner===p&&node('reserve').connected&&node('reserve').units>=12,reserve:node('reserve').units};
 if(m.id===parallax.id){const re=events.find(e=>e.kind==='reconnected'&&e.owner===p&&e.node==='beacon');const pt=events.find(e=>e.kind==='circuit-point'&&e.owner===p&&e.node==='beacon'&&re&&e.tick>=re.tick);const ln=events.find(e=>e.kind==='circuit-point'&&e.owner===p&&e.node==='lens');return{pass:r.result.reason==='circuit'&&!!pt&&!!ln,re:re?.tick,score:pt?.tick,lens:ln?.tick,route:events.filter(e=>e.kind==='capture'&&e.to===p&&e.tick===re?.tick).map(e=>e.node)}}
 if(m.id===cold.id){
 const t=init(m,s.config),received={upper:0,wharf:0};
 function advance(dt){for(let i=0;i<dt&&!t.result;i++){const n=()=>t.nodes.find(x=>x.id==='project');const pp=n().owner===p&&n().connected?t.packets.filter(x=>x.owner===p&&x.target==='project'&&x.arrivalTick===t.tick+1&&Object.hasOwn(received,x.source)):[];step(t,1);if(n().owner===p&&n().connected)for(const x of pp)received[x.source]+=x.count}}
 let atFirst=null;
 for(const c of s.commands.filter(c=>c.origin==='player')){advance(c.tick-t.tick);if(c.type==='commit'&&!atFirst)atFirst={...received};if(!submit(t,c).ok)return{pass:false}}
 advance(s.tick-t.tick);return{pass:r.result.reason==='commit'&&r.by[p].objectiveWithdrawn===70&&serialize(s)===serialize(t)&&Object.values(atFirst??{}).some(x=>x>=18),atFirst};
 }
 if(m.id===charterA.id){const points=[...new Set(events.filter(e=>e.kind==='circuit-point'&&e.owner===p).map(e=>e.node))];return{pass:r.result.reason==='circuit'&&points.length>=2,points}}
 if(m.id===charterB.id)return{pass:r.result.reason==='hold'&&['west','south'].every(id=>node(id).owner===p),roots:['west','south'].filter(id=>node(id).owner===p)};
 if(m.id===gate.id){
 const t=init(m,s.config),arr=[];
 for(const c of s.commands.filter(c=>c.origin==='player')){step(t,c.tick-t.tick);if(c.type==='transfer'){const q=quoteTransfer(t,c.owner,c.source,c.target,c.pct);for(const p of q.transfers??[]){if([['step','north'],['quay','south']].some(([a,b])=>p.source===a&&p.target===b)&&edgePreview(t,p.source,p.target)?.window?.fast)arr.push({source:p.source,target:p.target,tick:p.arrivalTick,paid:p.count})}}if(!submit(t,c).ok)return {pass:false}}
 step(t,s.tick-t.tick);
 const captures=arr.filter(a=>events.some(e=>e.kind==='capture'&&e.node===a.target&&e.to===m.player&&e.tick===a.tick));
 return {pass:r.result.reason==='hold'&&serialize(s)===serialize(t)&&captures.length>0,captures};
 }
 return {pass:false};
}
for(const m of maps)init(m);







