import * as base from './src/expedition-battle.mjs';import * as dual from './src/expedition-dual-battle.mjs';
const O={P:'teal',A:'copper',B:'violet',N:null},T={C:'core',F:'forge',R:'relay',V:'vault',B:'bastion'};
const map=(id,title,ns,es,objective,factions=['teal','copper'])=>({id,title,player:'teal',factions,nodes:ns.trim().split(/\n/).map(x=>{const [id,t,a,b,o,u]=x.trim().split(/ +/);return{id,type:T[t],x:+a,y:+b,owner:O[o],units:+u}}),edges:es.trim().split(/ +/).map(x=>{const [from,to,t,w]=x.split(':');return{id:[from,to].sort().join('-'),from,to,ticks:+t,...(w?{window:{period:260,fastDuration:90,offset:+w,fastTicks:31}}:{})}}),objective});
export const reflectionA=map('trial-reflect-reserve','The Far Treasury',`
home C 42 500 P 29
upper F 215 100 P 11
lower F 215 900 P 11
north R 390 100 N 9
south R 390 900 N 9
cross B 400 510 N 12
vault V 625 500 P 15
spire B 635 90 N 11
quay F 645 900 N 9
opp-f F 810 95 A 10
opp-b B 810 870 A 10
opp C 958 460 A 26
`,'home:upper:54 home:lower:57 home:cross:72 upper:north:62 lower:south:64 north:spire:64 south:quay:64 cross:vault:72 spire:vault:66 quay:vault:65 spire:opp-f:55 quay:opp-b:55 opp-f:opp:64 opp-b:opp:65 vault:opp:93',{kind:'commit',sites:['vault'],scoreGoal:68,minGarrison:12});
export const reflectionB=map('trial-reflect-echo','Closing Reflection',`
home C 45 500 P 30
up F 220 90 P 10
down R 230 900 P 9
guard B 240 500 N 11
north R 420 90 N 9
south F 425 900 N 10
middle R 465 500 N 10
mirror-a R 650 90 N 12
mirror-b R 650 900 N 12
opp-a C 940 100 A 25
opp-b C 940 900 B 25
opp-af F 810 110 A 9
opp-bf F 810 900 B 9
`,'home:up:55 home:down:56 home:guard:65 up:north:60 down:south:64 guard:middle:63 north:mirror-a:74:40 south:mirror-b:74:140 north:middle:65 south:middle:65 middle:mirror-a:66 middle:mirror-b:66 mirror-a:opp-af:61 mirror-b:opp-bf:61 opp-af:opp-a:55 opp-bf:opp-b:55',{kind:'circuit',nodes:['middle','mirror-a','mirror-b'],scoreGoal:100,periodTicks:20},['teal','copper','violet']);
export const sealA=map('trial-aperture-fast-vault','The Opening Seal',`
home C 45 490 P 28
upper F 220 90 P 15
lower R 220 900 P 15
mid B 240 490 N 9
north R 440 90 N 10
south F 440 900 N 10
vault V 610 490 N 12
ridge B 650 100 N 9
dock R 650 900 N 8
opp-f F 815 100 A 9
opp-b B 815 900 A 9
opp C 958 490 A 26
`,'home:upper:54 home:lower:54 home:mid:55 upper:north:87:15 lower:south:87:230 mid:vault:60 north:vault:65 south:vault:62 north:ridge:59 south:dock:56 ridge:opp-f:57 dock:opp-b:59 opp-f:opp:63 opp-b:opp:63',{kind:'commit',sites:['vault'],scoreGoal:58,minGarrison:10});
export const sealB=map('trial-aperture-dual-ledger','The Closing Seal',`
home C 47 500 P 30
upper F 210 90 P 12
lower F 210 900 P 10
anchor B 220 500 P 11
small V 440 90 N 10
big V 440 900 N 13
central R 465 490 N 11
north B 660 90 N 11
south F 665 900 N 10
rival-f F 810 95 A 9
rival-b B 810 870 A 10
rival C 955 490 A 26
`,'home:upper:56 home:lower:60 home:anchor:48 upper:small:62 lower:big:66 anchor:central:60 small:central:67 big:central:68 small:north:58 big:south:58 north:rival-f:60 south:rival-b:60 central:rival-f:75 central:rival-b:75 rival-f:rival:59 rival-b:rival:60',{kind:'commit',sites:['small','big'],scoreGoal:78,minGarrison:10,siteGoals:{small:30,big:48}});
export const maps=[reflectionA,reflectionB,sealA,sealB],engine=m=>m.id===sealB.id?dual:base;
export function proof(m,s){const b=engine(m),r=b.endReport(s),p=m.player,v=b.view(s),n=id=>v.nodes.find(n=>n.id===id),ev=r.events;if(r.result?.winner!==p||!r.conserved)return{pass:false};
if(m.id===reflectionA.id){const re=ev.find(e=>e.kind==='reconnected'&&e.owner===p&&e.node==='vault');return{pass:r.result.reason==='commit'&&!!re&&r.by[p].objectiveWithdrawn===68,re:re?.tick,route:ev.filter(e=>e.kind==='capture'&&e.to===p&&e.tick===re?.tick).map(e=>e.node)}}
if(m.id===reflectionB.id){const pt=ev.filter(e=>e.kind==='circuit-point'&&e.owner===p);return{pass:r.result.reason==='circuit'&&['middle','mirror-a','mirror-b'].every(id=>pt.some(e=>e.node===id)),first:pt[0]?.node}}
if(m.id===sealA.id){const t=b.init(m,s.config),arr=[];for(const c of s.commands.filter(c=>c.origin==='player')){b.step(t,c.tick-t.tick);if(c.type==='transfer'){const q=b.quoteTransfer(t,c.owner,c.source,c.target,c.pct);for(const x of q.transfers??[])if([['upper','north'],['lower','south']].some(([a,z])=>x.source===a&&x.target===z)&&b.edgePreview(t,x.source,x.target)?.window?.fast)arr.push({target:x.target,tick:x.arrivalTick,paid:x.count})}if(!b.submit(t,c).ok)return{pass:false}}b.step(t,s.tick-t.tick);const caps=arr.filter(x=>ev.some(e=>e.tick===x.tick&&e.kind==='capture'&&e.to===p&&e.node===x.target));return{pass:r.result.reason==='commit'&&r.by[p].objectiveWithdrawn===58&&caps.length>0&&b.serialize(t)===b.serialize(s),caps}}
if(m.id===sealB.id)return{pass:r.result.reason==='commit'&&r.objective.siteScores[p].small===30&&r.objective.siteScores[p].big===48&&n('anchor').owner===p&&n('anchor').connected,paid:r.objective.siteScores[p],first:ev.find(e=>e.kind==='commit'&&e.owner===p)?.node};
return{pass:false};
}
for(const m of maps)engine(m).init(m);




