import {maps as studies,N,E} from './expedition-front-studies.mjs';
const [race,commit,final]=structuredClone(studies);
race.id='exp-proto-circuit';
race.nodes=race.nodes.map(n=>n.id==='wall'?{...n,type:'relay',units:30}:n);
race.nodes.push(N('north-cache','vault',0,0,null,16),N('rnorth-cache','vault',1000,0,null,16),N('south-cache','forge',0,1000,null,12),N('rsouth-cache','forge',1000,1000,null,12));
race.edges.push(E('home','north-cache',72),E('rhome','rnorth-cache',72),E('north-cache','uplink',74),E('rnorth-cache','ruplink',74),E('home','south-cache',74),E('rhome','rsouth-cache',74),E('south-cache','lowlink',72),E('rsouth-cache','rlowlink',72));
race.objective={kind:'circuit',nodes:['key-north','wall','key-south'],scoreGoal:80,periodTicks:20};
commit.id='exp-proto-commit';
commit.objective={kind:'commit',sites:['depot'],scoreGoal:85,minGarrison:10};
final.id='exp-proto-final';
final.objective={kind:'hold',nodes:['crown','south'],ticks:600};
export const maps=[race,commit,final];
export const layouts=Object.fromEntries(maps.map(m=>[m.id,{portrait:Object.fromEntries(m.nodes.map(n=>[n.id,[n.y,n.x]])),landscape:Object.fromEntries(m.nodes.map(n=>[n.id,[n.x,n.y]]))}]));
export const prototypeMetadata={
 'exp-proto-circuit':{kind:'circuit',marked:['key-north','wall','key-south'],note:'Three Relay marks, two mirrored economies, route choices via north/south cache, center reserve and relay links'},
 'exp-proto-commit':{kind:'commit',marked:['depot'],note:'Central Vault approached via two timed flanks and direct channels. Alternate supply via north/south branches.'},
 'exp-proto-final':{kind:'hold',marked:['crown','south'],note:'Hold Crown Bastion and the southern Relay simultaneously for thirty seconds; both friendly cores and three approaches remain useful.'}
};
// Metadata is an engineering brief, not an implemented model objective.
