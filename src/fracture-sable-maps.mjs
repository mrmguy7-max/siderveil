// Theatre II: Sable Current. Authored data only. No campaign state, renderer or interpreter changes.
const T='teal',C='copper';
const BASE='siderveil-expedition-front-1', SEQ='siderveil-expedition-split-sequence-1', DUAL='siderveil-expedition-dual-micro-1', SIEGE='siderveil-expedition-siege-relief-1';
const N=(id,type,x,y,owner,units,label)=>({id,type,x,y,owner,units,label});
const E=(from,to,ticks,window)=>({id:[from,to].sort().join('-'),from,to,ticks,...(window?{window}:{})});
const W=(offset=0,period=200,fastDuration=52,fastTicks=28)=>({period,fastDuration,fastTicks,offset});
const hold=(nodes,ticks)=>({kind:'hold',nodes,ticks});
const circuit=(nodes,scoreGoal)=>({kind:'circuit',nodes,scoreGoal,periodTicks:20});
const commit=(a,b,qa,qb,minGarrison=10)=>({kind:'commit',sites:[a,b],scoreGoal:qa+qb,minGarrison,siteGoals:{[a]:qa,[b]:qb}});
const sequence=(a,b)=>({kind:'sequence',stages:[a,b]});
const R=(a,b,c)=>({copper:[a,b,c]}),P=(doctrine,policy)=>({doctrine,policy});
const timed=R(P('echo-root','cut'),P('expansion','expansion'),P('logistics','defensive'));
const supply=R(P('logistics','defensive'),P('open-crucible','expansion'),P('deep-anchor','cut'));
const anchorR=R(P('fortification','defensive'),P('expansion','expansion'),P('echo-root','cut'));
const paidR=R(P('deep-anchor','defensive'),P('expansion','expansion'),P('open-crucible','cut'));
const labels={},layouts={};
function layout(nodes,override={}){
 return {landscape:override.landscape??Object.fromEntries(nodes.map(n=>[n.id,[n.x,n.y]])),portrait:override.portrait??Object.fromEntries(nodes.map(n=>[n.id,[1000-n.y,n.x]]))};
}
function entry(id,title,nodes,edges,objective,rules,rivals,variant='default',extra={},override={}){
 const map={id,title,player:T,factions:[T,C],nodes:nodes.map(({label,...n})=>n),edges,objective,...extra};
 const names=Object.fromEntries(nodes.map(n=>[n.id,n.label])),lay=layout(nodes,override);
 labels[id]=names;layouts[id]=lay;
 return {id:variant,map,rules,rivalPackages:rivals,labels:names,layout:lay};
}
function front(id,title,entries,brief){return {id,title,revision:1,entries,brief,sector:'null-meridian',labels:Object.fromEntries(entries.map(e=>[e.map.id,e.labels])),layouts:Object.fromEntries(entries.map(e=>[e.map.id,e.layout]))}}
function shift(nodes,changes){return nodes.map(n=>({...n,...(changes[n.id]??{})}));}
const drop=(edges,...ids)=>edges.filter(e=>!ids.includes(e.id));

// 1. Arrival choices are real route changes. Anchor has sheltered back arc; Passage gains
// the exposed short window, not extra army. Both can choose to wait or move via safe path.
const hand=[
 N('home','core',100,380,T,35,'Dawn Current Core'),N('rhome','core',930,665,C,35,'Sable Rival Core'),
 N('lamp','forge',258,245,T,21,'Dawn Lamp Forge'),N('rlamp','forge',745,815,C,15,'Rival Lamp Forge'),
 N('pier','vault',142,810,T,8,'Sheltered Pier Vault'),N('rpier','vault',820,160,C,8,'Rival Pier Vault'),
 N('reef','bastion',335,610,null,17,'Sheltered Reef Bastion'),N('rreef','bastion',698,420,null,17,'Cross-current Bastion'),
 N('split','relay',480,160,null,21,'Upper Slip Relay'),N('wash','relay',530,815,null,21,'Lower Ebb Relay'),
 N('mid','relay',480,495,null,13,'Current Junction Relay'),N('rbank','forge',730,95,null,11,'Upper Sable Forge'),
 N('lbank','forge',332,955,T,8,'Lower Sable Forge')];
const he=[E('home','lamp',62),E('home','pier',94),E('home','reef',82),E('lamp','split',112,W(0)),E('lamp','mid',80),E('lamp','reef',68),E('pier','reef',74),E('pier','lbank',69),E('lbank','wash',107,W(95)),E('reef','wash',91),E('reef','mid',78),E('mid','split',82),E('mid','wash',87),E('mid','rreef',72),E('rhome','rlamp',60),E('rhome','rpier',90),E('rhome','rreef',80),E('rlamp','wash',110,W(0)),E('rlamp','rreef',72),E('rpier','rbank',68),E('rbank','split',108,W(95)),E('rpier','rreef',78),E('rreef','split',90)];
const ha=drop(he,'lamp-split').concat(E('lamp','split',102),E('reef','split',96),E('pier','wash',118));
const hp=drop(he,'home-reef').concat(E('home','split',151,W(42,230,58,39)),E('pier','wash',130,W(0,220,60,36)));
const har=drop(ha,'lamp-reef').concat(E('pier','mid',103,W(0,200,50,33)));
const hpr=drop(hp,'lamp-mid').concat(E('lamp','reef',68)).filter((e,i,a)=>a.findIndex(x=>x.id===e.id)===i).concat(E('lamp','wash',152,W(99,230,58,45)));
const hobj=circuit(['split','wash'],54), opening1=front('sable-opening-1','Where the Current Parts',[
 entry('sable-opening-1','Where the Current Parts',hand,he,hobj,BASE,timed),
 entry('sable-opening-1-anchor','Where the Current Parts: Anchor Arrival',hand,ha,hobj,BASE,timed,'anchor'),
 entry('sable-opening-1-passage','Where the Current Parts: Passage Arrival',hand,hp,hobj,BASE,timed,'passage'),
 entry('sable-opening-1-anchor-rechart','Where the Current Parts: Anchor Rechart',shift(hand,{pier:{x:170,y:775}}),har,hobj,BASE,timed,'anchor-rechart'),
 entry('sable-open1-passage-rechart','Where the Current Parts: Passage Rechart',shift(hand,{lamp:{x:278,y:220}}),hpr,hobj,BASE,timed,'passage-rechart')
], 'Earn connected Circuit score on the Upper Slip and Lower Ebb Relays. Earlier Anchor mark arrives behind the Reef through a steady approach; Passage reaches the exposed opening through a short true fast window. Rechart changes access, never deployed strength.');

// 2. Supply east and west separated current relays, then pay two actual Vaults.
// Two neutral banks produce reinforcement, but the shorter upper approach risks a rival counterattack
// and the lower route is protected by a Bastion. No mandatory timing waiting-only win.
const ribs=[
 N('home','core',75,350,T,31,'Dawn Core'),N('root','core',135,840,T,13,'Mooring Root'),
 N('forge','forge',258,180,T,20,'Lamp Forge'),N('cut','relay',440,790,T,8,'Severed Buoy'),
 N('bank','forge',300,660,null,8,'South Bank Forge'),N('north','relay',525,180,null,21,'Indigo Relay'),
 N('wall','bastion',395,485,null,18,'Undertow Bastion'),N('mid','relay',565,515,null,14,'Current Relay'),
 N('vaulta','vault',635,90,null,18,'Upper Sable Vault'),N('vaultb','vault',675,865,null,25,'Lower Sable Vault'),
 N('rhome','core',910,575,C,31,'Rival Core'),N('rroot','core',850,100,C,13,'Rival Mooring'),
 N('rforge','forge',760,340,C,20,'Rival Lamp Forge'),N('rbuoy','relay',790,725,C,8,'Rival Buoy'),
 N('rbastion','bastion',865,920,null,14,'Deep Current Bastion'),N('gate','relay',555,930,null,14,'Ebb Gate Relay')
];
const re=[E('home','forge',61),E('home','root',110),E('home','bank',93),E('root','bank',65),E('forge','north',106,W(0,220,60,31)),E('forge','wall',79),E('bank','cut',72),E('bank','wall',76),E('cut','mid',91),E('cut','gate',67),E('wall','north',89),E('wall','mid',76),E('north','vaulta',108,W(105,220,60,31)),E('north','mid',83),E('mid','vaulta',97),E('mid','gate',105),E('gate','vaultb',100,W(0,220,60,31)),E('cut','vaultb',110),E('rhome','rforge',62),E('rhome','rbuoy',71),E('rhome','rroot',115),E('rroot','rforge',92),E('rforge','north',103,W(105,220,60,32)),E('rforge','vaulta',93),E('rforge','mid',84),E('rbuoy','gate',85),E('rbuoy','rbastion',61),E('rbastion','vaultb',77),E('rbuoy','vaultb',102)];
const opening2=front('sable-opening-2','Moorings in the Dark',[entry('sable-opening-2','Moorings in the Dark',ribs,re,sequence(circuit(['north','cut','mid'],78),commit('vaulta','vaultb',38,56,10)),SEQ,supply)], 'Reconnect the severed buoy to the live Circuit, contest Indigo/Current relays, then make distinct real deposits at the Upper and Lower Vaults. Phase-offset shortcuts compete with steadier paths; the lower Bastion protects a longer supply choice.');

// 3. The local depot is valuable yet must not itself grant an idle victory.
// New claim neutral beacon and maintain own shelter; opposing force has two ways to break supply.
const an=[
 N('home','core',75,520,T,37,'Dawn Core'),N('forge','forge',245,245,T,14,'Anchor Forge'),
 N('depot','vault',265,800,T,13,'Sheltered Depot Vault'),N('beacon','relay',515,715,null,17,'Shelter Beacon Relay'),
 N('wall','bastion',425,390,null,19,'Shelter Wall Bastion'),N('north','relay',490,90,null,13,'North Current Relay'),
 N('rhome','core',925,425,C,37,'Rival Core'),N('rforge','forge',765,270,C,14,'Rival Forge'),
 N('rdepot','vault',805,810,C,13,'Rival Supply Depot'),N('cut','bastion',652,540,null,19,'Cutwater Bastion'),
 N('spur','forge',320,925,null,10,'Mooring Spur Forge'),N('rspur','forge',670,95,null,10,'Rival Spur Forge')
];
const ae=[E('home','forge',62),E('home','depot',73),E('forge','wall',83),E('forge','north',94,W(0)),E('depot','beacon',78),E('depot','spur',65),E('spur','beacon',76),E('wall','beacon',80),E('wall','north',88),E('wall','cut',80),E('beacon','cut',91),E('rhome','rforge',61),E('rhome','rdepot',75),E('rforge','cut',84),E('rforge','rspur',69),E('rspur','north',93,W(95)),E('rdepot','cut',80),E('rdepot','beacon',116,W(95))];
const ae2=drop(ae,'forge-north').concat(E('depot','wall',108,W(55,230,65,39)),E('forge','beacon',116));
const anchor1=front('sable-anchor-1','The Sheltered Mooring',[
 entry('sable-anchor-1','The Sheltered Mooring',an,ae,hold(['depot','beacon'],320),BASE,anchorR),
 entry('sable-anchor-1-alt','The Sheltered Mooring: Rechart',shift(an,{depot:{x:225,y:830},wall:{x:410,y:420}}),ae2,hold(['depot','beacon'],320),BASE,anchorR,'rechart')
], 'Defend the sheltered Depot while winning the neutral Beacon. Rival can cut the wall or race the current to the Beacon; Rechart opens a lower timed support connection but sacrifices the upper Forge fast lane.');

// 4. An exposed market invites opposing priorities: pay a nearby service Vault while keeping
// enough garrison, or race the far Market during the fast crossing. Both independently required.
const pm=[
 N('home','core',90,370,T,38,'Dawn Core'),N('rhome','core',900,650,C,38,'Rival Core'),
 N('forge','forge',265,200,T,19,'Dawn Exchange Forge'),N('rforge','forge',745,800,C,14,'Rival Exchange Forge'),
 N('dock','vault',180,785,T,15,'Dawn Transit Dock'),N('rdock','vault',820,195,C,12,'Rival Transit Dock'),
 N('market','vault',560,235,null,18,'Exposed Market Vault'),N('service','vault',420,805,null,13,'Service Toll Vault'),
 N('channel','relay',355,480,null,11,'Channel Relay'),N('rchannel','relay',680,518,null,12,'Rival Channel Relay'),
 N('wall','bastion',515,500,null,18,'Exchange Bastion'),N('spur','forge',315,940,null,11,'Low Reserve Forge'),
 N('rspur','forge',700,75,null,11,'High Reserve Forge')
];
const pe=[E('home','forge',62),E('home','dock',95),E('home','channel',71),E('forge','market',115,W(0,230,58,30)),E('forge','channel',68),E('dock','service',75),E('dock','spur',64),E('spur','service',65),E('channel','service',88),E('channel','wall',77),E('wall','market',79),E('wall','service',84),E('wall','rchannel',77),E('rhome','rforge',64),E('rhome','rdock',93),E('rhome','rchannel',74),E('rforge','service',112,W(115,230,58,30)),E('rforge','rchannel',66),E('rdock','market',75),E('rdock','rspur',66),E('rspur','market',65),E('rchannel','market',91)];
const peAlt=drop(pe,'forge-market').concat(E('dock','market',150,W(65,250,60,44)),E('channel','dock',78));
const passage1=front('sable-passage-1','The Market on the Ebb',[
 entry('sable-passage-1','The Market on the Ebb',pm,pe,commit('service','market',32,52,10),DUAL,paidR),
 entry('sable-passage-1-alt','The Market on the Ebb: Rechart',shift(pm,{dock:{x:195,y:760},channel:{x:350,y:490}}),peAlt,commit('service','market',32,52,10),DUAL,paidR,'rechart')
], 'Secure two distinct Vaults and pay a lighter Service toll and larger exposed Market toll, preserving garrison. Rechart keeps the Service route, exchanges Forge-to-Market window for the longer Dock-to-Market window and adds Channel support, making reserve allocation a different decision. Both tolls remain mandatory.');


export {labels,layouts};




// 5. Extra opener is a single contested toll: two independent feeder roads and competing reinforcement,
// not another paired Vault race. Preserve reserves behind one shared Market.
const toll=[
 N('home','core',90,700,T,39,'Dawn Core'),N('rhome','core',900,255,C,36,'Sable Rival Core'),
 N('forge','forge',260,625,T,18,'Dawn Current Forge'),N('rforge','forge',750,395,C,15,'Rival Current Forge'),
 N('depot','vault',125,185,T,12,'Windward Depot'),N('rdepot','vault',855,810,C,9,'Rival Leeward Depot'),
 N('west','relay',300,220,null,12,'Windward Relay'),N('east','relay',710,785,null,12,'Leeward Relay'),
 N('toll','vault',535,495,null,23,'Single Concord Toll Vault'),N('barrier','bastion',490,190,null,20,'Windward Barrier'),
 N('rbarrier','bastion',560,825,null,20,'Leeward Barrier'),N('spur','forge',265,930,null,10,'Dawn Reserve Forge'),
 N('rspur','forge',730,80,null,10,'Rival Reserve Forge'),N('cut','relay',440,685,null,13,'Cross Current Relay')];
const te=[E('home','forge',64),E('home','depot',108),E('home','spur',70),E('forge','cut',72),E('forge','west',88),E('depot','west',65),E('west','barrier',80),E('barrier','toll',108,W(0,240,62,34)),E('cut','toll',85),E('spur','cut',86),E('cut','rbarrier',91),E('rbarrier','toll',112,W(120,240,62,35)),E('rhome','rforge',63),E('rhome','rdepot',110),E('rhome','rspur',77),E('rforge','toll',96),E('rforge','east',89),E('rdepot','east',66),E('east','rbarrier',80),E('rspur','barrier',86),E('barrier','rforge',95),E('rbarrier','rforge',90)];
const opening3=front('sable-opening-3','The Concord Toll',[entry('sable-opening-3','The Concord Toll',toll,te,{kind:'commit',sites:['toll'],scoreGoal:74,minGarrison:12},BASE,paidR)],'A single central Concord Toll must be paid while retaining a defender garrison. Choose sustained safe Cut Relay reinforcements, or race opposing timed barriers. Enemy can seize the same toll; unlike the paired Market, every commitment is concentrated in one threatened site.');

// 6. Anchor route repairs two severed moorings, then opens shared passages to enemy roots.
// Different two-route pressure: lower timed lane and upper stable route; both first relief required.
const rean=[
 N('home','core',85,160,T,37,'Dawn Upper Root'),N('lowroot','core',120,825,T,22,'Dawn Lower Root'),
 N('forge','forge',255,125,T,29,'Mooring Forge'),N('depot','vault',260,830,T,28,'Lower Depot'),
 N('northpass','bastion',395,100,null,19,'Steady North Pass'),N('southpass','bastion',385,900,null,19,'Timed Lower Pass'),
 N('northclaim','relay',530,155,T,9,'Cut Upper Mooring'),N('southclaim','relay',550,865,T,9,'Cut Lower Mooring'),
 N('northreserve','forge',540,320,T,20,'Cut Upper Reserve Forge'),N('southreserve','vault',565,695,T,18,'Cut Lower Reserve Vault'),
 N('rhome','core',900,210,C,35,'Rival Upper Root'),N('rlowroot','core',930,755,C,23,'Rival Lower Root'),
 N('rforge','forge',770,385,C,16,'Rival Bank Forge'),N('rvault','vault',780,585,C,14,'Rival Bank Vault'),
 N('center','bastion',410,510,null,24,'Central Breakwater Bastion'),N('rrelay','relay',680,505,C,10,'Rival Current Relay'),
 N('rhigh','relay',720,85,null,13,'Rival Upper Beacon'),N('rlow','relay',765,925,null,13,'Rival Lower Beacon')];
const ra=[E('home','forge',64),E('home','lowroot',124),E('home','center',115),E('lowroot','depot',64),E('lowroot','center',110),E('forge','northpass',78),E('depot','southpass',104,W(40,220,60,33)),E('northpass','northclaim',72),E('southpass','southclaim',67),E('northclaim','northreserve',68),E('southclaim','southreserve',66),E('northreserve','rhigh',90),E('southreserve','rlow',91),E('northclaim','rhome',112),E('southclaim','rlowroot',113),E('forge','center',88),E('depot','center',92),E('center','rrelay',97),E('rhome','rforge',69),E('rhome','rlowroot',115),E('rhome','rhigh',72),E('rlowroot','rvault',69),E('rlowroot','rlow',80),E('rforge','rrelay',66),E('rvault','rrelay',67),E('rforge','rhigh',74),E('rvault','rlow',78),E('rrelay','northclaim',92),E('rrelay','southclaim',104,W(150,240,58,31))];
const ar={kind:'relief',sites:['northclaim','southclaim'],roots:{teal:['rhome','rlowroot'],copper:['home','lowroot']}};
const anchor2=front('sable-anchor-2','The Twin Moorings',[entry('sable-anchor-2','The Twin Moorings',rean,ra,ar,SIEGE,supply,'default',{gateMode:'earned',gateEdges:['northclaim-rhome','rlowroot-southclaim']})],'Reconnect the upper and lower cut Moorings; the southern fast departure helps but is not mandatory. First real supplied relief opens two shared routes across the rival roots. Finish taking both original rival Cores, defend your restored reserves and retain first-relief signature.');

// 7. Passage route earns connected control of a narrow current marker, then sends independent
// payments into a rear protected depot and a remote timed vault. The rival reaches both from another axis.
const adv=[
 N('home','core',90,770,T,38,'Dawn Low Core'),N('root','core',105,160,T,15,'Dawn Spare Root'),
 N('forge','forge',275,790,T,20,'Dawn Reserve Forge'),N('spur','forge',265,115,T,12,'Upper Lamp Forge'),
 N('ground','relay',345,520,T,8,'Grounding Relay'),N('cut','relay',470,120,null,18,'Exposed Current Relay'),
 N('south','relay',500,855,null,19,'South Ebb Relay'),N('mid','bastion',510,485,null,22,'Shunt Bastion'),
 N('safe','vault',320,330,null,14,'Service Depot Vault'),N('remote','vault',690,555,null,25,'Remote Passage Vault'),
 N('rhome','core',925,170,C,35,'Rival High Core'),N('rroot','core',905,870,C,15,'Rival Spare Root'),
 N('rforge','forge',760,120,C,17,'Rival Upper Forge'),N('rlow','forge',785,875,C,12,'Rival Lower Forge'),
 N('rground','relay',790,390,C,8,'Rival Grounding Relay'),N('wall','bastion',700,275,null,17,'Outer Shunt Bastion'),
 N('pool','vault',680,920,null,12,'Remote Reserve Vault')];
const ad=[E('home','forge',63),E('home','root',126),E('root','spur',64),E('root','safe',76),E('forge','south',106,W(0,230,58,32)),E('forge','ground',88),E('spur','cut',100,W(115,230,58,31)),E('spur','safe',73),E('ground','safe',69),E('ground','mid',73),E('safe','cut',90),E('safe','mid',82),E('cut','mid',91),E('south','mid',91),E('south','pool',97),E('mid','remote',113,W(30,250,61,34)),E('pool','remote',87),E('rhome','rforge',62),E('rhome','rroot',124),E('rhome','rground',78),E('rroot','rlow',65),E('rforge','cut',112,W(0,230,58,32)),E('rforge','wall',74),E('rground','wall',65),E('wall','mid',85),E('rground','remote',75),E('rlow','pool',69),E('rlow','south',112,W(115,230,58,31)),E('pool','rroot',74)];
const passage2=front('sable-passage-2','The Far Shunt',[entry('sable-passage-2','The Far Shunt',adv,ad,sequence(circuit(['cut','south'],72),commit('safe','remote',34,57,10)),SEQ,supply)],'Connected Exposed Current and South Ebb Relay score unlocks payment. Service Depot remains on your side while the Remote Passage Vault is beyond a timed Shunt or a steady lower Reserve route. The rival can close either supply line.');

// 8. A split bridge: branch entry changes which neutral approach is safe, not the starting army.
const bridge=[
 N('home','core',90,340,T,39,'Dawn Core'),N('rhome','core',925,670,C,36,'Rival Core'),
 N('forge','forge',260,290,T,23,'Anchor Forge'),N('rforge','forge',750,710,C,15,'Rival Forge'),
 N('depot','vault',155,820,T,17,'Dawn Depot'),N('rdepot','vault',840,155,C,10,'Rival Depot'),
 N('upper','relay',465,145,null,20,'High Bridge Relay'),N('lower','relay',520,845,null,19,'Low Bridge Relay'),
 N('mid','bastion',535,475,null,23,'Central Ferryman Bastion'),N('left','relay',300,590,null,12,'Dawn Junction Relay'),
 N('right','relay',730,395,null,13,'Rival Junction Relay'),N('bank','forge',300,930,T,10,'Dawn Bank Forge'),
 N('rbank','forge',695,60,null,10,'Rival Bank Forge')];
const be=[E('home','forge',65),E('home','depot',106),E('home','left',82),E('forge','upper',109,W(0,220,55,31)),E('forge','mid',90),E('forge','left',69),E('depot','bank',66),E('bank','lower',106,W(110,220,55,31)),E('depot','left',75),E('left','lower',88),E('left','mid',81),E('mid','upper',86),E('mid','lower',88),E('mid','right',80),E('rhome','rforge',64),E('rhome','rdepot',105),E('rhome','right',79),E('rforge','lower',109,W(0,220,55,31)),E('rforge','mid',92),E('rforge','right',70),E('rdepot','rbank',66),E('rbank','upper',108,W(110,220,55,32)),E('rdepot','right',74),E('right','upper',90)];
const ba=drop(be,'forge-upper').concat(E('forge','upper',104),E('depot','lower',114));
const bp=drop(be,'home-left').concat(E('home','upper',146,W(70,240,60,40)),E('depot','lower',125,W(0,220,52,31)));
const bar=drop(ba,'forge-left').concat(E('depot','mid',110,W(50,240,60,39)));
const bpr=drop(bp,'bank-lower').concat(E('bank','lower',130),E('depot','mid',105,W(125,250,60,45)));
const bo=hold(['upper','lower'],340);
const climax1=front('sable-climax-1','The Ferryman’s Divide',[
 entry('sable-climax-1','The Ferryman’s Divide',bridge,be,bo,BASE,timed),
 entry('sable-climax1-anchor','The Ferryman’s Divide: Anchor',bridge,ba,bo,BASE,timed,'anchor'),
 entry('sable-climax1-passage','The Ferryman’s Divide: Passage',bridge,bp,bo,BASE,timed,'passage'),
 entry('sable-climax1-anchor-rechart','The Ferryman’s Divide: Anchor Rechart',shift(bridge,{depot:{x:190,y:790}}),bar,bo,BASE,timed,'anchor-rechart'),
 entry('sable-climax1-passage-rechart','The Ferryman’s Divide: Passage Rechart',shift(bridge,{forge:{x:270,y:310}}),bpr,bo,BASE,timed,'passage-rechart')
],'Maintain simultaneous control of High and Low Bridge Relays. Anchor takes the sheltered steady approach; Passage has exposed rapid windows. Rechart offers a different cross-bridge reinforcement approach without changing force. Either bank can counterattack the other.');

// 9. Distinct parallel Circuits then unequal Vaults on opposite banks, both real payments.
const shores=[
 N('home','core',85,485,T,32,'Dawn Core'),N('root','core',140,110,T,10,'Dawn Upper Root'),
 N('forge','forge',265,605,T,26,'Dawn Lower Forge'),N('upforge','forge',300,165,T,20,'Dawn Upper Forge'),
 N('lower','relay',445,800,null,21,'Lower River Relay'),N('upper','relay',445,220,null,22,'Upper River Relay'),
 N('middle','relay',465,510,null,18,'Midstream Relay'),N('barrier','bastion',590,515,null,23,'Midstream Breakwater'),
 N('southvault','vault',645,915,null,24,'Leeward Vault'),N('northvault','vault',650,80,null,22,'Windward Vault'),
 N('rhome','core',930,495,C,35,'Rival Core'),N('rroot','core',850,870,C,14,'Rival Lower Root'),
 N('rforge','forge',765,345,C,19,'Rival Upper Forge'),N('rdown','forge',755,830,C,10,'Rival Lower Forge'),
 N('dock','vault',270,905,T,8,'Dawn Outer Dock'),N('rdock','vault',790,105,null,12,'Rival Outer Dock'),
 N('southguard','bastion',600,735,null,15,'Leeward Guard'),N('northguard','bastion',600,265,null,15,'Windward Guard')
];
const se=[E('home','root',101),E('home','forge',65),E('root','upforge',64),E('home','middle',101),E('forge','dock',74),E('forge','lower',104,W(0,220,55,29)),E('upforge','upper',104,W(110,220,55,30)),E('upforge','middle',96),E('upforge','northguard',110),E('dock','lower',75),E('dock','southguard',105),E('middle','upper',79),E('middle','lower',81),E('middle','barrier',76),E('upper','northguard',73),E('lower','southguard',70),E('northguard','northvault',65),E('southguard','southvault',65),E('barrier','northguard',81),E('barrier','southguard',81),E('rhome','rforge',63),E('rhome','rroot',104),E('rroot','rdown',65),E('rforge','rdock',70),E('rforge','upper',106,W(0,220,55,31)),E('rforge','barrier',91),E('rdock','northvault',68),E('rdown','lower',108,W(110,220,55,30)),E('rdown','southguard',84),E('rdown','southvault',88),E('rhome','barrier',105)];
const climax2=front('sable-climax-2','The Opposed Banks',[entry('sable-climax-2','The Opposed Banks',shores,se,sequence(circuit(['upper','middle','lower'],100),commit('northvault','southvault',42,60,12)),SEQ,supply)],'Fight independently for supplied Upper, Midstream and Lower River score. Once earned, finance the sheltered Windward and more exposed Leeward Vaults, with distinct guards and opposing bank supply. One captured Relay or one paid Vault cannot finish both phases.');

// 10. Relief race on genuinely neutral claims; separate roots and alternate true fast/normal
// departures. Once both claims supplied, shared crossings lead to two original opposing roots.
const final=[
 N('home','core',75,475,T,39,'Dawn Central Root'),N('root','core',110,90,T,21,'Dawn Upper Root'),
 N('forge','forge',240,740,T,35,'Dawn Lower Forge'),N('depot','vault',260,190,T,32,'Dawn High Depot'),
 N('up','relay',475,145,null,18,'Upper Neutral Claim Relay'),N('down','relay',465,855,null,18,'Lower Neutral Claim Relay'),
 N('guard','bastion',350,430,null,18,'Dawn Breakwater Bastion'),N('rguard','bastion',650,540,null,18,'Rival Breakwater Bastion'),
 N('upforge','forge',590,55,null,14,'Cross-current Reserve Forge'),N('downvault','vault',610,940,null,14,'Cross-current Reserve Vault'),
 N('rhome','core',930,530,C,36,'Rival Central Root'),N('rroot','core',890,930,C,20,'Rival Low Root'),
 N('rforge','forge',765,270,C,24,'Rival High Forge'),N('rvault','vault',760,815,C,23,'Rival Low Depot'),
 N('pivot','relay',285,570,T,15,'Dawn Pivot Relay'),N('rpivot','relay',715,435,C,10,'Rival Pivot Relay'),
 N('mid','forge',505,510,null,13,'Eddy Forge'),N('high','vault',310,65,null,9,'Dawn High Shelter Vault')];
const fe=[E('home','root',106),E('home','forge',80),E('home','pivot',66),E('root','depot',65),E('root','high',69),E('depot','up',108,W(0,230,60,31)),E('depot','guard',82),E('high','up',89),E('forge','down',82,W(115,230,60,31)),E('forge','pivot',68),E('pivot','guard',72),E('pivot','down',82),E('guard','mid',78),E('guard','up',95),E('mid','rguard',78),E('mid','up',94),E('mid','down',94),E('up','upforge',71),E('down','downvault',70),E('up','rhome',117,W(40,240,62,34)),E('down','rroot',110,W(160,240,62,34)),E('rhome','rroot',106),E('rhome','rforge',77),E('rhome','rpivot',65),E('rroot','rvault',65),E('rforge','up',110,W(115,230,60,32)),E('rvault','down',110,W(0,230,60,32)),E('rforge','rpivot',66),E('rvault','rguard',82),E('rpivot','rguard',72),E('rpivot','up',92),E('rguard','down',95),E('upforge','rforge',85),E('downvault','rvault',82)];
const fo={kind:'relief',sites:['up','down'],roots:{teal:['rhome','rroot'],copper:['home','root']}};
const climax3=front('sable-climax-3','The Tide Turns',[entry('sable-climax-3','The Tide Turns',final,fe,fo,SIEGE,supply,'default',{gateMode:'earned',gateEdges:['rhome-up','down-rroot']})],'Race two genuinely neutral claims on alternating tide windows; first supplied dual relief opens shared reserve crossings, then fight for both actual original rival roots. Timed gates change departure opportunity, not the victory clock.');

// Retain distinct authored portrait projection. Narrow landscape needs three separated physical lanes.
anchor2.entries[0].layout.landscape={
 home:[55,70],forge:[220,80],northpass:[375,70],northclaim:[525,80],rhigh:[720,60],rhome:[950,80],
 center:[130,505],northreserve:[300,495],southreserve:[475,510],rrelay:[640,500],rforge:[800,505],rvault:[950,500],
 lowroot:[55,925],depot:[220,900],southpass:[375,925],southclaim:[525,890],rlow:[720,925],rlowroot:[950,900]
};
export const FRONTS=[opening1,opening2,opening3,anchor1,anchor2,passage1,passage2,climax1,climax2,climax3];





