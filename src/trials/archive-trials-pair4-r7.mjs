import{init,view,endReport,serialize,step,submit,edgePreview,quoteTransfer}from'./src/expedition-battle.mjs';
const O={P:'teal',A:'copper',B:'violet',N:null},T={C:'core',F:'forge',R:'relay',V:'vault',B:'bastion'};
const map=(id,title,ns,es,objective,factions=['teal','copper'])=>({id,title,player:'teal',factions,nodes:ns.trim().split(/\n/).map(x=>{const [id,t,a,b,o,u]=x.trim().split(/ +/);return{id,type:T[t],x:+a,y:+b,owner:O[o],units:+u}}),edges:es.trim().split(/ +/).map(x=>{const [from,to,t,w]=x.split(':');return{id:[from,to].sort().join('-'),from,to,ticks:+t,...(w?{window:{period:260,fastDuration:80,offset:+w,fastTicks:31}}:{})}}),objective});
export const ink=map('trial-archive-ink-gate','Ink & Echo: ink',`
home C 50 480 P 30
scribe F 220 100 P 16
runner R 225 890 P 16
middle F 245 500 N 11
north R 440 85 N 10
south F 440 900 N 10
folio V 610 490 N 14
rim B 650 100 N 10
shore R 655 900 N 9
copper-f F 815 90 A 10
copper C 950 160 A 26
violet-f F 815 900 A 10
violet C 950 840 N 15
`,'home:scribe:55 home:runner:53 home:middle:62 scribe:north:95:15 runner:south:101:235 north:folio:65 south:folio:66 middle:folio:65 north:rim:58 south:shore:60 rim:copper-f:60 shore:violet-f:58 copper-f:copper:57 violet-f:violet:56',{kind:'commit',sites:['folio'],scoreGoal:72,minGarrison:12},['teal','copper']);
export const echo=map('trial-archive-echo-tally','Ink & Echo: echo',`
home C 45 490 P 30
west F 220 80 P 11
south R 220 910 P 10
reserve C 220 500 P 14
north B 415 85 N 11
lower F 420 910 N 9
spare R 455 500 N 10
mark-a R 635 100 N 11
mark-b R 640 880 N 12
copper-f F 810 90 A 10
copper C 955 155 A 25
violet-f B 810 900 B 10
violet C 955 840 B 26
`,'home:west:53 home:south:57 home:reserve:53 west:north:62 south:lower:63 reserve:spare:62 north:mark-a:70:25 lower:mark-b:66 north:spare:64 lower:spare:67 spare:mark-a:64 spare:mark-b:69 mark-a:copper-f:60 mark-b:violet-f:59 copper-f:copper:55 violet-f:violet:58',{kind:'circuit',nodes:['mark-a','mark-b','spare'],scoreGoal:105,periodTicks:20},['teal','copper','violet']);
export const erase=map('trial-archive-erasure','The Erasure Trial',`
home C 46 480 P 30
west F 200 110 P 12
south F 205 890 P 12
original B 250 500 P 13
north R 420 90 N 10
lower R 420 910 N 10
relay R 480 510 P 12
crown B 650 80 N 11
seal R 640 510 A 12
bell R 650 900 N 11
copper-f F 815 100 A 10
copper C 955 160 A 26
violet-f F 815 880 B 10
violet C 955 850 B 25
`,'home:west:54 home:south:57 home:original:54 west:north:59 south:lower:62 original:relay:60 north:crown:64 lower:bell:64 relay:seal:58 north:relay:66 lower:relay:66 crown:seal:68 bell:seal:68 crown:copper-f:61 bell:violet-f:62 copper-f:copper:57 violet-f:violet:57 seal:copper-f:81 seal:violet-f:83',{kind:'hold',nodes:['crown','bell','seal'],ticks:240},['teal','copper','violet']);
export const maps=[ink,echo,erase];
export function proof(m,s){const r=endReport(s),v=view(s),p=m.player,n=id=>v.nodes.find(x=>x.id===id),e=r.events;if(r.result?.winner!==p||!r.conserved)return{pass:false};
if(m.id===ink.id){const t=init(m,s.config),arr=[];for(const c of s.commands.filter(c=>c.origin==='player')){step(t,c.tick-t.tick);if(c.type==='transfer'){const q=quoteTransfer(t,c.owner,c.source,c.target,c.pct);for(const x of q.transfers??[])if([['scribe','north'],['runner','south']].some(([a,z])=>x.source===a&&x.target===z)&&edgePreview(t,x.source,x.target)?.window?.fast)arr.push({target:x.target,tick:x.arrivalTick,paid:x.count})}if(!submit(t,c).ok)return{pass:false}}step(t,s.tick-t.tick);const caps=arr.filter(x=>e.some(z=>z.kind==='capture'&&z.to===p&&z.node===x.target&&z.tick===x.tick));return{pass:r.result.reason==='commit'&&r.by[p].objectiveWithdrawn===72&&caps.length>0&&serialize(t)===serialize(s),caps}}
if(m.id===echo.id){const pt=e.filter(x=>x.kind==='circuit-point'&&x.owner===p);return{pass:r.result.reason==='circuit'&&['mark-a','mark-b','spare'].every(id=>pt.some(x=>x.node===id))&&n('reserve').owner===p,first:pt[0]?.node}}
const breaches=e.filter(x=>['original','relay'].includes(x.node)&&(x.kind==='capture'&&x.from===p||['cut','disconnected'].includes(x.kind)&&x.owner===p));const f=e.find(x=>x.kind==='capture'&&x.to===p&&m.objective.nodes.includes(x.node));return{pass:r.result.reason==='hold'&&!breaches.length&&n('original').owner===p&&n('original').connected&&n('relay').owner===p&&n('relay').connected,breaches,first:f?.node};
}
for(const m of maps)init(m);







