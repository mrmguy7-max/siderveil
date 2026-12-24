export const UNIFIED_RULES='siderveil-free-space-skills-3';
export const OVERDRIVE_RULES='siderveil-free-space-skills-4';
export const OBJECTIVE_SUPPORT_RULES='siderveil-free-space-skills-5';
export const isObjectiveSupport=s=>s?.rules===OBJECTIVE_SUPPORT_RULES;
export const isOverdrive=s=>s?.rules===OVERDRIVE_RULES;
export const isUnified=s=>s?.rules===UNIFIED_RULES||isOverdrive(s)||isObjectiveSupport(s);
export function overdriveStats(s,owner,stats){if(!isOverdrive(s)||owner!==s.config.treePlayer)return stats;return {...stats,rate:stats.rate*s.config.treeOverdrive,cap:Math.floor(stats.cap*1.5)};}
export const TREE_BRANCHES=Object.freeze({weave:Object.freeze({base:'relay-surge',advanced:'foldspace'}),bloom:Object.freeze({base:'accelerate',advanced:'starforge'}),aegis:Object.freeze({base:'ward',advanced:'horizon'})});
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b),fail=m=>{throw Error(m)},sort=(a,b)=>a<b?-1:a>b?1:0;
export function normalizeUnified(o,owners){
 if(o.treeMode===undefined)return null;
 if(!['normal','sandbox'].includes(o.treeMode)||o.development!=='pilot'||o.dispatchMode!=='staggered'||!o.treeLoadouts||typeof o.treeLoadouts!=='object'||Array.isArray(o.treeLoadouts)||Object.keys(o.treeLoadouts).some(k=>!owners.includes(k)))fail('tree configuration');
 const repeat=o.treeRepeat??false,unbound=o.treeUnbound??false;if(typeof repeat!=='boolean'||typeof unbound!=='boolean'||repeat&&unbound||((repeat||unbound)&&o.treeMode!=='sandbox')||(repeat||unbound)&&!owners.includes(o.treePlayer)||!(repeat||unbound)&&o.treePlayer!==undefined)fail('tree sandbox authority');
 const treeLoadouts={},skillLoadouts={},advancedLoadouts={};
 for(const owner of owners.slice().sort(sort)){const raw=o.treeLoadouts[owner]??[];if(!Array.isArray(raw)||raw.some(x=>!x||Object.keys(x).sort().join(',')!=='branch,stage'||!Object.hasOwn(TREE_BRANCHES,x.branch)||!Number.isInteger(x.stage)||x.stage<1||x.stage>4)||new Set(raw.map(x=>x.branch)).size!==raw.length||o.treeMode==='normal'&&raw.length>1)fail('tree branch conflict');
 const rows=raw.map(x=>({branch:x.branch,stage:x.stage})).sort((a,b)=>sort(a.branch,b.branch));treeLoadouts[owner]=rows;skillLoadouts[owner]=rows.map(x=>TREE_BRANCHES[x.branch].base).sort(sort);advancedLoadouts[owner]=Object.fromEntries(rows.filter(x=>x.stage>1).map(x=>[TREE_BRANCHES[x.branch].advanced,x.stage-1]).sort((a,b)=>sort(a[0],b[0])));}
 const support=o.treeObjectiveSupport;if(support!==undefined&&(support!==true||o.treeMode!=='normal'||repeat||unbound||o.treeOverdrive!==undefined))fail('objective support requires explicit normal mode');
 const boost=o.treeOverdrive;if(boost!==undefined&&(![2,3].includes(boost)||!unbound||o.treeMode!=='sandbox'||treeLoadouts[o.treePlayer].length!==3||treeLoadouts[o.treePlayer].some(x=>x.stage!==4)))fail('Overdrive requires all three max branches in Unbound Sandbox');
 const out={treeMode:o.treeMode,treeLoadouts,treeRepeat:repeat,treeUnbound:unbound,...(boost!==undefined?{treeOverdrive:boost}:{}),...(support?{treeObjectiveSupport:true}:{}),...(repeat||unbound?{treePlayer:o.treePlayer}:{}),skillMode:o.treeMode,skillLoadouts,advancedMode:o.treeMode,advancedLoadouts,advancedRepeat:repeat,...(repeat?{advancedRepeatOwner:o.treePlayer}:{}),advancedUnlimited:unbound,...(unbound?{advancedUnlimitedOwner:o.treePlayer}:{})};
 for(const k of ['skillMode','skillLoadouts','advancedMode','advancedLoadouts','advancedRepeat','advancedRepeatOwner','advancedUnlimited','advancedUnlimitedOwner'])if(o[k]!==undefined&&!same(o[k],out[k]))fail('derived tree authority mismatch');
 return out;
}
export const basicUnlimited=(s,owner)=>isUnified(s)&&s.config.treeUnbound&&s.config.treePlayer===owner;
export const basicRepeat=(s,owner)=>isUnified(s)&&s.config.treeRepeat&&s.config.treePlayer===owner;
