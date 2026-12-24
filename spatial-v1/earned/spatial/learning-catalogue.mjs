import {chapter} from './spatial-opening-chapter.mjs';
import {createObjectiveRegistry} from './spatial-objective.mjs';
export const LEARNING_RULES='siderveil-spatial-learning-chapter-2';
const freeze=x=>{if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x)}return x},cp=x=>JSON.parse(JSON.stringify(x));
export const LEARNING_SELECTION=freeze({
 'spatial-emberlight':{variant:'reserve6',suffix:'r6',reserve:6,cadence:null},
 'spatial-cinder-fork':{variant:'blend',suffix:'b4',reserve:4,cadence:40},
 'spatial-ashen-anchor':{variant:'blend',suffix:'b4',reserve:4,cadence:40},
 'spatial-crosswind-basin':{variant:'pace40',suffix:'p40',reserve:0,cadence:40},
 'spatial-null-inscription':{variant:'blend',suffix:'b4',reserve:4,cadence:40},
 'spatial-crown-of-ashes':{variant:'baselineLearning',suffix:'base',reserve:0,cadence:null}
});
export const LEARNING_SPECS=freeze(chapter.catalogue.map(old=>{const v=LEARNING_SELECTION[old.id],s=cp(old);s.id='learn-'+old.id.replace('spatial-','')+'-'+v.suffix+'-v1';s.map.id=s.id;s.revision=1;const playerCore=s.map.sites.find(n=>n.owner==='teal'&&n.type==='core');playerCore.units+=v.reserve;if(v.cadence)s.rivalPolicy.cadence=v.cadence;s.learningCandidate={source:old.id,sourceRevision:old.revision,variant:v.variant,reserve:v.reserve,cadence:s.rivalPolicy.cadence};return s}));
export const learningChapter=createObjectiveRegistry(LEARNING_SPECS);
export const learningId=base=>LEARNING_SPECS.find(x=>x.learningCandidate.source===base)?.id??null;
