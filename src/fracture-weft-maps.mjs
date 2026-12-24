// Authored Theatre I, Shattered Weft. Data only, independent battle/series adapters own rules.
// Coordinates are normalized landscape; portrait uses a separate authored transverse orientation.
const T='teal', C='copper', B='siderveil-expedition-front-1', S='siderveil-expedition-split-sequence-1', R='siderveil-fracture-redundant-1', G='siderveil-expedition-siege-relief-1';
const N=(id,type,x,y,owner,units,label)=>({id,type,x,y,owner,units,label});
const E=(from,to,ticks,window)=>({id:[from,to].sort().join('-'),from,to,ticks,...(window?{window}:{})});
const make=(id,title,nodes,edges,objective)=>({id,title,player:T,factions:[T,C],nodes:nodes.map(({label,...n})=>n),edges,objective});
const hold=(nodes,ticks)=>({kind:'hold',nodes,ticks});
const circuit=(nodes,scoreGoal)=>({kind:'circuit',nodes,scoreGoal,periodTicks:20});
const commit=(a,b,qa,qb,minGarrison=10)=>({kind:'commit',sites:[a,b],scoreGoal:qa+qb,minGarrison,siteGoals:{[a]:qa,[b]:qb}});
const seq=(a,b)=>({kind:'sequence',stages:[a,b]});
const pkg=(doctrine,policy)=>({doctrine,policy});
const rivalry=(a,b,c)=>({copper:[a,b,c]});
const rivals1=rivalry(pkg('expansion','expansion'),pkg('fortification','defensive'),pkg('echo-root','cut'));
const rivals2=rivalry(pkg('logistics','defensive'),pkg('open-crucible','expansion'),pkg('deep-anchor','cut'));
const rivals3=rivalry(pkg('fortification','defensive'),pkg('expansion','expansion'),pkg('logistics','cut'));
const rivals4=rivalry(pkg('echo-root','cut'),pkg('expansion','expansion'),pkg('deep-anchor','defensive'));
const labels={},layouts={};
const flow=(nodes)=>({landscape:Object.fromEntries(nodes.map(n=>[n.id,[n.x,n.y]])),portrait:Object.fromEntries(nodes.map(n=>[n.id,[1000-n.y,n.x]]))});
function entry(id,title,nodes,edges,objective,rules,rivalPackages,variant='default',extra={}){
 const map={...make(id,title,nodes,edges,objective),...extra};
 const names=Object.fromEntries(nodes.map(n=>[n.id,n.label])); const layout=flow(nodes);
 labels[id]=names;layouts[id]=layout;
 return {id:variant,map,rules,rivalPackages,labels:names,layout};
}
function moved(nodes,changes){return nodes.map(n=>({...n,...(changes[n.id]??{})}));}
function front(id,title,entries,brief){return {id,title,revision:1,entries,brief,sector:'astral-foundry',labels:Object.fromEntries(entries.map(e=>[e.map.id,e.labels])),layouts:Object.fromEntries(entries.map(e=>[e.map.id,e.layout]))};}

// 1. A forward exposed relay competes with the twin neutral Forge approach.
// The near split is neutral, while the distant relay is initially ours: holding it alone cannot score.
const o1= [
 N('home','core',70,510,T,34,'Dawn Core'),N('reserve','vault',95,105,T,9,'Dawn Reserve'),
 N('far-relay','relay',415,875,T,9,'Distant Bead Relay'),
 N('near','forge',290,285,null,10,'Entry Forge'),N('split','forge',515,380,null,22,'Split Forge'),
 N('wall','bastion',575,710,null,19,'Rift Bastion'),N('bead','relay',315,655,null,10,'Weft Relay'),
 N('rhome','core',935,420,C,34,'Copper Core'),N('rreserve','vault',888,875,C,9,'Copper Reserve'),
 N('rnear','forge',735,275,null,11,'Cinder Forge'),N('rbead','relay',780,625,C,9,'Copper Bead Relay'),
 N('alcove','vault',485,110,null,13,'Silent Vault')
];
const e1=[E('home','near',80),E('home','bead',78),E('home','reserve',65),E('reserve','near',76),E('near','split',88),E('near','alcove',76),E('bead','near',68),E('bead','far-relay',95),E('bead','wall',100),E('far-relay','wall',77),E('split','wall',90),E('rhome','rnear',72),E('rhome','rbead',75),E('rhome','rreserve',90),E('rnear','split',82),E('rnear','alcove',90),E('rbead','wall',86),E('rbead','rreserve',72)];
const e1alt=e1.filter(e=>e.id!=='far-relay-wall').concat(E('far-relay','split',105),E('reserve','bead',84));
const o1alt=moved(o1,{'reserve':{x:110,y:160},'far-relay':{x:395,y:890},'bead':{x:292,y:620}});
const opening1=front('weft-opening-1','The Severed Bead',[
 entry('weft-opening-1','The Severed Bead',o1,e1,hold(['split','far-relay'],320),B,rivals1),
 entry('weft-opening-1-alt','The Severed Bead · Recharted',o1alt,e1alt,hold(['split','far-relay'],320),B,rivals1,'rechart')
], 'Secure Split Forge while defending the exposed Distant Bead. A relay alone cannot win. The recharted entry links the exposed relay directly to the contested Forge rather than the Bastion.');

// 2. Two-stage Circuit -> exact paid dual Vaults. Both teams must actually connect and capture.
const o2=[
 N('home','core',75,390,T,30,'Dawn Core'),N('spare','core',155,865,T,12,'Dawn Root'),
 N('northforge','forge',260,200,T,19,'Dawn Forge'),N('northlink','relay',410,95,null,17,'Needle Relay'),
 N('northlight','relay',555,255,null,23,'Crown Relay'),N('southforge','forge',305,785,null,8,'Spine Forge'),
 N('southlight','relay',480,745,T,8,'Cut Bead Relay'),N('cross','bastion',505,475,null,23,'Spine Bastion'),
 N('northvault','vault',655,135,null,22,'Crest Vault'),N('southvault','vault',670,870,null,26,'Deep Vault'),
 N('rhome','core',920,565,C,38,'Copper Core'),N('rspare','core',860,105,C,12,'Copper Root'),
 N('rforge','forge',755,350,C,11,'Copper Forge'),N('rlink','relay',765,720,C,8,'Copper Bead'),
 N('rwall','bastion',870,885,null,10,'Cinder Bastion'),N('southcut','relay',555,910,null,15,'Deep Link')
];
const e2=[E('home','northforge',69),E('home','spare',112),E('home','southforge',94),E('northforge','northlink',78),E('northlink','northlight',82),E('northlink','northvault',86),E('northforge','cross',90),E('spare','southforge',65),E('southforge','southlight',85),E('southforge','southcut',80),E('southlight','cross',88),E('southlight','southcut',72),E('southcut','southvault',80),E('northlight','cross',78),E('northlight','northvault',76),E('cross','rlink',89),E('rhome','rforge',70),E('rhome','rlink',68),E('rhome','rspare',108),E('rspare','rforge',100),E('rforge','northlight',88),E('rforge','northvault',70),E('rlink','southvault',78),E('rlink','southlight',95),E('rlink','rwall',55),E('rwall','southvault',75),E('cross','southcut',95)];
const opening2=front('weft-opening-2','Repair the Broken Spine',[
 entry('weft-opening-2','Repair the Broken Spine',o2,e2,seq(circuit(['northlight','southlight'],64),commit('northvault','southvault',38,54,10)),S,rivals2)
], 'Reconnect the isolated Cut Bead Relay or race the exposed Crown. After earning the connected Circuit, pay the distinct Crest and Deep Vault quotas; capture alone does not finish.');

// 3. A contested central Bastion with a separate exposed threshold and mismatched flanks.
const a1=[
 N('home','core',105,695,T,37,'Dawn Core'),N('rhome','core',915,285,C,37,'Copper Core'),
 N('forge','forge',270,530,T,10,'Anchor Forge'),N('rforge','forge',730,415,C,10,'Copper Forge'),
 N('threshold','relay',485,855,null,14,'Threshold Relay'),N('bastion','bastion',510,490,null,24,'Anchor Bastion'),
 N('step','relay',300,880,T,8,'Dawn Step'),N('rstep','relay',680,125,C,8,'Copper Step'),
 N('bridge','relay',475,180,null,16,'Shallow Relay'),N('vault','vault',175,155,null,13,'Drift Vault'),
 N('rvault','vault',835,745,null,15,'Copper Drift Vault'),N('sforge','forge',650,660,null,12,'Spur Forge')
];
const ae=[E('home','forge',64),E('home','step',65),E('home','vault',103),E('forge','bastion',89),E('forge','vault',78),E('forge','step',70),E('step','threshold',70),E('threshold','sforge',86),E('threshold','bastion',88),E('bastion','bridge',89),E('bastion','sforge',66),E('vault','bridge',88),E('rhome','rforge',66),E('rhome','rstep',78),E('rhome','rvault',92),E('rforge','bastion',82),E('rforge','sforge',68),E('rstep','bridge',66),E('rvault','sforge',81),E('sforge','rforge',70)];
// Avoid duplicate links, preserve connected equal-force geometry; rechart connects vault toward threshold, at expense of easy upper route.
const ae0=ae.filter((e,i)=>ae.findIndex(x=>x.id===e.id)===i);
const aeAlt=ae0.filter(e=>e.id!=='bridge-vault'&&e.id!=='forge-step').concat(E('vault','threshold',96),E('step','bastion',55));
const anchor1=front('weft-anchor-1','The Anchor Threshold',[
 entry('weft-anchor-1','The Anchor Threshold',a1,ae0,hold(['bastion'],320),B,rivals3),
 entry('weft-anchor-1-alt','The Anchor Threshold · Recharted',moved(a1,{'vault':{x:170,y:280},'threshold':{x:465,y:840}}),aeAlt,hold(['bastion'],320),B,rivals3,'rechart')
], 'The contested Bastion is the hold objective. The southern threshold opens a separate reinforcement path and the rival has a credible upper approach. Rechart opens an additional direct Step-to-Bastion approach and Vault-to-threshold route, but removes the upper bridge and Forge-Step reinforcement link.');

// 4. Two true windows are phase-offset: a fast crossing is a departure opportunity, not a teleport.
const p1=[
 N('home','core',70,285,T,38,'Dawn Core'),N('rhome','core',930,720,C,38,'Copper Core'),
 N('forge','forge',265,220,T,10,'Lamp Forge'),N('rforge','forge',760,810,C,10,'Cinder Forge'),
 N('low','relay',180,775,T,8,'Low Bead'),N('rhigh','relay',820,220,C,8,'High Bead'),
 N('west','vault',325,495,null,12,'West Vault'),N('east','vault',680,515,null,13,'East Vault'),
 N('shallow','relay',485,300,null,20,'Shallow Window Relay'),N('deep','relay',530,755,null,20,'Deep Window Relay'),
 N('wall','bastion',520,540,null,24,'Cut Bastion'),N('sforge','forge',355,915,null,9,'Drift Forge'),
 N('rspur','forge',675,85,null,10,'Upper Spur')
];
const w=(offset)=>({period:240,fastDuration:70,fastTicks:30,offset});
const pe=[E('home','forge',65),E('home','low',112),E('home','west',78),E('forge','shallow',110,w(0)),E('forge','west',75),E('low','sforge',72),E('low','west',80),E('sforge','deep',105,w(120)),E('west','wall',84),E('west','deep',89),E('shallow','wall',77),E('deep','wall',75),E('wall','east',82),E('rhome','rforge',68),E('rhome','rhigh',108),E('rhome','east',75),E('rforge','deep',110,w(0)),E('rforge','east',68),E('rhigh','rspur',66),E('rspur','shallow',105,w(120)),E('rhigh','east',77),E('east','shallow',86)];
const peAlt=pe.filter(e=>e.id!=='deep-west').concat(E('low','deep',108,w(120)));
const passage1=front('weft-passage-1','Through the Shallow Window',[
 entry('weft-passage-1','Through the Shallow Window',p1,pe,circuit(['shallow','deep'],56),B,rivals4),
 entry('weft-passage-1-alt','Through the Shallow Window · Recharted',moved(p1,{'low':{x:185,y:735},'west':{x:305,y:520}}),peAlt,circuit(['shallow','deep'],56),B,rivals4,'rechart')
], 'Two offset Relay lanes race through real fast windows. A timed departure may beat the direct safer route. Secure connected score, not simply a fast crossing.');

export {labels,layouts};

// 5. Two independent supplied flank paths into one marked Relay.
const a2=[
 N('home','core',65,480,T,49,'Dawn Core'),N('rhome','core',945,510,C,35,'Copper Core'),
 N('upper','forge',210,180,T,25,'North Forge'),N('lower','vault',190,825,T,20,'South Depot'),
 N('upperpass','relay',385,130,null,12,'Upper Anchor Relay'),N('lowerpass','relay',400,870,null,10,'Lower Anchor Relay'),
 N('hub','vault',518,510,null,15,'Braided Circuit Vault'),N('rupper','vault',790,185,C,10,'Copper North Depot'),
 N('rlower','forge',775,815,C,10,'Copper South Forge'),N('rupperpass','relay',645,165,null,17,'High Rival Relay'),
 N('rlowerpass','relay',663,850,null,15,'Low Rival Relay'),N('wall','bastion',315,515,null,14,'Dawn Cut Bastion'),
 N('rwall','forge',708,495,null,14,'Copper Cut Forge')];
const a2e=[E('home','upper',73),E('home','lower',79),E('home','wall',69),E('upper','upperpass',73),E('lower','lowerpass',78),E('wall','upperpass',87),E('wall','lowerpass',88),E('upperpass','hub',91),E('lowerpass','hub',95),E('rhome','rupper',75),E('rhome','rlower',77),E('rhome','rwall',74),E('rupper','rupperpass',78),E('rlower','rlowerpass',70),E('rwall','rupperpass',89),E('rwall','rlowerpass',88),E('rupperpass','hub',88),E('rlowerpass','hub',91),E('upperpass','rupperpass',84),E('lowerpass','rlowerpass',88)];
const anchor2=front('weft-anchor-2','A Circuit With Two Hearts',[entry('weft-anchor-2','A Circuit With Two Hearts',a2,a2e,seq(circuit(['upperpass','lowerpass','rupperpass','rlowerpass'],80),commit('lower','hub',34,56,10)),S,rivals3)],'Race the upper and lower flank Relays to finance connected score, then contribute to both South Depot and central Braided Vault; competing sides can cut the approaches or deny the central payment. No extra stat or automatic reward.');

// 6. Exposed relay score before financing the far independently defended Vault.
const p2=[
 N('home','core',85,155,T,39,'Dawn Core'),N('rhome','core',910,840,C,39,'Copper Core'),
 N('forge','forge',285,140,T,12,'Skiff Forge'),N('rforge','forge',735,860,C,12,'Rival Skiff Forge'),
 N('guard','bastion',120,525,T,9,'Dawn Guard'),N('rguard','bastion',870,475,C,9,'Copper Guard'),
 N('exposed','relay',505,120,null,22,'Exposed Chart Relay'),N('counter','relay',525,880,null,18,'Counter Relay'),
 N('nearvault','vault',315,465,null,14,'Service Vault'),N('remotevault','vault',705,545,null,26,'Remote Vault'),
 N('mid','relay',490,500,null,16,'Current Relay'),N('wall','bastion',705,245,null,17,'Far Wall'),
 N('lowforge','forge',310,845,null,11,'Keel Forge'),N('highforge','forge',850,125,null,11,'Rival Upper Forge')];
const p2e=[E('home','forge',65),E('home','guard',95),E('forge','exposed',95,w(0)),E('forge','nearvault',75),E('guard','nearvault',66),E('guard','lowforge',88),E('nearvault','mid',66),E('nearvault','lowforge',81),E('lowforge','counter',90,w(120)),E('counter','mid',90),E('exposed','mid',93),E('exposed','wall',80),E('wall','remotevault',81),E('mid','remotevault',90),E('counter','remotevault',89),E('rhome','rforge',64),E('rhome','rguard',96),E('rforge','counter',100,w(0)),E('rforge','remotevault',69),E('rguard','remotevault',65),E('rguard','highforge',86),E('highforge','wall',70),E('highforge','exposed',110,w(120)),E('wall','rguard',75)];
const passage2=front('weft-passage-2','The Chart and the Toll',[entry('weft-passage-2','The Chart and the Toll',p2,p2e,seq(circuit(['exposed','counter'],65),commit('nearvault','remotevault',28,66,11)),S,rivals2)],'Claim connected chart score from the exposed and counter relays before paying a light Service deposit and the much larger Remote toll. Rival can take the far Wall to deny your descent.');

// 7. Branch-conditioned approach to enemy Forge and its exposed Relay.
const c1=[
 N('home','core',90,600,T,36,'Dawn Core'),N('rhome','core',915,380,C,47,'Copper Core'),
 N('root','core',140,110,T,12,'Dawn Spare Root'),N('rroot','core',890,910,C,12,'Copper Spare Root'),
 N('forge','forge',300,435,T,11,'Dawn Forge'),N('rforge','forge',700,600,null,17,'Rival Junction Forge'),
 N('upper','relay',410,120,T,8,'Upper Weft Relay'),N('rlower','relay',640,870,C,8,'Copper Lower Relay'),
 N('wall','bastion',555,430,null,21,'Junction Bastion'),N('back','relay',790,180,null,16,'Exposed Junction Relay'),
 N('low','forge',360,850,null,12,'Worn Forge'),N('leftvault','vault',290,215,null,12,'Dawn Access Vault'),
 N('rightvault','vault',780,750,null,15,'Copper Access Vault'),N('mid','relay',560,720,null,15,'Lower Cut Relay')];
const c1e=[E('home','forge',64),E('home','root',111),E('home','low',85),E('root','leftvault',74),E('root','upper',74),E('forge','leftvault',68),E('forge','wall',84),E('forge','low',74),E('leftvault','upper',69),E('upper','back',104),E('upper','wall',86),E('low','mid',78),E('low','rforge',100),E('mid','wall',75),E('mid','rforge',88),E('mid','rlower',82),E('wall','rforge',77),E('wall','back',90),E('rhome','rforge',65),E('rhome','back',130),E('rhome','rroot',110),E('rroot','rlower',66),E('rroot','rightvault',68),E('rforge','back',85),E('rforge','rightvault',65),E('rlower','rightvault',63)];
const ca=c1e.filter(e=>e.id!=='forge-leftvault').concat(E('forge','back',108));
const cp=c1e.filter(e=>e.id!=='forge-step'&&e.id!=='low-mid').concat(E('leftvault','back',105));
const car=ca.filter(e=>e.id!=='forge-low').concat(E('home','wall',115));
const cpr=cp.filter(e=>e.id!=='home-low').concat(E('root','back',130));
const c1objective=hold(['rforge','back'],340);
const climax1=front('weft-climax-1','The Last Junction',[
 entry('weft-climax-1','The Last Junction',c1,c1e,c1objective,B,rivals1),
 entry('weft-climax-1-anchor','The Last Junction: Anchor',c1,ca,c1objective,B,rivals1,'anchor'),
 entry('weft-climax-1-passage','The Last Junction: Passage',c1,cp,c1objective,B,rivals1,'passage'),
 entry('weft-climax-1-anchor-rechart','The Last Junction: Anchor Rechart',moved(c1,{'home':{x:95,y:540}}),car,c1objective,B,rivals1,'anchor-rechart'),
 entry('weft-climax-1-passage-rechart','The Last Junction: Passage Rechart',moved(c1,{'root':{x:150,y:80}}),cpr,c1objective,B,rivals1,'passage-rechart')
], 'Take the rival Junction Forge and the exposed relay behind it. Anchor approaches through the central Bastion; Passage offers a longer upper route. Each can rechart one exposed arrival without adding force.');

// 8. Actual existing relief gate and opposing original roots.
const c2=[
 N('home','core',70,315,T,39,'Dawn Core'),N('southhome','core',125,820,T,18,'Dawn Lower Root'),
 N('repair','forge',256,180,T,31,'Repair Forge'),N('depot','vault',275,735,T,30,'Repair Depot'),
 N('northpass','bastion',385,150,null,19,'North Crossing'),N('southpass','bastion',405,850,null,19,'South Crossing'),
 N('northclaim','relay',540,100,T,9,'Cut North Claim'),N('southclaim','relay',540,900,T,9,'Cut South Claim'),N('northreserve','forge',590,250,T,24,'Cut North Reserve Forge'),N('southreserve','vault',595,740,T,22,'Cut South Reserve Vault'),
 N('rhome','core',940,685,C,37,'Copper Core'),N('rroot','core',920,180,C,14,'Copper Upper Root'),
 N('rforge','forge',705,745,C,11,'Copper Forge'),N('rvault','vault',840,270,C,11,'Copper Depot'),
 N('rmid','relay',675,490,C,8,'Copper Custody Relay'),N('midwall','bastion',480,515,null,21,'Held Crossing Wall'),
 N('rpass','relay',790,80,null,12,'Copper Upper Crossing'),N('rlow','relay',810,915,null,12,'Copper Lower Crossing')];
const c2e=[E('home','repair',64),E('home','southhome',120),E('home','depot',90),E('southhome','repair',94),E('southhome','depot',70),E('repair','northpass',78),E('depot','southpass',80),E('repair','midwall',92),E('depot','midwall',94),E('northpass','northclaim',70),E('southpass','southclaim',68),E('northclaim','northreserve',66),E('southclaim','southreserve',68),E('northreserve','rpass',90),E('southreserve','rlow',91),E('northclaim','rroot',100),E('southclaim','rhome',105),E('midwall','rmid',95),E('rhome','rforge',65),E('rhome','rroot',115),E('rroot','rvault',70),E('rvault','rpass',67),E('rforge','rlow',69),E('rvault','rmid',77),E('rforge','rmid',72),E('rmid','northclaim',90),E('rmid','southclaim',90),E('rpass','rroot',70),E('rlow','rhome',75)];
const c2o={kind:'relief',sites:['northclaim','southclaim'],roots:{teal:['rhome','rroot'],copper:['home','southhome']}};
const gate={gateMode:'earned',gateEdges:['northclaim-rroot','rhome-southclaim']};
const climax2=front('weft-climax-2','Reopen the Twin Crossings',[entry('weft-climax-2','Reopen the Twin Crossings',c2,c2e,c2o,G,rivals2,'default',gate)],'Supply both severed Relay Claims to earn shared reserve crossings. Then take opposing original roots; first-relief matters but ordinary battle remains playable after the other side opens gates.');

// 9. Unequal islands, real Circuit then paired uneven Vault payments.
const c3=[
 N('home','core',90,240,T,36,'Dawn High Core'),N('lowroot','core',130,850,T,17,'Dawn Low Root'),
 N('forge','forge',285,115,T,11,'High Forge'),N('lowforge','forge',305,835,T,11,'Low Forge'),
 N('crest','relay',430,190,null,21,'Crest Relay'),N('basin','relay',455,770,null,26,'Basin Relay'),
 N('mid','relay',510,485,null,18,'Crossing Relay'),N('wall','bastion',645,410,null,25,'Island Wall'),
 N('nearvault','vault',605,120,null,17,'Crest Vault'),N('deepvault','vault',680,865,null,29,'Basin Vault'),
 N('rhome','core',900,720,C,36,'Copper Low Core'),N('rroot','core',855,105,C,17,'Copper High Root'),
 N('rforge','forge',770,675,C,11,'Copper Lower Forge'),N('rhigh','forge',755,210,C,11,'Copper Upper Forge'),
 N('dock','vault',220,505,null,13,'Dawn Crossing Dock'),N('rdock','bastion',875,490,null,13,'Copper Crossing Guard')];
const c3e=[E('home','forge',62),E('home','dock',75),E('home','lowroot',126),E('lowroot','lowforge',62),E('lowroot','dock',83),E('forge','crest',74),E('forge','dock',84),E('lowforge','basin',83),E('lowforge','dock',85),E('dock','mid',95),E('crest','nearvault',69),E('crest','mid',79),E('basin','deepvault',78),E('basin','mid',85),E('mid','wall',77),E('wall','nearvault',80),E('wall','deepvault',95),E('rhome','rforge',62),E('rhome','rdock',76),E('rhome','rroot',125),E('rroot','rhigh',65),E('rhigh','nearvault',76),E('rhigh','crest',98),E('rhigh','wall',78),E('rdock','wall',82),E('rforge','deepvault',76),E('rforge','basin',93),E('rforge','rdock',69)];
const climax3=front('weft-climax-3','The Unspun Islands',[entry('weft-climax-3','The Unspun Islands',c3,c3e,seq(circuit(['crest','basin','mid'],110),commit('nearvault','deepvault',42,64,12)),S,rivals2)],'Earn real supplied score across unequal islands; a narrow high route serves one Vault and a broader low route serves the larger Basin payment. Secure the two deposits independently.');

export const FRONTS=[opening1,opening2,anchor1,anchor2,passage1,passage2,climax1,climax2,climax3];














