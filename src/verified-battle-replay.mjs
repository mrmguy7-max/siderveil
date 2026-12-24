// Each engine has its own verified replay cache. Cache only exact fully verified
// checkpoints; never accept a suffix without replaying it and comparing the full state.
export function createVerifiedReplay({init,step,submit,maxEntries=12,maxChars=5*1024*1024}){
 const entries=[];let chars=0;
 const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 return s=>{
  const raw=JSON.stringify(s),config=JSON.stringify([s.map,s.config]),commands=s.commands.filter(c=>c.origin==='player');
  const exact=entries.find(e=>e.raw===raw);if(exact)return true;
  const base=entries.filter(e=>e.config===config&&e.tick<=s.tick&&e.commands.length<=commands.length&&(commands[e.commands.length]?.tick??Infinity)>=e.tick&&e.commands.every((c,i)=>same(c,commands[i]))).sort((a,b)=>b.tick-a.tick||b.commands.length-a.commands.length)[0];
  let t=base?JSON.parse(base.raw):init(s.map,s.config);
  for(const c of commands.slice(base?.commands.length??0)){
   if(c.tick<t.tick||t.result)throw Error('invalid replay timeline');
   step(t,c.tick-t.tick);if(!submit(t,c).ok)throw Error('replay rejected command');
  }
  step(t,s.tick-t.tick);
  if(JSON.stringify(t)!==raw)return false;
  // Retain only verified data, capped by total characters and entry count.
  if(raw.length<=maxChars){entries.push({raw,config,tick:s.tick,commands:JSON.parse(JSON.stringify(commands))});chars+=raw.length;
   while(entries.length>maxEntries||chars>maxChars)chars-=entries.shift().raw.length;
  }return true;
 };
}


// Exact raw-state cache for higher-level restore adapters. Results are private
// immutable JSON text; callers get a fresh copy so their mutations cannot poison it.
export function createExactInspection(restore,{maxEntries=3,maxChars=4*1024*1024}={}){
 const entries=[];let chars=0;
 return raw=>{
  if(typeof raw!=='string')return restore(raw);
  const i=entries.findIndex(e=>e.raw===raw);
  if(i>=0){const e=entries.splice(i,1)[0];entries.push(e);return JSON.parse(e.state);}
  const s=restore(raw);if(!s)return s;
  const state=JSON.stringify(s),size=raw.length+state.length;if(size<=maxChars){entries.push({raw,state,size});chars+=size;while(entries.length>maxEntries||chars>maxChars)chars-=entries.shift().size;}
  return s;
 };
}
