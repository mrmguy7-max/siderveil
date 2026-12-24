/** Progression metadata only: one active doctrine, no cumulative bonuses. */
export const DOCTRINE_TREE=Object.freeze([
 {id:'basic',branch:'plain',title:'Plain',afterSector:0,parent:null,benefit:'No modifiers',cost:'No modifiers'},
 {id:'logistics',branch:'weave',title:'Long Thread',afterSector:1,parent:null,requiresRole:'forge',benefit:'Supply grace 8s instead of 5s',cost:'Connected Forge production −0.135/s'},
 {id:'echo-root',branch:'weave',title:'Echo Root',afterSector:2,parent:'logistics',requiresRole:'relay',benefit:'Cut production penalty reduced by 10 percentage points',cost:'Relay outbound time 95% instead of 85% of edge time'},
 {id:'expansion',branch:'bloom',title:'First Bloom',afterSector:1,parent:null,benefit:'Neutral defense coefficient −10%',cost:'Core production cap 55 instead of 65'},
 {id:'open-crucible',branch:'bloom',title:'Open Crucible',afterSector:2,parent:'expansion',requiresRole:'forge',benefit:'Connected Forge production +0.15/s',cost:'Forge production cap 35 instead of 45'},
 {id:'fortification',branch:'aegis',title:'Stone Ward',afterSector:1,parent:null,requiresRole:'bastion',benefit:'Bastion defense 1.65 instead of 1.5',cost:'Bastion production 0.40/s instead of 0.55/s'},
 {id:'deep-anchor',branch:'aegis',title:'Deep Anchor',afterSector:3,parent:'fortification',requiresRole:'vault',benefit:'Vault defense 1.10 instead of 1.00',cost:'Outbound Vault travel takes 10% longer'}
].map(Object.freeze));
/** Highest earned completed sector, independently derived by app from its medals.
 * Difficulty counts as achievement, no XP/currency/permanent bonus. Map role absence
 * should be clearly disabled, not a hidden penalty on a choice that does nothing. */
export function availableDoctrines(completedSector,map){
 if(!Number.isInteger(completedSector)||completedSector<0||completedSector>4)throw new RangeError('invalid completed sector');
 return DOCTRINE_TREE.map(d=>({...d,available:completedSector>=d.afterSector&&(!d.requiresRole||map.nodes.some(n=>n.type===d.requiresRole)),unlocked:completedSector>=d.afterSector}));
}
