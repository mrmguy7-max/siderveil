export const N=(id,type,x,y,owner=null,units=0)=>({id,type,x,y,owner,units});
export const E=(from,to,ticks,window)=>({id:[from,to].sort().join('-'),from,to,ticks,...(window?{window}: {})});
const p='teal',r='copper';
const front=(id,title,nodes,edges,objective)=>({id,title,player:p,factions:[p,r],nodes,edges,objective});
// Real current-core proxies only. Relay-link/delivery conditions not yet implemented.
export const maps=[
front('relay-race-study','The Meridian Keys',[
 N('home','core',0,500,p,26),N('rhome','core',1000,500,r,26),
 N('uplink','relay',250,0,null,12),N('ruplink','relay',750,0,null,12),N('key-north','relay',500,0,null,32),
 N('lowlink','forge',250,1000,null,9),N('rlowlink','forge',750,1000,null,9),N('key-south','relay',500,1000,null,32),
 N('vault','vault',250,500,null,16),N('rvault','vault',750,500,null,16),N('wall','bastion',500,500,null,32)
],[E('home','uplink',85),E('rhome','ruplink',85),E('home','lowlink',100),E('rhome','rlowlink',100),E('home','vault',75),E('rhome','rvault',75),E('uplink','key-north',95),E('ruplink','key-north',95),E('lowlink','key-south',90),E('rlowlink','key-south',90),E('key-north','wall',90),E('key-south','wall',90),E('vault','wall',85),E('rvault','wall',85),E('uplink','vault',70),E('ruplink','rvault',70),E('lowlink','vault',70),E('rlowlink','rvault',70)],{kind:'hold',nodes:['key-north','key-south'],ticks:500}),
front('extraction-study','The Umbral Passage',[
 N('home','core',0,500,p,30),N('rhome','core',1000,500,r,30),
 N('launch','vault',0,0,p,8),N('rlaunch','vault',1000,0,r,8),
 N('lastdock','relay',0,1000,p,6),N('rlastdock','relay',1000,1000,r,6),
 N('drift','forge',250,0,null,10),N('rdrift','forge',750,0,null,10),N('north','bastion',500,0,null,34),
 N('channel','relay',250,500,null,12),N('rchannel','relay',750,500,null,12),N('depot','vault',500,500,null,35),
 N('shoal','forge',250,1000,null,12),N('rshoal','forge',750,1000,null,12),N('south','relay',500,1000,null,24)
],[E('home','launch',80),E('rhome','rlaunch',80),E('home','lastdock',80),E('rhome','rlastdock',80),E('launch','drift',100),E('rlaunch','rdrift',100),E('drift','north',90,{period:240,fastDuration:80,fastTicks:45,offset:0}),E('rdrift','north',90,{period:240,fastDuration:80,fastTicks:45,offset:0}),E('home','channel',76),E('rhome','rchannel',76),E('channel','depot',92),E('rchannel','depot',92),E('lastdock','shoal',90),E('rlastdock','rshoal',90),E('shoal','south',100,{period:240,fastDuration:80,fastTicks:42,offset:120}),E('rshoal','south',100,{period:240,fastDuration:80,fastTicks:42,offset:120}),E('north','depot',88),E('depot','south',90),E('drift','channel',76),E('rdrift','rchannel',76),E('channel','shoal',76),E('rchannel','rshoal',76)],{kind:'hold',nodes:['depot','south'],ticks:600}),
front('decisive-study','The Ashen Crown',[
 N('home','core',0,0,p,22),N('rhome','core',1000,0,r,22),N('root','core',0,1000,p,14),N('rroot','core',1000,1000,r,14),
 N('link','relay',0,500,p,9),N('rlink','relay',1000,500,r,9),
 N('nforge','forge',250,0,null,10),N('rnforge','forge',750,0,null,10),N('north','bastion',500,0,null,34),
 N('vault','vault',250,500,null,18),N('rvault','vault',750,500,null,18),N('crown','bastion',500,500,null,38),
 N('sforge','forge',250,1000,null,12),N('rsforge','forge',750,1000,null,12),N('south','relay',500,1000,null,22)
],[E('home','link',90),E('rhome','rlink',90),E('root','link',90),E('rroot','rlink',90),E('home','nforge',80),E('rhome','rnforge',80),E('root','sforge',84),E('rroot','rsforge',84),E('link','vault',100),E('rlink','rvault',100),E('vault','crown',84),E('rvault','crown',84),E('nforge','north',85),E('rnforge','north',85),E('sforge','south',88),E('rsforge','south',88),E('north','crown',100),E('south','crown',100),E('nforge','vault',80),E('rnforge','rvault',80),E('sforge','vault',80),E('rsforge','rvault',80)],{kind:'conquest'})
];
export const layouts=Object.fromEntries(maps.map(m=>[m.id,{portrait:Object.fromEntries(m.nodes.map(n=>[n.id,[n.y,n.x]])),landscape:Object.fromEntries(m.nodes.map(n=>[n.id,[n.x,n.y]]))}]));
