/* Same exact advance batching semantics as previous replayExact, with progress yield. */
export function* replayBatches(initial,journal,apply,check,tickOf){
 let s=initial;
 for(let i=0;i<journal.length;){
  const j=journal[i];check(j);const a=j.action;
  if(a.kind!=='advance'){s=apply(s,a,j.offer).state;s.journal=[];i++;yield {processed:i,total:journal.length};continue;}
  const start=tickOf(s),launch=a.launch;let ticks=0,count=0,last=0;
  while(i+count<journal.length){const next=journal[i+count];if(next.action?.kind!=='advance'||next.action.launch!==launch)break;check(next);
   const k=next.action.ticks;if(Object.keys(next.action).sort().join(',')!=='kind,launch,ticks'||!Number.isSafeInteger(k)||k<1||k>200)throw Error('Malformed advance journal');
   if(ticks+k>200)break;last=k;ticks+=k;count++;}
  if(!count)throw Error('No advance rows');const r=apply(s,{kind:'advance',launch,ticks});if(r.effect.result&&r.effect.tick<=start+ticks-last)throw Error('Advance after terminal');
  s=r.state;s.revision+=count-1;s.journal=[];i+=count;yield {processed:i,total:journal.length};
 }
 s.journal=journal;return s;
}
