import {MAPS,ROLE_STATS,HZ,doctrineNames} from './core.mjs';
import {PROPOSED_TRIUNE_LAYOUT} from './campaign.mjs';
import {allCampaignMapsWithTimed,ALL_TIMED_CAMPAIGN_PATH,ALL_CAMPAIGN_LAYOUTS} from './late-campaign.mjs';
import {DOCTRINE_TREE,availableDoctrines} from './doctrines.mjs';
import {nodeLabelsForMap,campaignLabels} from './node-labels.mjs';
import {REWARD_SPECS} from './reward-spec.mjs';
export const TIERS=Object.freeze(['learning','standard','expert']);
export const SECTOR_NAMES=Object.freeze([
 {id:'reach',title:'The Luminous Reach',description:'Learn dispatch, routes and defensive gates.'},
 {id:'prism',title:'The Fractured Prism',description:'Split your forces, starve rival production and hold a front.'},
 {id:'ember',title:'The Celestial Choir',description:'Use reserve staging and alternative supply paths.'},
 {id:'confluence',title:'The Sable Zenith',description:'Coordinated objectives and independent rival factions.'}
]);
export const authoredMaps=allCampaignMapsWithTimed(MAPS);
const playerHints={
 tutorial:'Build a reserve before attacking the marked Relay. Capture it, then send reinforcements to hold it.',
 'twin-halos':'Choose the quicker Relay route or build through the Forge economy.',
 'obsidian-door':'Take the Door Bastion or bypass it through the Spring Forge.',
 fork:'Reinforce one connected branch while threatening another.',
 'severed-star':'Cut the opposing Supply Relay or restore your own path via the Backdoor Relay.',
 'first-crown':'Balance the central Crown Bastion against the two economy routes.',
 'ember-loom':'Choose the Swift Relay arch or build through the Bloom Forge route.',
 'glass-reservoir':'Generation stops at the cap, but friendly transfers can build reserves above it.',
 'broken-sigil':'Use the Gate Bastions or the longer outer Forge lane.',
 'three-arches':'Keep both marked relics under control; losing either resets the hold timer.',
 'double-lens':'Either friendly Core can sustain a connected supply route.',
 crossroads:'Defeat both independent rivals. Neutral sites are optional.',
 'tides-glass':'Hold the Glass Vault. The timed routes are always open and become faster for 4 seconds every 12 seconds; the ETA locks when sent.',
 'pale-circuit':'Keep Gate Bastion and Circuit Relay together, using either friendly Core for supply.',
 'prismatic-crossing':'Choose the approaches to the Prism and Crossing Relays separately.',
 'quiet-eclipse':'Build reserves on the outer branch or attack through the fortified shortcut.',
 orbitfall:'Each rival operates independently. Reinforce the marked Orbit Relay.',
 'choirs-heart':'Reinforce both marked Forges and maintain their support routes.',
 'darkwater-mirror':'Protect both supply routes; Vault generation stops at 105, but transfers can build a larger reserve.',
 'three-seals':'The timer resets whenever any one of the three marked sites is lost.',
 'lattice-riven':'Cut rival supply while protecting alternative friendly routes.',
 veilstorm:'Hold Gust Relay and Haven Forge; each timed route alternates 4 fast seconds in a 12-second cycle.',
 'lonely-star':'Two production sites start disconnected. Reconnect to a Core before the grace period expires.',
 'crown-stars':'Choose your Forge, Gate or Vault approach, and hold the Crown against two independent rivals.'
};
export const campaignPath=ALL_TIMED_CAMPAIGN_PATH.map(x=>({...x,sector:({'The Luminous Reach':'reach','The Fractured Prism':'prism','The Celestial Choir':'ember','The Sable Zenith':'confluence'})[x.sector],hint:playerHints[x.mapId]||x.hint,introduction:x.mapId==='first-crown'?'Integrated strategy and doctrine progression':x.mapId==='glass-reservoir'?'Reserve staging and sustained reinforcement':x.introduction}));
export const MAP_IDS=Object.freeze(campaignPath.map(p=>p.mapId));
export const layouts=ALL_CAMPAIGN_LAYOUTS;
export function layoutFor(id,width,height){
 if(id==='crossroads'&&width>height&&height<=500)return PROPOSED_TRIUNE_LAYOUT;
 return layouts[id]??null;
}
export const sectorFor=id=>campaignPath.find(x=>x.mapId===id)?.sector;
export const nextMap=id=>MAP_IDS[MAP_IDS.indexOf(id)+1];
export const pathEntry=id=>campaignPath.find(x=>x.mapId===id);
export function bestAtOrAbove(record,map,tier){const i=TIERS.indexOf(tier);return i<0?0:Math.max(0,...TIERS.slice(i).map(t=>record?.stars?.[map]?.[t]||0));}
export function isUnlocked(record,id,tier){
 const i=MAP_IDS.indexOf(id);if(i<0||!TIERS.includes(tier))return false;
 return i===0||bestAtOrAbove(record,id,tier)>0||bestAtOrAbove(record,MAP_IDS[i-1],tier)>0;
}
const labels=campaignLabels(authoredMaps);
export function nodeLabel(mapId,node){
 if(!node)return 'Marked site';
 return labels[mapId]?.[node.id]??((node.type||'Site').replace(/^./,c=>c.toUpperCase()));
}
export function displayView(view){return {...view,nodes:view.nodes.map(n=>({...n,displayLabel:nodeLabel(view.mapId,n)}))};}
export function objectiveText(map){
 const o=map?.objective;if(!o)return '';
 if(o.kind==='hold'){const names=o.nodes.map(id=>{const n=map.nodes.find(x=>x.id===id);return nodeLabel(map.id,n);});return 'Hold '+names.join(' and ')+' continuously for '+o.ticks/HZ+' seconds.';}
 return map.factions.length>2?'Eliminate all rival holdings and remaining fleets.':'Eliminate rival holdings and remaining fleets.';
}
const factionName=id=>String(id||'').replace(/^./,c=>c.toUpperCase());
function holdLabel(v){const o=v.objective;return o.nodes.length>2?'all '+o.nodes.length+' marked sites':o.nodes.length===2?'both marked nodes':nodeLabel(v.mapId??v.id,v.nodes.find(n=>n.id===o.nodes[0]));}
export function objectiveHud(v){const o=v.objective;
 if(o?.kind==='hold'){const owners=o.nodes.map(id=>v.nodes.find(n=>n.id===id)?.owner??null);const holder=owners[0]&&owners.every(id=>id===owners[0])&&v.factions?.includes(owners[0])?owners[0]:null;
  const status=holder?factionName(holder)+(holder===v.player?' (you)':''):new Set(owners.filter(Boolean)).size>1?'Contested':'Unheld';
  const elapsed=holder?Math.floor((o.heldTicks?.[holder]||0)*10/HZ)/10:0;return 'Hold '+holdLabel(v)+' · '+status+' '+elapsed+'/'+o.ticks/HZ+'s';}
 return 'Capture rival territory';
}
export function resultDescription(v){const r=v.result;if(!r)return '';const winner=r.winner?factionName(r.winner)+(r.winner===v.player?' (you)':''):null;
 if(r.reason==='hold'&&winner)return winner+' won by holding '+holdLabel(v)+' continuously for '+v.objective.ticks/HZ+' seconds.';
 if(r.reason==='conquest'&&winner)return winner+' won by eliminating rival holdings and remaining fleets.';
 if(r.reason==='eliminated')return 'All your sites and fleets were lost. You surrendered while the rivals still contested the field.';
 if(r.reason==='draw-empty')return 'Draw: no faction has remaining holdings or fleets.';
 if(r.reason==='time-limit')return v.nodes&&v.packets&&!v.nodes.some(n=>n.owner===v.player)&&!v.packets.some(p=>p.owner===v.player)?'Your forces were eliminated. The rivals reached the time limit without a winner.':'Draw: the operation reached its time limit without a winner.';
 return winner?winner+' won.':'The operation ended without a winner.';
}
export const roleGuide=Object.freeze(Object.entries(ROLE_STATS).map(([id,s])=>({id,label:id[0].toUpperCase()+id.slice(1),rate:s.rate/1000,cap:s.cap,defense:s.defense/1000,description:({core:'Roots supply. Protect it: disconnected holdings eventually lose production.',forge:'Fast production, lower reserve cap. Feed frontline operations.',relay:'Launches fleets on links 15% faster (rounded to whole ticks). Maintain supply continuity.',bastion:'Strong defense and broad reserve capacity, with slower production.',vault:'High-capacity staging reserve; available only on authored Vault operations.'})[id]||'Role statistics reflect base model values.'})));
const doctrineCopy={
 basic:['No modifiers.','No modifiers.'],
 logistics:['Disconnected sites keep normal production for 8 seconds instead of 5.','Connected Forges generate 1.215 instead of 1.35 units per second.'],
 'echo-root':['Isolated sites keep 10 percentage points more normal production (ranked: 80% instead of 70%; never above 100%).','Relay journeys are only 5% shorter instead of 15% shorter. Travel time rounds up to a whole game tick.'],
 expansion:['Neutral defense is 10% lower before rounding, so fewer attackers are needed.','Core generation stops at 55 units instead of 65. Friendly reinforcements can still exceed the cap.'],
 'open-crucible':['Connected Forges generate 1.50 instead of 1.35 units per second.','Forge generation stops at 35 units instead of 45. Friendly reinforcements can still exceed the cap.'],
 fortification:['Bastion defense is 1.65 times normal instead of 1.50.','Bastions generate 0.40 instead of 0.55 units per second.'],
 'deep-anchor':['Vault defense is 1.10 times normal instead of 1.00.','Vault journeys take 10% longer before rounding up to a whole game tick.']
};
export const DOCTRINES=Object.freeze(DOCTRINE_TREE.filter(d=>doctrineNames.includes(d.id)).map(d=>({...d,label:d.title,benefit:doctrineCopy[d.id]?.[0]??d.benefit,cost:doctrineCopy[d.id]?.[1]??d.cost,description:(doctrineCopy[d.id]||[d.benefit,d.cost]).join(' · ')})));
export function completedSector(record){
 let n=0;for(const s of SECTOR_NAMES){const rows=campaignPath.filter(x=>x.sector===s.id);if(!rows.length||!rows.every(x=>bestAtOrAbove(record,x.mapId,'learning')>0))break;n++;}return n;
}
export function doctrineAvailable(record,doc,practice=false,mapId=MAP_IDS[0]){
 const map=authoredMaps[mapId];if(!map)return doc==='basic';return !!availableDoctrines(practice?4:completedSector(record),map).find(d=>d.id===doc)?.available;
}
export function doctrineUnlockLabel(d,record,practice,mapId){
 const map=authoredMaps[mapId], reasons=[];
 if(!practice&&completedSector(record)<d.afterSector)reasons.push('Complete sector '+d.afterSector+' on any difficulty');
 if(d.requiresRole&&!map?.nodes.some(n=>n.type===d.requiresRole))reasons.push('Requires '+d.requiresRole+' on the selected operation');
 return reasons.join(' · ')||'Available now';
}
export function sectorCards(record,tier,practice=false){
 return SECTOR_NAMES.map(s=>({...s,maps:campaignPath.filter(x=>x.sector===s.id).map(x=>({...x,label:authoredMaps[x.mapId].title,objective:objectiveText(authoredMaps[x.mapId]),reward:REWARD_SPECS[x.mapId],stars:record?.stars?.[x.mapId]?.[tier]||0,record:record?.records?.[x.mapId]?.[tier]||null,locked:!practice&&!isUnlocked(record,x.mapId,tier)}))})).filter(s=>s.maps.length);
}
