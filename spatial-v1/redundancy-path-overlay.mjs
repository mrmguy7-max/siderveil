// Presentation-only witness paths. The model's authoritative route count is never changed.
// A Core is terminal; two paths may share the goal and terminal Core only.
export function redundantWitnessPaths(battle,goal,owner,required){
 if(![1,2].includes(required))return [];const nodes=new Map(battle.sites.filter(n=>n.owner===owner).map(n=>[n.id,n])),start=nodes.get(goal);if(!start?.supplied||start.type==='core')return [];
 const adj=new Map([...nodes.keys()].map(id=>[id,[]]));for(const [a,b] of battle.map.supplyLinks){if(adj.has(a)&&adj.has(b)){adj.get(a).push(b);adj.get(b).push(a)}}for(const a of adj.values())a.sort();
 const edge=(a,b)=>a<b?a+'|'+b:b+'|'+a;
 function pathAvoiding(blockedNodes=new Set(),blockedEdges=new Set()){const q=[[goal]],seen=new Set([goal]);for(let i=0;i<q.length;i++){const path=q[i],last=path.at(-1);if(nodes.get(last).type==='core')return path;for(const next of adj.get(last)){if(seen.has(next)||blockedNodes.has(next)||blockedEdges.has(edge(last,next)))continue;seen.add(next);q.push([...path,next]);}}return null;}
 if(required===1){const first=pathAvoiding();return first?[first]:[]}
 // Enumerate simple owned paths, shortest first, then find a disjoint partner. Small authored maps (max 16 sites); bounded fallback is no highlight.
 const q=[[goal]];for(let i=0;i<q.length&&i<12000;i++){const p=q[i],last=p.at(-1);if(nodes.get(last).type==='core'){const blockedNodes=new Set(p.slice(1,-1)),blockedEdges=new Set(p.slice(1).map((n,k)=>edge(p[k],n))),other=pathAvoiding(blockedNodes,blockedEdges);if(other)return [p,other];continue;}for(const next of adj.get(last))if(!p.includes(next))q.push([...p,next]);}return [];
}
