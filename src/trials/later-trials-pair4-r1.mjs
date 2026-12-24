import{init,view,endReport,edgePreview,quoteTransfer,step,submit,serialize}from'./src/expedition-battle.mjs';
const O={P:'teal',A:'copper',B:'violet',N:null},T={C:'core',F:'forge',R:'relay',V:'vault',B:'bastion'};
const map=(id,title,ns,es,objective)=>({id,title,player:'teal',factions:['teal','copper','violet'],nodes:ns.trim().split(/\n/).map(x=>{const [id,t,a,b,o,u]=x.trim().split(/ +/);return{id,type:T[t],x:+a,y:+b,owner:O[o],units:+u}}),edges:es.trim().split(/ +/).map(x=>{const [from,to,t,w]=x.split(':');return{id:[from,to].sort().join('-'),from,to,ticks:+t,...(w?{window:{period:260,fastDuration:80,offset:+w,fastTicks:31}}:{})}}),objective});
export const accord=map('trial-shattered-accord','Shattered Accord',`
home C 45 480 P 34
north F 220 80 P 19
south F 215 900 P 18
cross B 230 510 P 10
upper F 425 80 N 9
lower F 435 900 N 9
index R 450 500 N 14
copper-neck B 640 100 A 10
copper-mark R 830 290 A 11
copper C 960 100 A 24
violet-neck R 635 900 B 10
violet-mark R 835 710 B 11
violet C 960 900 B 25
`,'home:north:51 home:south:53 home:cross:52 north:upper:56 south:lower:59 cross:index:63 upper:copper-neck:74:25 lower:violet-neck:74:160 upper:index:68 lower:index:68 copper-neck:copper:58 copper-neck:copper-mark:56 violet-neck:violet:58 violet-neck:violet-mark:56 copper-mark:index:70 violet-mark:index:70',{kind:'circuit',nodes:['index','copper-mark','violet-mark'],scoreGoal:116,periodTicks:20});
export const gateA=map('trial-diadem-gate-rush','Diadem’s Gate: headway',`
home C 45 480 P 32
scribe F 210 95 P 18
runner F 220 900 P 18
cross B 240 510 P 10
north B 435 90 N 10
south R 435 900 N 14
seal F 460 510 N 11
mark-a R 650 110 N 11
mark-b R 650 900 N 11
mark-c R 640 510 N 11
copper-f F 815 100 A 11
copper C 955 160 A 27
violet-f F 815 900 B 10
violet C 960 830 B 26
`,'home:scribe:55 home:runner:55 home:cross:54 scribe:north:80:20 runner:south:80:200 cross:seal:60 north:mark-a:62 south:mark-b:63 seal:mark-c:62 north:seal:65 south:seal:66 mark-a:mark-c:66 mark-b:mark-c:65 mark-a:copper-f:61 mark-b:violet-f:60 copper-f:copper:56 violet-f:violet:56',{kind:'circuit',nodes:['mark-a','mark-b','mark-c'],scoreGoal:108,periodTicks:20});
export const gateB=map('trial-diadem-gate-reserve','Diadem’s Gate: keep it',`
west C 45 160 P 23
south C 45 850 P 21
upper F 210 100 P 13
lower R 220 900 P 12
center B 230 510 N 10
ridge R 430 90 N 11
dock F 430 900 N 11
reserve V 460 510 P 12
mark-a B 650 90 N 12
mark-b R 650 900 N 12
mark-c R 645 510 N 11
copper-f F 815 90 A 10
copper C 955 160 A 26
violet-f F 815 900 B 10
violet C 955 830 B 25
`,'west:upper:53 south:lower:54 west:center:61 south:center:62 upper:ridge:61 lower:dock:62 center:reserve:62 ridge:reserve:66 dock:reserve:67 ridge:mark-a:63 dock:mark-b:64 reserve:mark-c:61 mark-a:mark-c:65 mark-b:mark-c:66 mark-a:copper-f:60 mark-b:violet-f:61 copper-f:copper:56 violet-f:violet:56',{kind:'hold',nodes:['mark-a','mark-b','mark-c'],ticks:240});
export const maps=[accord,gateA,gateB];
export function proof(m,s){const r=endReport(s),v=view(s),p=m.player,n=id=>v.nodes.find(x=>x.id===id),e=r.events;if(r.result?.winner!==p||!r.conserved)return{pass:false};
if(m.id===accord.id){const a=e.find(x=>x.kind==='cut'&&x.node==='copper-mark'&&x.owner==='copper'),b=e.find(x=>x.kind==='cut'&&x.node==='violet-mark'&&x.owner==='violet'),pt=a&&b&&e.find(x=>x.kind==='circuit-point'&&x.node==='index'&&x.owner===p&&x.tick>Math.max(a.tick,b.tick));return{pass:r.result.reason==='circuit'&&!!pt,first:a&&b?(a.tick<b.tick?'copper':'violet'):null,a:a?.tick,b:b?.tick,point:pt?.tick}}
if(m.id===gateA.id){const t=init(m,s.config),arr=[];for(const c of s.commands.filter(c=>c.origin==='player')){step(t,c.tick-t.tick);if(c.type==='transfer'){const q=quoteTransfer(t,c.owner,c.source,c.target,c.pct);for(const x of q.transfers??[])if([['scribe','north'],['runner','south']].some(([a,z])=>x.source===a&&x.target===z)&&edgePreview(t,x.source,x.target)?.window?.fast)arr.push({target:x.target,tick:x.arrivalTick,paid:x.count})}if(!submit(t,c).ok)return{pass:false}}step(t,s.tick-t.tick);const caps=arr.filter(x=>e.some(z=>z.kind==='capture'&&z.to===p&&z.node===x.target&&z.tick===x.tick));return{pass:r.result.reason==='circuit'&&caps.length>0&&['mark-a','mark-b','mark-c'].every(id=>e.some(x=>x.kind==='circuit-point'&&x.owner===p&&x.node===id))&&serialize(t)===serialize(s),caps}}
return{pass:r.result.reason==='hold'&&n('reserve').owner===p&&n('reserve').connected&&n('reserve').units>=12&&['west','south'].every(id=>n(id).owner===p),reserve:n('reserve').units,re:e.find(x=>x.kind==='reconnected'&&x.node==='reserve'&&x.owner===p)?.tick}
}
for(const m of maps)init(m);
