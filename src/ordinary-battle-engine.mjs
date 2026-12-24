// Explicit ordinary-battle rule dispatch. Legacy remains the default.
import * as legacy from './core.mjs';
import * as glass from './glass-core-v1.mjs';
export const LEGACY_RULES=legacy.RULES, GLASS_RULES=glass.RULES;
export const {HZ,MAPS}=legacy;
const byRules=new Map([[LEGACY_RULES,legacy],[GLASS_RULES,glass]]);
export const adaptiveAvailable=(mapId,difficulty,supplyPercent=70)=>mapId==='glass-reservoir'&&['standard','expert'].includes(difficulty)&&supplyPercent===70;
export const adaptiveBattle=b=>!!(b?.rules===GLASS_RULES&&adaptiveAvailable(b.map?.id,b.config?.difficulty,b.config?.supplyPercent)&&b.map.player==='teal'&&b.config.ai.teal===null&&b.config.ai.copper?.difficulty===b.config.difficulty&&b.config.ai.copper?.policy==='expansion');
export const rulesFor=(b)=>byRules.has(b?.rules)?b.rules:null;
const engine=b=>{const e=byRules.get(b?.rules);if(!e)throw Error('Unknown ordinary battle rules.');return e};
export function init(map,opts){return legacy.init(map,opts)}
export function initForRules(rules,map,opts){const e=byRules.get(rules);if(!e)throw Error('Unknown ordinary battle rules.');const s=e.init(map,opts);if(rules===GLASS_RULES&&!adaptiveBattle(s))throw Error('Adaptive Expansion is available only in the compatible Glass Reservoir Skirmish.');return s}
export function restore(raw){try{const peek=typeof raw==='string'?JSON.parse(raw):raw,e=byRules.get(peek?.rules);if(!e)return null;const b=e.restore(raw);return peek.rules===GLASS_RULES&&!adaptiveBattle(b)?null:b;}catch{return null}}
export function serialize(b){return engine(b).serialize(b)}
export function replay(b){return engine(b).replay(b)}
export function view(b){return engine(b).view(b)}
export function step(b,...a){return engine(b).step(b,...a)}
export function submit(b,...a){return engine(b).submit(b,...a)}
export function quoteTransfer(b,...a){return engine(b).quoteTransfer(b,...a)}
export function endReport(b){return engine(b).endReport(b)}
export function edgePreview(b,...a){return engine(b).edgePreview(b,...a)}
export function hasForces(b,...a){return engine(b).hasForces(b,...a)}
