import {init,view,endReport} from './src/expedition-battle.mjs';
const O={P:'teal',A:'copper',B:'violet',C:'silver',N:null},T={C:'core',F:'forge',R:'relay',V:'vault',B:'bastion'};
const map=(id,title,ns,es,objective,factions)=>({id,title,player:'teal',factions,nodes:ns.trim().split(/\n/).map(x=>{const [id,t,a,b,o,u]=x.trim().split(/ +/);return{id,type:T[t],x:+a,y:+b,owner:O[o],units:+u}}),edges:es.trim().split(/ +/).map(x=>{const [from,to,t,w]=x.split(':');return{id:[from,to].sort().join('-'),from,to,ticks:+t,...(w?{window:{period:260,fastDuration:80,offset:+w,fastTicks:31}}:{})}}),objective});
export const second=map('trial-parallax-second-view','Second View',`
home C 48 490 P 30
upper F 230 90 P 12
lower R 220 880 P 12
middle B 250 470 P 13
upper-spur R 430 120 P 9
lower-spur F 430 850 P 10
lens R 520 490 N 12
copper-bridge F 660 90 A 10
copper-mark R 660 300 A 10
copper C 955 150 A 26
violet-bridge F 675 900 B 9
violet-mark R 680 710 B 10
violet C 950 850 B 26
`,'home:upper:55 home:lower:55 home:middle:64 upper:upper-spur:63 lower:lower-spur:60 upper-spur:copper-bridge:82:25 lower-spur:violet-bridge:80:120 middle:lens:61 upper-spur:lens:67 lower-spur:lens:68 copper-bridge:copper-mark:51 copper-bridge:copper:61 violet-bridge:violet-mark:51 violet-bridge:violet:61 lens:copper-mark:61 lens:violet-mark:63',{kind:'circuit',nodes:['copper-mark','violet-mark','lens'],scoreGoal:95,periodTicks:20},['teal','copper','violet']);
export const lanes=map('trial-null-unthreaded-lanes','Unthreaded Lanes',`
home C 45 410 P 29
upper F 190 120 P 11
lower F 190 890 P 11
reserve C 205 620 P 17
north R 380 80 N 10
south R 380 900 N 9
central B 400 440 N 12
mark-a R 570 90 N 12
mark-b B 590 650 N 14
mark-c R 580 900 N 11
copper-g F 770 75 A 9
copper C 955 140 A 24
silver-g R 795 440 A 10
silver C 955 650 A 25
violet-g F 790 910 B 9
violet C 955 865 B 24
`,'home:upper:55 home:lower:61 home:reserve:52 upper:north:59 lower:south:59 reserve:central:60 north:mark-a:64 south:mark-c:66 central:mark-b:60 north:central:66 south:central:66 mark-a:mark-b:71 mark-c:mark-b:69 mark-a:copper-g:59 copper-g:copper:58 mark-b:silver-g:59 silver-g:silver:60 mark-c:violet-g:60 violet-g:violet:58',{kind:'hold',nodes:['mark-a','mark-b','mark-c'],ticks:240},['teal','copper','violet']);
export const maps=[second,lanes];
export function proof(m,s){const r=endReport(s),v=view(s),p=m.player,n=id=>v.nodes.find(x=>x.id===id),events=r.events;if(r.result?.winner!==p||!r.conserved)return{pass:false};
if(m.id===second.id){const cuts=events.filter(x=>x.kind==='cut'&&((x.node==='copper-mark'&&x.owner==='copper')||(x.node==='violet-mark'&&x.owner==='violet')));const c=cuts.find(x=>events.some(y=>y.kind==='circuit-point'&&y.owner===p&&y.node==='lens'&&y.tick>x.tick));return{pass:r.result.reason==='circuit'&&!!c,rival:c?.owner,cut:c?.tick}}
const first=events.find(x=>x.kind==='capture'&&x.to===p&&m.objective.nodes.includes(x.node));return{pass:r.result.reason==='hold'&&m.objective.nodes.every(id=>n(id).connected)&&n('reserve').owner===p,first:first?.node,ownedReserve:n('reserve').owner};
}
for(const m of maps)init(m);





