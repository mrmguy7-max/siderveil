export function offerTerms(q){
 return q?.ok?JSON.stringify([q.owner,q.source,q.target,q.pct,q.total,q.eta,q.transfers?.map(t=>[t.source,t.target,t.edgeId,t.count,t.eta])]):null;
}
export const sameOffer=(a,b)=>a!==null&&a!==undefined&&a===b;
export function quoteMessage(reason){
 return ({"unreachable-or-empty":"No route or no units to send.","stale-quote":"Dispatch estimate changed. Review and Send again."})[reason]||"Choose a linked destination.";
}

// A window's nextChange is an absolute simulation tick, not a duration.
// Round up to tenths so the last half-tenth never reads zero before the transition.
export function timedWindowMessage(front,source,target){
 const w=front?.edges?.find(e=>e.from===source&&e.to===target||e.to===source&&e.from===target)?.currentWindow;
 if(!w||!Number.isFinite(front.tick)||!Number.isFinite(w.nextChange))return '';
 const remaining=Math.ceil(Math.max(0,w.nextChange-front.tick)/2)/10;
 return `${w.fast?'Fast':'Normal'} window; changes in ${remaining.toFixed(1)}s.`;
}
export const frontAttemptTime=f=>`${((f?.result?.tick??f?.tick??0)/20).toFixed(1)}s`;
export const securedFrontTime=receipts=>`${((receipts??[]).reduce((sum,r)=>sum+(r.result?.tick??0),0)/20).toFixed(1)}s`;
export function outcomeLabel(reason){
 return ({'relief-roots':'Both opposing roots captured',sequence:'Circuit and both Vaults secured',conquest:'All opposing forces eliminated', 'time-limit':'Time limit reached',eliminated:'No sites or fleets remaining',hold:'Hold objective secured',circuit:'Circuit objective secured',commit:'Vault commitment secured'})[reason]??'Battle ended';
}

export function battleOutcomeMessage(f,siteName=id=>id){
 const r=f?.result;
 if(!r)return 'Battle ended.';
 if(!r.winner)return r.reason==='eliminated'?'You surrendered after losing all sites and fleets.':r.reason==='time-limit'?'Time limit reached without a winner.':outcomeLabel(r.reason)+'.';
 const owner=r.winner[0].toUpperCase()+r.winner.slice(1);
 const verb={'relief-roots':'captured all opposing original Cores','sequence':'secured the Circuit and both Vaults',conquest:'eliminated all opposing forces',hold:'held '+(f.objective?.nodes??[]).map(siteName).join(' and ')+' for the required time',circuit:'reached the supplied Circuit score',commit:'committed the required units at the marked Vaults'}[r.reason]??'won the battle';
 return owner+' '+verb+'.';
}
