import {createObjectiveRegistry,OBJECTIVE_RULES} from './spatial-objective.mjs';
import {createSequenceRegistry,SEQUENCE_RULES} from './spatial-sequence-objective.mjs';
import {twoChapterCandidate} from './spatial-middle-chapter.mjs';
const n=(id,type,x,y,owner=null,units=0)=>({id,type,x,y,owner,units});
const hold=(sites,ticks)=>({kind:'hold',sites,ticks,requiresSupply:true,conquestFallback:true});
const seq=(...steps)=>({kind:'sequence',sites:steps.flatMap(x=>x.sites),steps,requiresSupply:true,conquestFallback:true});const stage=(sites,ticks)=>({sites,ticks});
const conquest={kind:'conquest'};
const make=(id,title,number,lesson,sites,links,objective,maxTicks,owners=['teal','copper'],profile='counter')=>({id,revision:1,title,chapter:'celestial-choir',number,lesson,player:'teal',rivalPolicy:{profile,minimum:0,cadence:20},config:{mode:'pass',speed:5000,maxTicks,supplyPercent:70,dispatchMode:'staggered',unitsPerTick:4,development:'pilot'},objective,map:{id,owners,sites,supplyLinks:links,protectedSites:objective.sites??[]}});
export const CHOIR=[
 make('spatial-tides-of-glass','Tides of Glass',13,'Claim the central Relay, then the distant Glass Vault while the Relay stays connected. No literal current speed effect in this candidate; flights remain free.',[
 n('a','core',180,825,'teal',38),n('b','forge',400,850,'teal',16),n('c','relay',385,555,null,12),n('d','bastion',135,440,null,17),n('e','forge',670,775,'teal',14),n('f','vault',690,305,null,15),n('g','relay',790,550,null,9),n('h','relay',145,155,'copper',13),n('i','forge',410,145,'copper',15),n('j','core',870,125,'copper',39),n('k','forge',470,355,null,9)],
 [['a','b'],['a','d'],['b','c'],['b','e'],['c','d'],['c','k'],['c','g'],['e','g'],['g','f'],['d','h'],['h','i'],['i','k'],['k','f'],['f','j'],['i','j']],seq(stage(['c'],100),stage(['f'],140)),6000),
 make('spatial-pale-circuit','The Pale Circuit',14,'Choose either Core as supply root, then maintain both marked sites. Central investment competes with an outer reserve; neither moving around the obstacle nor conquest alone earns the intended signature.',[
 n('a','core',155,820,'teal',27),n('b','core',805,805,'teal',28),n('c','forge',360,850,'teal',13),n('d','relay',610,850,'teal',11),n('e','relay',165,525,null,12),n('f','bastion',410,555,null,17),n('g','forge',660,560,null,11),n('h','vault',845,350,null,16),n('i','forge',115,240,'copper',13),n('j','relay',370,260,null,13),n('k','forge',620,285,'copper',15),n('l','core',735,95,'copper',43)],
 [['a','c'],['a','e'],['b','d'],['b','h'],['c','f'],['d','g'],['e','f'],['e','i'],['f','g'],['f','j'],['g','h'],['g','k'],['h','l'],['i','j'],['j','k'],['k','l']],hold(['e','h'],280),6200),
 make('spatial-prismatic-crossing','Prismatic Crossing',15,'Claim three separated beacons in order, keep previous beacons supplied. A direct capture far ahead does not advance an earlier missing stage.',[
 n('a','core',420,860,'teal',44),n('b','forge',180,805,'teal',20),n('c','relay',170,500,null,9),n('d','forge',435,590,'teal',12),n('e','relay',790,745,null,10),n('f','bastion',680,460,null,19),n('g','relay',435,360,null,14),n('h','vault',160,235,null,12),n('i','forge',695,150,'copper',12),n('j','core',890,130,'copper',40),n('k','forge',885,410,'copper',10),n('l','relay',420,100,'copper',8)],
 [['a','b'],['a','d'],['a','e'],['b','c'],['b','d'],['c','d'],['c','h'],['d','g'],['d','f'],['e','f'],['f','g'],['f','k'],['g','h'],['g','l'],['l','i'],['i','j'],['i','k'],['j','k']],seq(stage(['c'],80),stage(['e'],100),stage(['g'],120)),6400),
 make('spatial-quiet-eclipse','The Quiet Eclipse',16,'A fortified central gate denies nearby space with real guards, but free fleets can stage around it. Invest in the outer reserve or attack the exposed supply arm.',[
 n('a','core',160,780,'teal',37),n('b','forge',390,845,'teal',15),n('c','relay',135,490,null,10),n('d','vault',410,560,null,13),n('e','forge',665,840,'teal',12),n('f','bastion',655,550,'copper',16),n('g','relay',850,730,null,11),n('h','forge',875,380,'copper',12),n('i','relay',390,265,null,13),n('j','core',790,125,'copper',36),n('k','forge',130,150,null,10),n('l','relay',620,175,'copper',10)],
 [['a','b'],['a','c'],['b','d'],['b','e'],['c','d'],['c','k'],['d','f'],['d','i'],['e','g'],['g','h'],['f','h'],['f','l'],['h','j'],['i','k'],['i','l'],['l','j']],conquest,6400),
 make('spatial-orbitfall','Orbitfall',17,'Two independent rivals contest an exposed Orbit Relay. Hold while supplied; center Bastion and alternate roots create pressure instead of fixed transit corridors.',[
 n('a','core',450,870,'teal',39),n('b','forge',190,825,'teal',14),n('c','relay',705,805,'teal',10),n('d','core',115,190,'copper',32),n('e','forge',310,160,'copper',14),n('f','core',875,175,'violet',32),n('g','forge',690,125,'violet',14),n('h','relay',155,490,null,12),n('i','forge',400,610,'teal',12),n('j','relay',510,390,null,13),n('k','bastion',680,565,null,19),n('l','vault',850,390,null,13),n('m','forge',340,370,null,9)],
 [['a','b'],['a','c'],['a','i'],['b','h'],['b','i'],['c','k'],['d','e'],['d','h'],['e','m'],['f','g'],['f','l'],['g','j'],['h','m'],['i','j'],['i','k'],['j','m'],['j','k'],['j','l'],['k','l']],hold(['j'],360),6600,['teal','copper','violet']),
 make('spatial-choirs-heart-a',"The Choir's Heart: Counterpoint",18,'Secure both protected Forges and maintain actual supply while three factions pressure you. This first capstone front has no linked transfer yet.',[
 n('a','core',460,875,'teal',41),n('b','relay',185,820,'teal',18),n('c','forge',170,490,null,10),n('d','relay',440,590,null,10),n('e','forge',800,680,null,11),n('f','bastion',700,420,null,18),n('g','vault',475,300,null,16),n('h','core',120,125,'copper',32),n('i','forge',290,330,'copper',12),n('j','core',865,125,'violet',32),n('k','forge',875,365,'violet',12),n('l','relay',615,135,null,11),n('m','forge',675,855,'teal',18)],
 [['a','b'],['a','d'],['a','m'],['b','c'],['b','d'],['c','i'],['c','g'],['d','g'],['d','f'],['m','e'],['m','f'],['e','f'],['f','k'],['f','g'],['g','l'],['g','i'],['h','i'],['h','l'],['j','k'],['j','l']],hold(['c','e'],300),6600,['teal','copper','violet']),
 make('spatial-choirs-heart-b',"The Choir's Heart: Refrain",18,'Follow a connected three-stage score from eastern Relay to central Vault then western Relay, retaining prior supply. A later operation wrapper must qualify a meaningful first-front consequence instead of duplicating the Triune carry formula.',[
 n('a','core',500,865,'teal',42),n('b','forge',230,810,'teal',18),n('c','relay',145,480,null,11),n('d','forge',420,605,null,11),n('e','relay',800,690,null,11),n('f','bastion',700,440,null,19),n('g','vault',435,310,null,14),n('h','core',145,125,'copper',33),n('i','forge',150,300,'copper',12),n('j','core',865,115,'violet',33),n('k','forge',880,350,'violet',12),n('l','relay',650,150,null,11),n('m','forge',745,875,'teal',16)],
 [['a','b'],['a','d'],['a','m'],['b','c'],['b','d'],['c','i'],['c','g'],['d','g'],['d','f'],['m','e'],['m','f'],['e','f'],['f','k'],['f','g'],['g','l'],['g','i'],['h','i'],['h','l'],['j','k'],['j','l']],seq(stage(['e'],100),stage(['g'],120),stage(['c'],140)),7000,['teal','copper','violet'])
];
for(const m of CHOIR)if(m.id!=='spatial-pale-circuit')m.revision=m.id==='spatial-prismatic-crossing'?3:2;
export function createChoirRegistry(specs){
 const legacy=createObjectiveRegistry(specs.filter(m=>m.objective.kind!=='sequence')),sequence=createSequenceRegistry(specs.filter(m=>m.objective.kind==='sequence'));
 const catalogue=Object.freeze(specs.map(m=>(m.objective.kind==='sequence'?sequence:legacy).catalogue.find(x=>x.id===m.id)));
 const forState=s=>s.rules===SEQUENCE_RULES?sequence:legacy;
 const begin=id=>{const m=catalogue.find(x=>x.id===id);if(!m)throw Error('unknown-scenario');return (m.objective.kind==='sequence'?sequence:legacy).begin(id);};
 const call=name=>(s,...args)=>forState(s)[name](s,...args);
 const restore=raw=>{try{if(typeof raw!=='string'||raw.length>9*1024*1024)return null;const x=JSON.parse(raw);return x.rules===SEQUENCE_RULES?sequence.restore(raw):x.rules===OBJECTIVE_RULES?legacy.restore(raw):null;}catch{return null;}};
 return {catalogue,begin,advance:call('advance'),quote:call('quote'),submit:call('submit'),view:call('view'),canSurrender:call('canSurrender'),surrender:call('surrender'),serialize:call('serialize'),restore};
}
export const choir=createChoirRegistry(CHOIR);
export const threeChapterCandidate=createChoirRegistry([...twoChapterCandidate.catalogue,...CHOIR]);
