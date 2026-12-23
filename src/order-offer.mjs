export function offerTerms(q){
 return q?.ok?JSON.stringify([q.owner,q.source,q.target,q.pct,q.total,q.eta,q.transfers?.map(t=>[t.source,t.target,t.edgeId,t.count,t.eta])]):null;
}
export const sameOffer=(a,b)=>a!==null&&a!==undefined&&a===b;
export function quoteMessage(reason){
 return ({"unreachable-or-empty":"No route or no units to send.","stale-quote":"Dispatch estimate changed. Review and Send again."})[reason]||"Choose a linked destination.";
}
