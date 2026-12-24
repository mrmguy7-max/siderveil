import {maps,configs} from './trial-quench-rivets-final-data.mjs';
import {createTimedDispatchCertifier} from './trial-timed-dispatch-preset-surrender-proof.mjs';
import {init,view,step,quoteTransfer,submit,restore,serialize,endReport} from './src/expedition-battle.mjs';
const freeze=o=>{if(o&&typeof o==='object'){for(const v of Object.values(o))freeze(v);Object.freeze(o);}return o;};
const defs=freeze(structuredClone({maps,configs}));
const ids={quench:'trial-quench-pressure-switch',rivets:'trial-rivets-anvil-watch'};
const get=id=>defs.maps.find(m=>m.id===id);
const quenchRoutes={'flare-relay':'flare-forge','coolant-relay':'coolant-depot'};
const quench=createTimedDispatchCertifier({map:get(ids.quench),routes:quenchRoutes,ledgerId:'quench-ledger',rankedOptions:defs.configs[ids.quench]});
export function initTailTrial(id,tier){
 const map=get(id);
 if(!map)throw TypeError('invalid tail Trial');
 return init(map,{...defs.configs[id],difficulty:tier,allowEliminatedSurrender:true});
}
export function certTailTrial(raw,route=null){
 const s=restore(raw);
 if(!s||!get(s.map.id)||JSON.stringify(s.map)!==JSON.stringify(get(s.map.id)))return {pass:false,reason:'wrong-tail-map'};
 if(JSON.stringify(s.config)!==JSON.stringify(initTailTrial(s.map.id,s.config.difficulty).config)||s.commands.some(c=>c.origin==='player'&&c.owner!==s.map.player))return {pass:false,reason:'wrong-tail-config'};
 if(s.map.id===ids.quench)return quench(serialize(s),route===null?null:route==='upper'?'flare-relay':route==='lower'?'coolant-relay':route);
 const v=view(s),r=endReport(s),player=s.map.player;
 const held=['anvil-forge','watch-bastion'].map(id=>v.nodes.find(n=>n.id===id));
 const reserve=v.nodes.find(n=>n.id==='reserve-vault');
 const condition= n=>n?.owner===player&&n.connected;
 return {pass:r.conserved&&r.result?.winner===player&&r.result?.reason==='hold'&&held.every(condition)&&condition(reserve)&&reserve.units>=8,held:held.map(n=>({id:n.id,supplied:condition(n)})),reserve:reserve.units,ticks:v.tick};
}


