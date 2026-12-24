import {init,view,endReport} from './src/expedition-battle.mjs';
const O={P:'teal',A:'copper',B:'violet',N:null},T={C:'core',F:'forge',R:'relay',V:'vault',B:'bastion'};
const map=(id,title,ns,es,objective,factions=['teal','copper'])=>({id,title,player:'teal',factions,nodes:ns.trim().split(/\n/).map(x=>{const [id,t,a,b,o,u]=x.trim().split(/ +/);return{id,type:T[t],x:+a,y:+b,owner:O[o],units:+u}}),edges:es.trim().split(/ +/).map(x=>{const [from,to,t,w]=x.split(':');return{id:[from,to].sort().join('-'),from,to,ticks:+t,...(w?{window:{period:260,fastDuration:80,offset:+w,fastTicks:31}}:{})}}),objective});
export const permit=map('trial-rivets-forked-permit','Forked Permit',`
home C 45 500 P 30
forge F 180 100 P 12
spare C 180 900 P 17
shelter B 180 500 N 10
north R 365 80 N 11
upper R 540 160 N 12
lower R 365 920 N 8
south R 570 900 N 11
shaft F 385 460 N 11
writ R 640 475 N 10
bridge B 810 500 A 12
host C 960 120 A 26
host-forge F 785 120 A 9
rival C 965 900 B 24
rival-forge F 800 900 B 8
`,'home:forge:60 home:spare:91 home:shelter:60 forge:north:62 north:upper:90:20 shelter:shaft:58 shaft:upper:66 shaft:south:68 shaft:writ:55 spare:lower:59 lower:south:64 upper:writ:68 south:writ:67 upper:host-forge:64 host-forge:host:55 writ:bridge:66 bridge:host-forge:68 bridge:rival-forge:69 south:rival-forge:65 rival-forge:rival:58',{kind:'circuit',nodes:['upper','south','writ'],scoreGoal:110,periodTicks:20},['teal','copper','violet']);
export const watch=map('trial-unbound-furnace-watch','Furnace Watch',`
west C 45 110 P 22
south C 45 875 P 18
kiln F 190 280 P 10
relay R 200 875 P 9
grove B 220 500 N 11
flue B 390 95 N 12
dock F 390 900 N 8
forge F 480 520 N 10
crown R 650 260 N 11
bell B 650 900 N 11
vault V 670 520 N 14
spire F 820 70 A 9
crest B 820 900 B 10
copper C 965 250 A 25
violet C 965 900 B 25
`,'west:kiln:52 west:grove:65 south:relay:54 south:grove:68 kiln:flue:60 relay:dock:63 grove:forge:61 flue:crown:60 dock:bell:72 flue:forge:64 dock:forge:64 forge:vault:67 crown:vault:69 bell:vault:69 crown:spire:59 bell:crest:63 spire:copper:53 crest:violet:55 vault:spire:68 vault:crest:67',{kind:'hold',nodes:['crown','bell'],ticks:240},['teal','copper','violet']);
export const maps=[permit,watch];
export function proof(m,s){
 const r=endReport(s),v=view(s),p=m.player,n=id=>v.nodes.find(x=>x.id===id),sc=r.events.filter(x=>x.kind==='circuit-point'&&x.owner===p);
 if(r.result?.winner!==p||!r.conserved)return{pass:false};
 if(m.id===permit.id){const scored=[...new Set(sc.map(x=>x.node))];return{pass:r.result.reason==='circuit'&&scored.includes('upper')&&scored.includes('south')&&n('spare').owner===p,scored,first:sc[0]?.node,spare:n('spare').owner}}
 return{pass:r.result.reason==='hold'&&n('kiln').owner===p&&n('kiln').connected&&n('kiln').units>=10&&n('vault').owner===p&&n('vault').connected,actualKiln:n('kiln').units,vault:n('vault').owner};
}
for(const m of maps)init(m);


