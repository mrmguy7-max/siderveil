export const MASTERY_RULES='siderveil-spatial-mastery-proof-1';
const freeze=x=>{if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x)}return x};
export const FIRST_SECTION=freeze({id:'opening-section-learning-v2',bonusInsight:1,levels:[
 {map:'learn-emberlight-r6-v1',criteria:[{kind:'intended-hold',label:'Secure the supplied Relay hold'},{kind:'time',ticks:900,label:'Win within 45 seconds'}]},
 {map:'learn-cinder-fork-b4-v1',criteria:[{kind:'time',ticks:1500,label:'Win within 75 seconds'},{kind:'preserved',permille:300,label:'Preserve at least 30% of your forces'}]},
 {map:'learn-ashen-anchor-b4-v1',criteria:[{kind:'intended-hold',label:'Secure both supplied Relay holds'},{kind:'preserved',permille:300,label:'Preserve at least 30% of your forces'}]},
 {map:'learn-crosswind-basin-p40-v1',criteria:[{kind:'time',ticks:1000,label:'Win within 50 seconds'},{kind:'preserved',permille:330,label:'Preserve at least 33% of your forces'}]},
 {map:'learn-null-inscription-b4-v1',criteria:[{kind:'intended-hold',label:'Secure the supplied Vault hold'},{kind:'preserved',permille:400,label:'Preserve at least 40% of your forces'}]},
 {map:'learn-crown-of-ashes-base-v1',criteria:[{kind:'intended-hold',label:'Secure both supplied Relay holds'},{kind:'preserved',permille:500,label:'Preserve at least 50% of your forces'}]}
]});
export const THRESHOLD_CONFIRM_SEEDS=Object.freeze([17,43,83,131]);
// Pure display/scoring hypothesis. No authority or receipt award here. Caller must
// supply actual verified terminal and conservation ledger before any future rank.
export function scoreVerifiedFacts(map,f){const row=FIRST_SECTION.levels.find(x=>x.map===map);if(!row)throw Error('Unapproved mastery map');const ints=['tick','initial','generated','lost','present','invested','paidOrders'];if(!f||ints.some(k=>!Number.isSafeInteger(f[k])||f[k]<0)||f.initial+f.generated!==f.lost+f.present+f.invested)throw Error('Wrong conservation');if(f.winner!=='teal')return {stars:0,criteria:[false,false,false]};if(!f.paidOrders)throw Error('No paid movement');const total=f.initial+f.generated;if(!Number.isSafeInteger(total)||total<=0)throw Error('No forces');const checks=row.criteria.map(c=>c.kind==='time'?f.tick<=c.ticks:c.kind==='intended-hold'?f.reason==='hold'&&f.signature===true:1000*(total-f.lost)>=c.permille*total);return {stars:1+checks.filter(Boolean).length,criteria:[true,...checks]};}
