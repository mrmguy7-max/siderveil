import {init,view} from './src/expedition-dual-battle.mjs';
const who={P:'teal',R:'copper',W:'violet',N:null}, role={C:'core',B:'bastion',R:'relay',F:'forge',V:'vault'};
const win={period:240,fastDuration:80,offset:35,fastTicks:25};
const circuit=(nodes,scoreGoal)=>({kind:'circuit',nodes,scoreGoal,periodTicks:20});
const vault=(sites,scoreGoal,minGarrison,siteGoals)=>({kind:'commit',sites,scoreGoal,minGarrison,...(siteGoals?{siteGoals}:{})});
const hold=(nodes,secs)=>({kind:'hold',nodes,ticks:secs*20});
const d=(id,title,brief,data,links,objective,rivals=['copper'])=>{
 const nodes=data.trim().split(/\n/).map(line=>{const [id,type,x,y,owner,units]=line.trim().split(/ +/);return{id,type:role[type],x:+x,y:+y,owner:who[owner],units:+units}});
 const edges=links.trim().split(/ +/).map((cl,i)=>{const [from,to,t,gate]=cl.split(':');return{id:'edge-'+i,from,to,ticks:+t,...(gate?{window:win}:{})}});
 const map={id,title,nodes,edges,objective,player:'teal',factions:['teal',...rivals]};
 init(map);return {map,brief,portrait:Object.fromEntries(nodes.map(n=>[n.id,{x:n.y,y:n.x}]))};
};
export const scenarios=[
d('relay-judgment','Judgment of the Relay','Race for three signals. A short central transfer can double the score, but the outer forge can attack the supply route instead of contesting a well-defended mark.',`
home C 50 500 P 29
lower F 230 850 N 11
upper R 230 150 P 8
cross B 500 500 N 13
center R 500 850 N 11
knuckle F 770 150 N 11
far R 770 850 R 8
other C 950 500 R 24
`,'home:lower:64 home:upper:62 home:cross:90 upper:knuckle:80 upper:cross:66 lower:center:62 center:cross:56 center:far:70 cross:knuckle:62 knuckle:other:62 far:other:62',circuit(['upper','center','far'],80)),
d('drowned-signal','The Drowned Signal','Your drowned relay is yours but disconnected. Open the passing tide from its fringe or break the central barrier; cut the rival’s signal if its connected lead is too large.',`
home C 80 220 P 33
sand F 80 790 P 12
shoal R 300 790 N 10
bar B 350 220 R 8
drowned R 540 790 P 12
crown R 650 220 R 11
stair F 850 790 N 9
other C 950 220 R 23
`,'home:sand:52 home:bar:68 sand:shoal:54 shoal:drowned:100:t bar:drowned:76 bar:crown:54 drowned:stair:55 stair:other:73 crown:other:64',circuit(['drowned','crown'],72)),
d('copper-toll','Copper Toll','Split a real treasury: 22 at the exposed near Vault, 48 at the far Vault. Score the small site through the ridge or take the deep approach in time to fund the large site.',`
home C 70 190 P 32
bank F 70 800 P 14
ridge B 320 200 N 13
large V 720 800 N 12
small V 320 800 N 8
isthmus R 550 480 N 11
ferry F 760 200 R 10
other C 950 450 R 24
`,'home:bank:60 home:ridge:64 bank:small:60 small:large:107:t small:isthmus:64 ridge:isthmus:57 ridge:ferry:85 isthmus:ferry:63 isthmus:large:63 large:other:65 ferry:other:60',vault(['small','large'],70,6,{small:22,large:48})),
d('last-reserve','Last Reserve','Fortify one Vault before sinking reserves into it. Own it outright or develop a second resupply approach; a connected Vault with 16 stranded in its garrison still cannot pay.',`
home C 60 560 P 30
ore F 270 200 P 11
salt F 270 870 N 9
main R 480 550 P 9
reserve V 700 550 P 16
shelf B 720 200 R 9
hook R 720 870 N 7
other C 950 550 R 25
`,'home:ore:68 home:salt:66 home:main:77 ore:shelf:80 salt:hook:80 main:reserve:43 shelf:reserve:51 hook:reserve:49 shelf:other:61 hook:other:65',vault(['reserve'],62,16)),
d('crossing-writ','Crossing Writ','Two small crew cores, each by a different marked crossing. Keep both crossings through the same short hold; reinforce around the fork or use the middle to redraw which core supplies which side.',`
west C 40 190 P 24
south C 40 820 P 24
pier B 300 150 N 11
anchor R 300 850 N 10
fork F 300 500 P 10
arm B 620 150 R 7
keystone R 620 850 R 7
other C 940 500 R 29
`,'west:pier:61 west:fork:70 south:anchor:61 south:fork:70 pier:arm:58 anchor:keystone:60 fork:arm:69 fork:keystone:69 arm:other:68 keystone:other:68',hold(['pier','anchor'],12)),
d('three-claims','Three Claims','Two rivals already own one marked claim each. You can break one and roll around the ring or undermine both through the neutral center; a third side changes what can be left undefended.',`
home C 60 510 P 29
west F 260 150 P 9
south F 260 870 N 7
split B 500 510 N 11
top R 550 150 R 8
bottom R 550 870 W 8
other C 900 150 R 24
third C 900 870 W 24
`,'home:west:61 home:south:61 home:split:81 west:top:66 south:bottom:64 split:top:58 split:bottom:60 top:other:54 bottom:third:54 other:third:115:t',hold(['top','bottom'],12),['copper','violet']),

d('counterseal','Counterseal','Capture the rival command root and the seal, and hold both together. Hold the seal first to anchor support or divert reserves around the gate toward the root.',`
home C 60 490 P 32
anchor F 270 150 P 12
quay F 270 840 N 9
seal B 490 150 N 8
siding R 490 840 N 8
redoubt B 720 150 R 10
mill F 720 840 R 8
seat C 940 490 R 24
`,'home:anchor:52 home:quay:58 anchor:seal:58 quay:siding:62 seal:redoubt:54 siding:mill:96:t redoubt:seat:59 mill:seat:56 seal:siding:78',hold(['seal','seat'],12)),
d('market-pulse','Market Pulse','Break the rival relay’s supply line by taking its linking Forge before you win by signal. Take the timed market shortcut or contest the relay production line through the bend.',`
home C 50 480 P 30
garden F 240 150 P 10
wharf F 240 845 P 8
ours R 490 150 N 8
bend B 490 845 N 10
theirs R 710 150 R 10
market F 710 845 R 8
other C 950 490 R 23
`,'home:garden:60 home:wharf:69 garden:ours:62 wharf:bend:60 ours:theirs:84 ours:market:80 bend:market:92:t theirs:market:58 market:other:65',circuit(['ours','theirs'],64)),
d('commons-escrow','Commons Escrow','Choose one Treasury. The whole 55 must come from its own reserve: no mixing North and South. Retreat or realign before the first payment if the other route becomes safer.',`
home C 50 485 P 24
swing F 280 485 N 7
high R 265 150 P 8
low R 265 850 P 8
north V 600 150 R 16
south V 600 850 N 15
lock B 600 485 R 10
other C 950 485 R 26
`,'home:high:54 home:low:60 home:swing:55 swing:lock:74 high:north:64 low:south:65 north:lock:58 south:lock:58 north:other:84 south:other:76',vault(['north','south'],55,9)),
];

