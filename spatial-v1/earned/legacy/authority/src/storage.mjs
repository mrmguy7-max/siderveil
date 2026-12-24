import {MAP_IDS,TIERS,DOCTRINES} from './progression.mjs';
export const STORAGE_VERSION=1;
const PREFIX='siderveil.v1.';
const DIFFICULTIES=new Set(TIERS);
export const defaults=()=>({sound:true,music:true,reducedMotion:false,contrast:false,startPaused:false,speed:1,dragToSend:true,rankedLoadout:'basic',practiceLoadout:'basic'});
const MAPS=new Set(MAP_IDS);
const clone=v=>JSON.parse(JSON.stringify(v));
const object=v=>v&&typeof v==='object'&&!Array.isArray(v);
function parseRecord(raw,kind,validateActive){
  const r=JSON.parse(raw);
  if(!object(r)||r.version!==STORAGE_VERSION||r.kind!==kind)throw Error('Unsupported save version.');
  if(kind==='settings'){
    if(!object(r.value))throw Error('Invalid settings.');
    const value=defaults();for(const k of Object.keys(value)){const v=r.value[k]; if(typeof value[k]==='boolean'&&typeof v==='boolean')value[k]=v;else if(k==='speed'&&(v===1||v===2))value[k]=v;else if((k==='rankedLoadout'||k==='practiceLoadout')&&DOCTRINES.some(d=>d.id===v))value[k]=v;}
    return value;
  }
  if(kind==='ranked'){
    if(!object(r.stars))throw Error('Invalid ranked progress.');
    for(const [map,tiers] of Object.entries(r.stars)){
      if(!MAPS.has(map)||!object(tiers)||!Object.keys(tiers).every(d=>DIFFICULTIES.has(d))||!Object.values(tiers).every(n=>Number.isInteger(n)&&n>=0&&n<=3))throw Error('Invalid ranked record.');
    }
    if(r.records!==undefined){
      if(!object(r.records))throw Error('Invalid match records.');
      for(const [map,tiers] of Object.entries(r.records)){
        if(!MAPS.has(map)||!object(tiers))throw Error('Invalid record map.');
        for(const [tier,v] of Object.entries(tiers))if(!DIFFICULTIES.has(tier)||!object(v)||!Number.isSafeInteger(v.wins)||v.wins<1||!Number.isSafeInteger(v.bestTicks)||v.bestTicks<1||!(r.stars[map]?.[tier]>0))throw Error('Invalid recorded victory.');
      }
    }
  }
  if(r.active!==null){ if(!object(r.active)||!validateActive(r.active,kind,r))throw Error('Invalid battle record.');}
  return r;
}
export function storage(store,{validateActive=()=>false,canWrite=()=>true}={}){
  const blocked=new Set(), warnings=[],observed=new Map(),epochs=new Map();
  const warn=(kind,message)=>{const msg=kind+": "+message;if(!warnings.includes(msg))warnings.push(msg);};
  const clearWarn=kind=>{for(let i=warnings.length-1;i>=0;i--)if(warnings[i].startsWith(kind+": "))warnings.splice(i,1);};
  const empty=kind=>kind==='settings'?defaults():{version:STORAGE_VERSION,kind,...(kind==='ranked'?{stars:{}}:{}),active:null};
  const load=kind=>{
    let raw=null;
    try{raw=store.getItem(PREFIX+kind);observed.set(kind,raw);epochs.set(kind,store.getItem(PREFIX+'reset-epoch'));const value=raw===null?empty(kind):parseRecord(raw,kind,validateActive);blocked.delete(kind);clearWarn(kind);return value;}
    catch(e){
      // Known private prototype engine versions cannot restore under new rules.
      // Preserve original serialized bytes before clearing only that unsupported active battle.
      if(kind!=='settings'&&raw!==null){
        try{
          const original=JSON.parse(raw), prior=JSON.parse(original.active?.battle);
          if(['siderveil-slice-2','siderveil-slice-3','siderveil-doctrine-experiment-1','siderveil-campaign-core-1','siderveil-campaign-core-2'].includes(prior.rules)&&original.active?.kind===kind){
            const cleared={...original,active:null};parseRecord(JSON.stringify(cleared),kind,validateActive);
            if(!canWrite()){blocked.add(kind);warn(kind,'Older internal battle is incompatible; completed progress retained. Original bytes will be archived only with a safe write lock.');return cleared;}
            const archive=PREFIX+'legacy-'+kind+'-'+prior.rules, existing=store.getItem(archive);
            if(existing!==null&&existing!==raw)throw Error('A different legacy snapshot is already archived.');
            if(store.getItem(PREFIX+kind)!==raw)throw Error('Save changed.');store.setItem(archive,raw);const migrated=JSON.stringify(cleared);store.setItem(PREFIX+kind,migrated);observed.set(kind,migrated);blocked.delete(kind);
            warnings.push(kind+': Older internal battle archived because its rules changed. Completed progress retained.');
            return cleared;
          }
        }catch{}
      }
      blocked.add(kind);warn(kind,e.message+' Existing bytes retained; writes blocked.');return empty(kind);
    }
  };
  const write=(kind,value)=>{
    if(blocked.has(kind)||!canWrite())return false;
    try{const raw=JSON.stringify(kind==='settings'?{version:STORAGE_VERSION,kind,value}:value);parseRecord(raw,kind,validateActive);if(!observed.has(kind)||store.getItem(PREFIX+kind)!==observed.get(kind)||store.getItem(PREFIX+'reset-epoch')!==epochs.get(kind))throw Error('Save changed in another tab; original retained.');store.setItem(PREFIX+kind,raw);if(store.getItem(PREFIX+kind)!==raw)throw Error('Save could not be verified.');observed.set(kind,raw);clearWarn(kind);return true;}
    catch(e){warn(kind,e.message+' Unable to save.');return false;}
  };
  const reset=()=>{
    if(!canWrite())return false;try{const epoch=globalThis.crypto?.randomUUID?.()??String(Date.now())+':'+Math.random();store.setItem(PREFIX+'reset-epoch',epoch);if(store.getItem(PREFIX+'reset-epoch')!==epoch)throw Error('Reset boundary could not be verified.');}catch(e){warn('reset',e.message);return false;}const failures=[];for(const k of ['ranked','practice','legacy-ranked-siderveil-slice-2','legacy-ranked-siderveil-slice-3','legacy-practice-siderveil-slice-2','legacy-practice-siderveil-slice-3','legacy-ranked-siderveil-doctrine-experiment-1','legacy-practice-siderveil-doctrine-experiment-1','legacy-ranked-siderveil-campaign-core-1','legacy-practice-siderveil-campaign-core-1','legacy-ranked-siderveil-campaign-core-2','legacy-practice-siderveil-campaign-core-2']){try{store.removeItem(PREFIX+k);blocked.delete(k);observed.set(k,null);clearWarn(k);}catch(e){failures.push(k);warnings.push(k+': '+e.message);}}
    return failures.length===0;
  };
  return {load,write,reset,warnings,blocked,identity:kind=>observed.get(kind),currentIdentity:kind=>store.getItem(PREFIX+kind)};
}
export function recordVictory(record,map,difficulty,stars,details=null){
  if(record.kind!=='ranked'||!DIFFICULTIES.has(difficulty)||!Number.isInteger(stars)||stars<1||stars>3||!MAPS.has(map))throw Error('Invalid ranked win.');
  const next=clone(record);next.stars[map] ||= {};next.stars[map][difficulty]=Math.max(next.stars[map][difficulty]||0,stars);if(details!==null){if(!Number.isSafeInteger(details.ticks)||details.ticks<1)throw Error('Invalid victory time.');next.records ||= {};next.records[map] ||= {};const previous=next.records[map][difficulty];next.records[map][difficulty]={wins:(previous?.wins||0)+1,bestTicks:Math.min(previous?.bestTicks??Infinity,details.ticks)};}next.active=null;return next;
}
