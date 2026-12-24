import {CONCLAVES} from './conclave-catalog.mjs';
// The campaign catalogue owns itinerary/briefs, not battle maps or interpreters.
const freeze=x=>{if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x)}return x};
export const FRACTURE_TIERS=freeze(['learning','standard','expert']);
// WEFT_LEGACY is a private migration-only exact pre-keystone contract.
export const WEFT_LEGACY=freeze({id:'shattered-weft',revision:1,title:'The Shattered Weft',seed:197604121,brief:'Competing factions tear the supply spine. Choose the ridge or the exposed passage, then secure the fractured accord.',
 operations:{
  opener:{id:'opener',title:'The Broken Spine',fronts:['weft-opening-1','weft-opening-2']},
  anchor:{id:'anchor',title:'The Anchor Covenant',fronts:['weft-anchor-1','weft-anchor-2'],mark:'anchor',consequence:'The climax begins at the sheltered ridge. The same reserve and force are committed.'},
  passage:{id:'passage',title:'The Passage Covenant',fronts:['weft-passage-1','weft-passage-2'],mark:'passage',consequence:'The climax begins at the exposed current. The same reserve and force are committed.'},
  climax:{id:'climax',title:'The Fracture Accord',fronts:['weft-climax-1','weft-climax-2','weft-climax-3']}
 }});

export const FRACTURE_ACTS=freeze([{id:'fracture-accord-act-1',title:'The Fracture Accord',subtitle:'Act I',sealLabel:'Accord Seal',routeLabel:'Two Paths'}]);
const ACT=FRACTURE_ACTS[0].id;
export const WEFT=freeze({...WEFT_LEGACY,actId:ACT,qualification:'qualified',palette:'cyan-gold-rift',
 entryPolicy:{'weft-climax-1':'branch'},
 rankedSignatureRequired:['weft-opening-2','weft-climax-3'],
 operations:{...WEFT_LEGACY.operations,
  anchor:{...WEFT_LEGACY.operations.anchor,consequence:'Anchor selects the sheltered ridge at The Last Junction, then the Anchor entry of The Sable Current. Starting force and supply budget are unchanged.'},
  passage:{...WEFT_LEGACY.operations.passage,consequence:'Passage selects the exposed current at The Last Junction, then the Passage entry of The Sable Current. Starting force and supply budget are unchanged.'}
 }});
const op=(id,title,fronts,extra={})=>({id,title,fronts,...extra});
const branch=(id,title,fronts,consequence)=>op(id,title,fronts,{mark:id,consequence});
export const SABLE=freeze({id:'sable-current',revision:1,title:'The Sable Current',seed:287031517,actId:ACT,qualification:'qualified',palette:'indigo-plasma',brief:'Read the phase-offset currents, secure a route, and pay the price of crossing before the drift consumes the supply line.',
 operations:{
  opener:op('opener','Read the Current',['sable-opening-1','sable-opening-2','sable-opening-3']),
  anchor:branch('anchor','Sheltered Undertow',['sable-anchor-1','sable-anchor-2'],'Anchor selects the sheltered entry at the Sable climax and the Anchor approach to Litany of Ash. Equal starting forces.'),
  passage:branch('passage','The Open Current',['sable-passage-1','sable-passage-2'],'Passage selects the exposed entry at the Sable climax and the Passage approach to Litany of Ash. Equal starting forces.'),
  climax:op('climax','The Sable Crossing',['sable-climax-1','sable-climax-2','sable-climax-3'])
 },entryPolicy:{'sable-opening-1':'previous','sable-climax-1':'branch'},rankedSignatureRequired:['sable-opening-2','sable-climax-2']});
export const LITANY=freeze({id:'litany-of-ash',revision:1,title:'Litany of Ash',seed:390741623,actId:ACT,qualification:'qualified',palette:'ember-white-filament',brief:'Race the relief crossings and rebuild from the fractured embers. Your earlier accords determine the ground beneath the final approach.',
 operations:{
  opener:op('opener','The First Ember',['ash-opening-1','ash-opening-2']),
  anchor:branch('anchor','The Ashen Bastion',['ash-anchor-1','ash-anchor-2','ash-anchor-3'],'Anchor selects a defensible but exposed ridge entry at the climax, without changing total starting force.'),
  passage:branch('passage','The Ember Bypass',['ash-passage-1','ash-passage-2','ash-passage-3'],'Passage selects a faster but exposed bypass entry at the climax, without changing total starting force.'),
  climax:op('climax','The Litany',['ash-climax-1','ash-climax-2','ash-climax-3'])
 },entryPolicy:{'ash-opening-1':'previous','ash-climax-1':'branch','ash-climax-3':'majority'},rankedSignatureRequired:['ash-opening-2','ash-climax-3']});
export const FRACTURE_THEATRES=freeze([WEFT,SABLE,LITANY]);
export const fractureTheatre=id=>FRACTURE_THEATRES.find(x=>x.id===id)??null;
export const fractureTheatreForFront=id=>FRACTURE_THEATRES.find(t=>Object.values(t.operations).some(o=>o.fronts.includes(id)))??null;
export const FRACTURE_FRONT_BRIEFS=freeze([
 {"id":"weft-opening-1","title":"The Severed Bead","kind":"single","brief":"Secure Split Forge while defending the exposed Distant Bead. A relay alone cannot win. The recharted entry links the exposed relay directly to the contested Forge rather than the Bastion."},
 {"id":"weft-opening-2","title":"Repair the Broken Spine","kind":"multi","brief":"Reconnect the isolated Cut Bead Relay or race the exposed Crown. After earning the connected Circuit, pay the distinct Crest and Deep Vault quotas; capture alone does not finish."},
 {"id":"weft-anchor-1","title":"The Anchor Threshold","kind":"single","brief":"The contested Bastion is the hold objective. The southern threshold opens a separate reinforcement path and the rival has a credible upper approach. Rechart opens an additional direct Step-to-Bastion approach and Vault-to-threshold route, but removes the upper bridge and Forge-Step reinforcement link."},
 {"id":"weft-anchor-2","title":"A Circuit With Two Hearts","kind":"multi","brief":"Race the upper and lower flank Relays to finance connected score, then contribute to both South Depot and central Braided Vault; competing sides can cut the approaches or deny the central payment. No extra stat or automatic reward."},
 {"id":"weft-passage-1","title":"Through the Shallow Window","kind":"single","brief":"Two offset Relay lanes race through real fast windows. A timed departure may beat the direct safer route. Secure connected score, not simply a fast crossing."},
 {"id":"weft-passage-2","title":"The Chart and the Toll","kind":"multi","brief":"Claim connected chart score from the exposed and counter relays before paying a light Service deposit and the much larger Remote toll. Rival can take the far Wall to deny your descent."},
 {"id":"weft-climax-1","title":"The Last Junction","kind":"single","brief":"Take the rival Junction Forge and the exposed relay behind it. Anchor approaches through the central Bastion; Passage offers a longer upper route. Each can rechart one exposed arrival without adding force."},
 {"id":"weft-climax-2","title":"Reopen the Twin Crossings","kind":"multi","brief":"Supply both severed Relay Claims to earn shared reserve crossings. Then take opposing original roots; first-relief matters but ordinary battle remains playable after the other side opens gates."},
 {"id":"weft-climax-3","title":"The Unspun Islands","kind":"multi","brief":"Earn real supplied score across unequal islands; a narrow high route serves one Vault and a broader low route serves the larger Basin payment. Secure the two deposits independently."},
 {"id":"sable-opening-1","title":"Where the Current Parts","kind":"single","brief":"Earn connected Circuit score on the Upper Slip and Lower Ebb Relays. Earlier Anchor mark arrives behind the Reef through a steady approach; Passage reaches the exposed opening through a short true fast window. Rechart changes access, never deployed strength."},
 {"id":"sable-opening-2","title":"Moorings in the Dark","kind":"multi","brief":"Reconnect the severed buoy to the live Circuit, contest Indigo/Current relays, then make distinct real deposits at the Upper and Lower Vaults. Phase-offset shortcuts compete with steadier paths; the lower Bastion protects a longer supply choice."},
 {"id":"sable-opening-3","title":"The Concord Toll","kind":"single","brief":"A single central Concord Toll must be paid while retaining a defender garrison. Choose sustained safe Cut Relay reinforcements, or race opposing timed barriers. Enemy can seize the same toll; unlike the paired Market, every commitment is concentrated in one threatened site."},
 {"id":"sable-anchor-1","title":"The Sheltered Mooring","kind":"single","brief":"Defend the sheltered Depot while winning the neutral Beacon. Rival can cut the wall or race the current to the Beacon; Rechart opens a lower timed support connection but sacrifices the upper Forge fast lane."},
 {"id":"sable-anchor-2","title":"The Twin Moorings","kind":"multi","brief":"Reconnect the upper and lower cut Moorings; the southern fast departure helps but is not mandatory. First real supplied relief opens two shared routes across the rival roots. Finish taking both original rival Cores, defend your restored reserves and retain first-relief signature."},
 {"id":"sable-passage-1","title":"The Market on the Ebb","kind":"multi","brief":"Secure two distinct Vaults and pay a lighter Service toll and larger exposed Market toll, preserving garrison. Rechart keeps the Service route, exchanges Forge-to-Market window for the longer Dock-to-Market window and adds Channel support, making reserve allocation a different decision. Both tolls remain mandatory."},
 {"id":"sable-passage-2","title":"The Far Shunt","kind":"multi","brief":"Connected Exposed Current and South Ebb Relay score unlocks payment. Service Depot remains on your side while the Remote Passage Vault is beyond a timed Shunt or a steady lower Reserve route. The rival can close either supply line."},
 {"id":"sable-climax-1","title":"The Ferryman’s Divide","kind":"single","brief":"Maintain simultaneous control of High and Low Bridge Relays. Anchor takes the sheltered steady approach; Passage has exposed rapid windows. Rechart offers a different cross-bridge reinforcement approach without changing force. Either bank can counterattack the other."},
 {"id":"sable-climax-2","title":"The Opposed Banks","kind":"multi","brief":"Fight independently for supplied Upper, Midstream and Lower River score. Once earned, finance the sheltered Windward and more exposed Leeward Vaults, with distinct guards and opposing bank supply. One captured Relay or one paid Vault cannot finish both phases."},
 {"id":"sable-climax-3","title":"The Tide Turns","kind":"multi","brief":"Race two genuinely neutral claims on alternating tide windows; first supplied dual relief opens shared reserve crossings, then fight for both actual original rival roots. Timed gates change departure opportunity, not the victory clock."},
 {"id":"ash-opening-1","title":"The Threefold Vigil","kind":"single","brief":"Contest the Altar and Choir simultaneously. Two rivals approach from separate flanks, and the third reservoir gives them a disputed shortcut. The prior Anchor mark links the upper Kiln to the central Vault, Passage links the lower Bridge; rechart trades a direct home reinforcement route for the complementary entry. No army or resource changes."},
 {"id":"ash-opening-2","title":"The Rival Litany","kind":"multi","brief":"Two rival doctrines race to score the twin Bell relays. Reconnect the Last Bell while defending the First. Only after Circuit qualification can the paired distinct offerings be paid, with both rival paths still contested."},
 {"id":"ash-anchor-1","title":"Relief of the Ashen Enclave","kind":"multi","brief":"Connect both initially isolated Pilgrim relays to open the shared rear gates. Either faction can earn first relief, but the true signature is first relief by you followed by physical capture and supply of both rival roots. Rechart changes the supply route, not the units."},
 {"id":"ash-anchor-2","title":"Hold the Lonely Keep","kind":"single","brief":"The Lonely Keep begins isolated. Establish a physical link while pressuring the High Keep, and guard the lower supply bypass. Neither capture alone nor a detached Bastion is sufficient."},
 {"id":"ash-anchor-3","title":"Choir of Cut Bells","kind":"single","brief":"Score connected ownership across three Bells. Rival contenders can fight across the eastern reserve; deny their links rather than exhaust armies by direct Core attacks."},
 {"id":"ash-passage-1","title":"The Divided Offering","kind":"multi","brief":"Two rival forces contest different reliquaries. Pay the separate quotas by committing actual crews from supplied Vaults; capture and conquest are not equivalent to an offering. Rechart shifts the northern approach from direct Bastion to relay reinforcement."},
 {"id":"ash-passage-2","title":"The Obol Crossing","kind":"single","brief":"Capture and supply the Obol Vault, then commit actual units. A high Relay rush is fast but exposed to the rival; a lower Bastion approach takes longer yet protects outgoing reserve."},
 {"id":"ash-passage-3","title":"The Two Counterclaims","kind":"single","brief":"Two seals must be held together against rivals approaching from different ends. Opposite fast departures are optional ways to beat reinforcement; the central Ash Kiln offers a stable but contested route."},
 {"id":"ash-climax-1","title":"The Choir of Ash","kind":"single","brief":"The selected branch grants a real upper or lower Crown approach at the expense of a direct central supply connection. Rival units can contest from either end; capture and maintain physically connected scoring."},
 {"id":"ash-climax-2","title":"The Last Relief","kind":"multi","brief":"Restore separated Seals to open shared rear gates. This last relief must then convert to physical root pressure. The rival can open the gate first; a later ordinary victory is not a first-relief signature."},
 {"id":"ash-climax-3","title":"Litany of Ash","kind":"multi","brief":"The final advanced rival positional battle follows the prior two theatre branch majority. Score the Circuit across the two Litany relays, then complete both paid offerings while maintaining supply and balancing the rivals. Branch marks change direct reserve access; no stat advantage."}
 ]);
export const fractureBrief=id=>FRACTURE_FRONT_BRIEFS.find(x=>x.id===id)??null;
export const fractureRankedUnlocked=(conclave,tier)=>{
 const i=FRACTURE_TIERS.indexOf(tier);
 return i>=0&&CONCLAVES.some(op=>op.routes.some(route=>FRACTURE_TIERS.slice(i).some(t=>{
 const r=conclave?.records?.[op.id]?.[route.id]?.[t];return Number.isSafeInteger(r?.wins)&&r.wins>=1&&Number.isSafeInteger(r.signatureWins)&&Number.isSafeInteger(r.fallbackWins)&&r.signatureWins>=0&&r.fallbackWins>=0&&r.signatureWins+r.fallbackWins===r.wins&&Number.isSafeInteger(r.bestTicks)&&r.bestTicks>=1&&typeof r.lastRunId==='string'&&r.lastRunId.length>0&&['signature','fallback'].includes(r.lastVariant)&&((r.lastVariant==='signature'&&r.signatureWins>=1)||(r.lastVariant==='fallback'&&r.fallbackWins>=1));
 })));
};
