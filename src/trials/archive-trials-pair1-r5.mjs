import{init,view,endReport}from'./src/expedition-battle.mjs';
const O={P:'teal',A:'copper',B:'violet',N:null},T={C:'core',F:'forge',R:'relay',V:'vault',B:'bastion'};
const map=(id,title,ns,es,objective,factions=['teal','copper'])=>({id,title,player:'teal',factions,nodes:ns.trim().split(/\n/).map(x=>{const [id,t,a,b,o,u]=x.trim().split(/ +/);return{id,type:T[t],x:+a,y:+b,owner:O[o],units:+u}}),edges:es.trim().split(/ +/).map(x=>{const [from,to,t,w]=x.split(':');return{id:[from,to].sort().join('-'),from,to,ticks:+t,...(w?{window:{period:260,fastDuration:80,offset:+w,fastTicks:31}}:{})}}),objective});
export const original=map('trial-archive-original-guard','Guard the Original',`
home C 45 500 P 31
north R 210 85 P 10
south F 210 910 P 12
hinge R 220 500 P 10
scriptorium F 410 420 P 12
ridge B 400 80 N 11
wharf F 415 900 N 10
folio V 610 480 N 14
guard B 600 90 A 9
quay R 625 910 N 9
copper-f F 815 100 A 10
copper C 960 170 A 26
violet-f F 815 875 B 10
violet C 960 820 B 25
`,'home:north:56 home:south:59 home:hinge:49 hinge:scriptorium:57 north:ridge:66 south:wharf:72 ridge:guard:61 wharf:quay:71 scriptorium:folio:62 ridge:scriptorium:70 wharf:scriptorium:73 guard:folio:69 quay:folio:67 guard:scriptorium:72 quay:scriptorium:77 guard:copper-f:62 copper-f:copper:59 quay:violet-f:64 violet-f:violet:57',{kind:'commit',sites:['folio'],scoreGoal:80,minGarrison:12},['teal','copper','violet']);
export const copyist=map('trial-archive-copyist-circuit','Copyist Circuit',`
home C 45 500 P 31
scribe F 215 100 P 11
runner R 210 900 P 13
middle B 230 500 P 10
north B 415 80 N 10
south F 400 910 P 9
archive-a R 585 100 N 11
archive-b R 610 880 N 11
index R 585 500 N 12
copper-f F 800 100 A 10
copper C 960 155 A 26
violet-r R 805 900 N 9
violet C 960 840 B 25
copper-b B 810 500 A 9
`,'home:scribe:57 home:runner:52 home:middle:60 scribe:north:62 runner:south:60 north:archive-a:83:30 south:archive-b:69 middle:index:65 north:index:69 south:index:70 archive-a:index:65 archive-b:index:67 archive-a:copper-f:62 copper-f:copper:58 archive-b:violet-r:61 violet-r:violet:59 index:copper-b:58 copper-b:copper-f:64',{kind:'circuit',nodes:['archive-a','archive-b','index'],scoreGoal:105,periodTicks:20},['teal','copper','violet']);
export const maps=[original,copyist];
export function proof(m,s){const r=endReport(s),v=view(s),p=m.player,e=r.events,n=id=>v.nodes.find(x=>x.id===id);if(r.result?.winner!==p||!r.conserved)return{pass:false};
if(m.id===original.id){const breaches=e.filter(x=>x.node==='scriptorium'&&(x.kind==='capture'&&x.from===p||['cut','disconnected'].includes(x.kind)&&x.owner===p));return{pass:r.result.reason==='commit'&&r.by[p].objectiveWithdrawn===80&&!breaches.length&&n('scriptorium').owner===p&&n('scriptorium').connected,breaches,original:n('scriptorium').owner}}
const pts=e.filter(x=>x.kind==='circuit-point'&&x.owner===p&&['archive-a','archive-b'].includes(x.node)),first=pts[0];
let pair=null;
for(const q of pts.filter(x=>first&&x.node===first.node)){
 const second=pts.find(x=>x.node!==q.node&&x.tick>q.tick);
 if(second&&!e.some(x=>x.node===q.node&&x.tick>=q.tick&&x.tick<=second.tick&&(x.kind==='capture'&&x.from===p||['cut','disconnected'].includes(x.kind)&&x.owner===p))){pair={q,second};break}
}
return{pass:r.result.reason==='circuit'&&!!pair,first:first?.node,firstTick:pair?.q.tick,second:pair?.second.node,secondTick:pair?.second.tick,everFirstTick:first?.tick};
}
for(const m of maps)init(m);





