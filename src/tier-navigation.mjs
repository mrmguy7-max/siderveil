import {TIERS} from './progression.mjs';
// Only Chronicle's actual tier-based progression destinations use this contract.
export const TIERED_DOCUMENTS=Object.freeze(['expeditions.html','trials.html','conclave.html','siege.html','ascendant.html','fracture.html']);
export function initialProgressionTier(search){const q=new URLSearchParams(search),values=q.getAll('tier');return values.length===1&&TIERS.includes(values[0])?values[0]:'standard';}
export function progressionTierLink(doc,tier){if(!TIERED_DOCUMENTS.includes(doc)||!TIERS.includes(tier))throw Error('Unknown progression destination or tier');return './'+doc+'?tier='+encodeURIComponent(tier);}
