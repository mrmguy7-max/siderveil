/** Evidence-calibrated campaign reward specification; presentation/rating
 * only, never alters victory, simulation rules, difficulty or map unlocks.
 * Each true independent bonus adds a star after a real win; loss/draw =0.
 */
const row=(reservePercent,tactic,label)=>Object.freeze({reservePercent,tactic,label});
export const REWARD_SPECS=Object.freeze({
 tutorial:row(35,'goal1','Reinforce First Light Relay after capturing it.'),
 'twin-halos':row(30,'cut1','Cut a rival supply connection at least once.'),
 'obsidian-door':row(30,'forge50','Stage at least 50 units at a friendly Forge.'),
 fork:row(30,'reinforce6','Reinforce six different friendly sites.'),
 'severed-star':row(60,'cutRestoreBackdoor','Cut rival supply, reconnect a friendly site, or control your Backdoor Relay.'),
 'first-crown':row(35,'forge60','Stage at least 60 units at a friendly Forge.'),
 'ember-loom':row(35,'cut1','Cut a rival supply connection at least once.'),
 'glass-reservoir':row(30,'forge60','Stage at least 60 units at a friendly Forge (above its 45-unit generation cap).'),
 'broken-sigil':row(40,'cutRestore','Cut rival supply or restore a cut friendly site.'),
 'three-arches':row(40,'goal2','Reinforce both relics after capturing them.'),
 'double-lens':row(50,'rootsRoles4','Finish with both original Cores and dispatch from all four site roles.'),
 crossroads:row(25,'bothRivals','Capture sites from both opposing factions.'),
 'tides-glass':row(50,'fast1','Send at least one packet during a fast current window.'),
 'pale-circuit':row(40,'rootsGoal2','Preserve both original Cores and reinforce both marked sites after capturing them.'),
 'prismatic-crossing':row(30,'goal2','Reinforce both prisms after capturing them.'),
 'quiet-eclipse':row(35,'cutVault50','Cut rival supply or stage at least 50 units in a friendly Vault.'),
 orbitfall:row(30,'roles5','Dispatch units from all five site roles.'),
 'choirs-heart':row(40,'goal2Forge50','Reinforce both marked Forges and stage at least 50 units at a friendly Forge.'),
 'darkwater-mirror':row(30,'rootsCutVault50','Finish with both original Cores and either stage 50 units at a friendly Vault or cut rival supply.'),
 'three-seals':row(20,'goal3','Reinforce all three seals after capturing them.'),
 'lattice-riven':row(30,'cutRestore','Cut rival supply or reconnect a friendly site.'),
 veilstorm:row(40,'fastBoth','Use a fast current on at least one Gust route and one Haven route.'),
 'lonely-star':row(50,'initialRecovery','Restore both initially disconnected sites before either becomes isolated, and keep them connected at victory.'),
 'crown-stars':row(40,'roles5','Hold the Crown and dispatch from all five site roles.')
});
const count=(x)=>Array.isArray(x)?new Set(x).size:x instanceof Set?x.size:Number.isInteger(x)?x:0;
const has=(list,x)=>Array.isArray(list)?list.includes(x):list instanceof Set?list.has(x):false;
const list=x=>x instanceof Set?[...x]:Array.isArray(x)?x:[];
const n=x=>Number.isFinite(x)?x:0;
function tacticSatisfied(kind,t){
 const cut=n(t.cuts)>=1,restore=n(t.reconnects)>=1,g=n(t.goalsReinforced),roots=t.keptRoots===true,forge=n(t.peak?.forge),vault=n(t.peak?.vault);
 switch(kind){
  case 'goal1':return g>=1;case 'goal2':return g>=2;case 'goal3':return g>=3;
  case 'reinforce6':return n(t.reinforcedCount)>=6;
  case 'cut1':return cut;case 'cutRestore':return cut||restore;
  case 'cutRestoreBackdoor':return cut||restore||((t.seat==='teal'||t.seat==='copper')&&has(t.controlledIds,'backdoor-'+(t.seat==='teal'?'l':'r')));
  case 'forge50':return forge>=50;case 'forge60':return forge>=60;
  case 'rootsRoles4':return roots&&count(t.rolesSent)>=4;
  case 'bothRivals':return count(t.capturedFrom)>=2;
  case 'fast1':return n(t.fastSends)>=1;
  case 'rootsGoal2':return roots&&g>=2;
  case 'cutVault50':return cut||vault>=50;
  case 'roles5':return count(t.rolesSent)>=5;
  case 'goal2Forge50':return g>=2&&forge>=50;
  case 'rootsCutVault50':return roots&&(cut||vault>=50);
  case 'fastBoth':return list(t.fastEdges).some(id=>String(id).startsWith('gust-'))&&list(t.fastEdges).some(id=>String(id).startsWith('haven-'));
  case 'initialRecovery':return t.restoredStart===true&&t.initialIsolatedEvents===0;
  default:return false;
 }
}
/** trace must reflect actual paid orders/events, actual observed owned peak,
 * and immutable final state. initialIsolatedEvents counts only the original
 * two disconnected owned sites on Lonely Star, not unrelated losses.
 * remainingForce = final owned garrison+in-transit count, initial/generated
 * actual ledger totals; compare exact integer percentage without rounding.
 * A caller must verify actual result winner before passing won=true.
 */
export function evaluateCampaignStars(mapId,trace){
 const spec=REWARD_SPECS[mapId];
 const won=trace?.won===true&&trace?.reason!=='time-limit'&&trace?.reason!=='draw-empty';
 if(!won)return {stars:0,reserve:false,tactical:false};
 if(!spec)return {stars:1,reserve:false,tactical:false};
 const {remainingForce,initialForce,generatedForce}=trace,raised=initialForce+generatedForce;
 const reserve=Number.isSafeInteger(remainingForce)&&remainingForce>=0&&Number.isSafeInteger(initialForce)&&initialForce>=0&&Number.isSafeInteger(generatedForce)&&generatedForce>=0&&Number.isSafeInteger(raised)&&raised>0&&remainingForce*100>=raised*spec.reservePercent;
 const tactical=tacticSatisfied(spec.tactic,trace);
 return {stars:1+Number(reserve)+Number(tactical),reserve,tactical};
}
