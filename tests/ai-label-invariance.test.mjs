import test from 'node:test';
import assert from 'node:assert/strict';
import {init,step,endReport,MAPS,restore,serialize,replay} from '../src/core.mjs';
const canonical=x=>x===null||typeof x!=='object'?x:Array.isArray(x)?x.map(canonical):Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])]));
function run(id,seed,palette,rotation){
 const map=JSON.parse(JSON.stringify(MAPS[id])),f=map.factions;
 const colors=Object.fromEntries(f.map((o,i)=>[o,palette[(i+rotation)%f.length]]));
 const seats=Object.fromEntries(Object.entries(colors).map(([o,c])=>[c,o]));
 for(const n of map.nodes)if(n.owner!==null)n.owner=colors[n.owner];
 map.factions=rotation%2?[...palette].reverse():[...palette];map.player=colors[map.player];
 const ai=Object.fromEntries(palette.map(o=>[o,{difficulty:'standard',policy:'cut'}]));
 const s=init(map,{seed,ai,maxTicks:7200,supplyPercent:70});step(s,7200);assert(endReport(s).conserved);
 const owner=o=>o===null?null:seats[o],cmd=s.commands.map(c=>({...c,owner:owner(c.owner)})).sort((a,b)=>a.tick-b.tick||a.owner.localeCompare(b.owner)||String(a.source).localeCompare(String(b.source))||a.target.localeCompare(b.target)||a.pct-b.pct);
 const nodes=s.nodes.map(n=>({...n,owner:owner(n.owner)})),ledger=Object.fromEntries(Object.entries(s.ledger).map(([o,v])=>[o==='neutral'?o:owner(o),v]));
 const packets=s.packets.map(({id,...p})=>({...p,owner:owner(p.owner)})).sort((a,b)=>a.arrivalTick-b.arrivalTick||a.owner.localeCompare(b.owner)||a.source.localeCompare(b.source)||a.target.localeCompare(b.target)||a.count-b.count);
 const result=s.result&&{...s.result,winner:owner(s.result.winner)};
 const events=s.events.map(e=>{const o={...e};for(const k of ['owner','from','to','attacker','winner','survivor'])if(Object.hasOwn(o,k)&&o[k]!==null)o[k]=seats[o[k]]??o[k];if(o.attackers)o.attackers=Object.fromEntries(Object.entries(o.attackers).map(([k,v])=>[seats[k]??k,v]));return o});
 return canonical({tick:s.tick,result,nodes,packets,ledger,cmd,events});
}
test('cosmetic faction label and factions-array ordering cannot change physical-seat AI commands or outcome',()=>{
 for(const id of ['fork','crossroads'])for(const seed of [12647,22366,32085]){
  const colors=MAPS[id].factions,expected=run(id,seed,colors,0);
  for(let r=1;r<colors.length;r++)assert.deepEqual(run(id,seed,colors,r),expected,id+' rotated '+seed);
  const rename=colors.length===2?['amber','jade']:['amber','jade','azure'];
  assert.deepEqual(run(id,seed,rename,0),expected,id+' renamed '+seed)
 }
});
test('new physical-seat seed rules reject a prior development active save and preserve exact current replay',()=>{
 const s=init('fork',{seed:44,ai:{teal:false,copper:{policy:'cut'}}});step(s,321);
 const old=JSON.parse(serialize(s));old.rules='siderveil-slice-2';assert.equal(restore(old),null);
 assert.deepEqual(restore(serialize(s)),s);assert.equal(serialize(replay(s)),serialize(s));
});
