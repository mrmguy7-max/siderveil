// Authored original, normalized integer-thousandth coordinates.
const n=(id,type,x,y,owner=null,units=0)=>({id,type,x,y,owner,units});
const e=(from,to,ticks)=>({id:[from,to].sort().join('-'),from,to,ticks});
export const ROLE_STATS=Object.freeze({
 core:Object.freeze({rate:1000,cap:65,defense:1150}),
 forge:Object.freeze({rate:1350,cap:45,defense:1000}),
 bastion:Object.freeze({rate:550,cap:75,defense:1500}),
 relay:Object.freeze({rate:800,cap:50,defense:1000}), vault:Object.freeze({rate:700,cap:105,defense:1000})
});
export const MAPS=Object.freeze({
 tutorial:{id:'tutorial',title:'First Light',factions:['teal','copper'],player:'teal',objective:{kind:'hold',nodes:['c'],ticks:400},nodes:[
 n('a','core',160,500,'teal',24),n('b','forge',340,500,null,7),n('c','relay',500,500,null,10),n('d','forge',660,500,null,7),n('e','core',840,500,'copper',24)
 ],edges:[e('a','b',56),e('b','c',48),e('c','d',48),e('d','e',56)]},
 fork:{id:'fork',title:'Split Meridian',factions:['teal','copper'],player:'teal',objective:{kind:'conquest'},nodes:[
 n('a','core',120,500,'teal',26),n('b','forge',280,270,null,8),n('c','relay',280,730,null,7),n('d','bastion',500,270,null,18),n('e','relay',500,730,null,11),n('f','forge',720,270,null,8),n('g','relay',720,730,null,7),n('h','core',880,500,'copper',26),n('i','forge',500,500,null,12)
 ],edges:[e('a','b',78),e('a','c',78),e('b','d',64),e('c','e',64),e('d','f',64),e('e','g',64),e('f','h',78),e('g','h',78),e('b','i',68),e('c','i',68),e('i','f',68),e('i','g',68),e('d','i',68),e('e','i',68)]},
 crossroads:{id:'crossroads',title:'The Triune',factions:['teal','copper','violet'],player:'teal',objective:{kind:'conquest'},nodes:[
 n('a','core',500,105,'teal',28),n('b','core',160,780,'copper',28),n('c','core',840,780,'violet',28),
 n('d','forge',340,250,null,8),n('e','forge',660,250,null,8),n('f','forge',175,520,null,8),
 n('h','forge',350,810,null,8),n('g','forge',825,520,null,8),n('m','forge',650,810,null,8),
 n('i','relay',350,440,null,13),n('j','relay',500,725,null,13),n('k','relay',650,440,null,13),n('l','bastion',500,545,null,20)
 ],edges:[e('a','d',80),e('a','e',80),e('b','f',80),e('b','h',80),e('c','g',80),e('c','m',80),
 e('d','i',60),e('e','k',60),e('f','i',60),e('g','k',60),e('h','j',60),e('m','j',60),
 e('i','l',50),e('j','l',50),e('k','l',50),e('i','j',66),e('i','k',66),e('j','k',66)]}
});
