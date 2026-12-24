import {createObjectiveRegistry} from './spatial-objective.mjs';
import {OPENING} from './spatial-opening-chapter.mjs';
const n=(id,type,x,y,owner=null,units=0)=>({id,type,x,y,owner,units});
const hold=(sites,ticks)=>({kind:'hold',sites,ticks,requiresSupply:true,conquestFallback:true});
const conquest={kind:'conquest'};
const make=(id,title,number,lesson,sites,links,objective,maxTicks,profile='balanced',minimum=1.5,owners=['teal','copper'])=>({id,revision:1,title,chapter:'fractured-prism',number,lesson,player:'teal',rivalPolicy:{profile,minimum,cadence:20},config:{mode:'pass',speed:5000,maxTicks,supplyPercent:70,dispatchMode:'staggered',unitsPerTick:4,development:'pilot'},objective,map:{id,owners,sites,supplyLinks:links,protectedSites:objective.sites??[]}});
export const MIDDLE=[
make('spatial-ember-loom','Ember Loom',7,'Secure two productive lanes or hit the exposed rival forge before it grows. The isolated lower reserve is a staging opportunity, not a movement restriction.',[
n('a','core',170,785,'teal',35),n('b','forge',385,865,'teal',17),n('c','relay',115,495,null,9),n('d','forge',390,575,null,10),n('e','bastion',580,350,null,18),n('f','relay',820,605,null,11),n('g','vault',700,825,null,9),n('h','forge',360,160,'copper',15),n('i','core',830,155,'copper',37),n('j','forge',825,365,'copper',10)],
[['a','b'],['a','c'],['b','d'],['b','g'],['c','d'],['c','h'],['d','e'],['d','g'],['e','h'],['e','j'],['g','f'],['f','j'],['h','i'],['i','j']],conquest,4800,'counter',0),
make('spatial-glass-reservoir','Glass Reservoir',8,'Take the reservoir only with a supplied route. The distant Forge and exposed Relay offer separate reserve choices; Vault growth alone is slow.',[
n('a','core',200,855,'teal',35),n('b','forge',440,795,'teal',16),n('c','relay',130,585,null,8),n('d','bastion',380,440,null,17),n('e','vault',600,560,null,16),n('f','forge',820,765,null,11),n('g','relay',825,435,null,12),n('h','forge',440,165,'copper',13),n('i','core',800,145,'copper',36),n('j','relay',180,190,null,10)],
[['a','b'],['a','c'],['b','d'],['b','e'],['b','f'],['c','d'],['c','j'],['d','e'],['d','h'],['e','g'],['f','g'],['g','i'],['h','i'],['h','j']],hold(['e'],300),4200,'counter',0),
make('spatial-broken-sigil','The Broken Sigil',9,'Break a rival supply spine or reclaim your disconnected forge; a quick direct move can seize a site, but supply and retained reserve decide sustained production.',[
n('a','core',185,800,'teal',34),n('b','forge',420,860,'teal',15),n('c','relay',150,520,null,9),n('d','relay',420,560,null,12),n('e','forge',675,845,'teal',19),n('f','bastion',685,555,null,17),n('g','relay',875,320,'copper',12),n('h','forge',460,220,'copper',17),n('i','core',820,100,'copper',38),n('j','vault',140,220,null,11),n('k','forge',870,720,null,9)],
[['a','b'],['a','c'],['b','d'],['d','e'],['d','f'],['c','j'],['j','h'],['h','g'],['g','i'],['g','f'],['f','k'],['k','e'],['f','h']],conquest,5200,'counter',0),
make('spatial-three-arches','Three Arches',10,'Two protected Relay arches lie far apart. Hold both through the same uninterrupted interval; a defended arch is useless without its supply link.',[
n('a','core',470,880,'teal',38),n('b','forge',200,780,'teal',20),n('c','relay',155,455,null,11),n('d','bastion',415,600,null,18),n('e','forge',755,790,null,8),n('f','relay',835,600,null,12),n('g','vault',520,340,null,14),n('h','relay',140,155,'copper',8),n('i','forge',490,100,'copper',12),n('j','core',835,150,'copper',34)],
[['a','b'],['a','d'],['a','e'],['b','c'],['b','d'],['c','h'],['c','g'],['d','g'],['e','f'],['f','g'],['f','j'],['g','i'],['h','i'],['i','j']],hold(['c','f'],280),5200,'counter',0),
make('spatial-double-lens','The Double Lens',11,'Two starting Cores have distinct supply arms. Secure the Lens using either root; losing a root changes the real supply network, not the movement rules.',[
n('a','core',170,825,'teal',24),n('b','core',810,815,'teal',25),n('c','forge',370,840,'teal',17),n('d','relay',640,835,'teal',12),n('e','relay',160,540,null,10),n('f','vault',385,610,null,14),n('g','bastion',680,530,null,20),n('h','forge',815,300,null,11),n('i','relay',160,245,'copper',14),n('j','forge',415,205,'copper',16),n('k','core',690,115,'copper',40)],
[['a','c'],['a','e'],['b','d'],['b','h'],['c','f'],['d','g'],['e','f'],['e','i'],['f','g'],['f','j'],['g','h'],['h','k'],['i','j'],['j','k']],hold(['f'],360),5400,'counter',0),
make('spatial-triune-accord-a','Triune Accord: Contest',12,'Independent rival factions contest the central production chain. Secure a genuine victory before any future route selection; this front has no campaign carryover.',[
n('a','core',410,875,'teal',40),n('b','forge',180,710,'teal',18),n('c','relay',710,800,'teal',15),n('d','core',120,160,'copper',32),n('e','forge',345,210,'copper',13),n('f','core',900,230,'violet',32),n('g','forge',720,80,'violet',13),n('h','relay',170,435,null,13),n('i','forge',405,440,null,9),n('j','relay',740,460,null,13),n('k','bastion',535,680,null,14),n('l','vault',535,240,null,17)],
[['a','b'],['a','c'],['a','k'],['b','h'],['b','i'],['c','j'],['c','k'],['d','e'],['d','h'],['e','i'],['e','l'],['f','g'],['f','j'],['g','l'],['h','i'],['i','k'],['i','l'],['j','k'],['j','l']],conquest,6000,'counter',0,['teal','copper','violet']),
make('spatial-triune-accord-b','Triune Accord: Accord',12,'Two separated protected beacons and three rival approaches. Secure a continuous supplied hold; no actual inter-front consequence is yet implemented.',[
n('a','core',480,845,'teal',38),n('b','forge',200,825,'teal',14),n('c','relay',180,525,null,13),n('d','forge',420,580,null,12),n('e','relay',795,705,null,13),n('f','bastion',675,450,null,17),n('g','vault',420,300,null,16),n('h','core',150,145,'copper',32),n('i','forge',220,340,'copper',11),n('j','core',845,120,'violet',32),n('k','forge',845,345,'violet',11),n('l','relay',600,135,null,10)],
[['a','b'],['a','d'],['a','e'],['b','c'],['b','d'],['c','i'],['c','g'],['d','g'],['d','f'],['e','f'],['f','k'],['f','g'],['g','l'],['g','i'],['h','i'],['h','l'],['j','k'],['j','l']],hold(['c','e'],300),6000,'counter',0,['teal','copper','violet'])
];
for(const m of MIDDLE)if(['spatial-ember-loom','spatial-three-arches','spatial-double-lens','spatial-triune-accord-a','spatial-triune-accord-b'].includes(m.id))m.revision=2;
export const middle=createObjectiveRegistry(MIDDLE);
export const twoChapterCandidate=createObjectiveRegistry([...OPENING,...MIDDLE]);
