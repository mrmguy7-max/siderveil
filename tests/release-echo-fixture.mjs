import {init,step,submit,quoteTransfer,serialize,view,replay,endReport,MAPS} from "../src/core.mjs";
import {authoredMaps} from "../src/progression.mjs";

export const make=(variant)=>{const s=init(authoredMaps.tutorial,{difficulty:"learning",seed:31117,doctrines:{teal:"basic"},supplyPercent:70});
 const send=(a,b,pct)=>{const q=quoteTransfer(s,s.map.player,a,b,pct);if(q.ok&&q.count>=2)return submit(s,{type:"transfer",owner:s.map.player,source:a,target:b,pct,expectedStamp:q.stamp}).ok;return false};
 send("a","b",variant==="weak"?25:100);
 for(let i=0;i<6000&&!s.result;i++){
  step(s,1);
  if(s.tick%35===0){
   if(s.nodes.some(n=>n.id==="b"&&n.owner==="teal"))send("b","c",variant==="weak"?25:100);
   if(s.nodes.some(n=>n.id==="a"&&n.owner==="teal"))send("a","b",variant==="weak"?25:100);
  }
 }
 return s;
};
