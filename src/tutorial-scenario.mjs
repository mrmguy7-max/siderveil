import {init,quoteTransfer,submit} from './core.mjs';
import {offerTerms,sameOffer} from './order-offer.mjs';
// A separate in-memory rehearsal, not an authored campaign operation or a save format.
export const REHEARSAL_MAP={id:'guided-rehearsal',title:'First Steps',factions:['teal','copper'],player:'teal',objective:{kind:'hold',nodes:['relay'],ticks:72000},nodes:[{id:'core',type:'core',x:150,y:260,owner:'teal',units:24},{id:'forge',type:'forge',x:150,y:740,owner:'teal',units:12},{id:'relay',type:'relay',x:780,y:500,owner:null,units:5}],edges:[{id:'core-relay',from:'core',to:'relay',ticks:44},{id:'forge-relay',from:'forge',to:'relay',ticks:44},{id:'core-forge',from:'core',to:'forge',ticks:32}]};
export const makeRehearsal=()=>init(REHEARSAL_MAP,{difficulty:'learning',seed:321,supplyPercent:70,ai:{teal:false,copper:false},doctrines:{teal:'basic'},maxTicks:72000});
export const rehearsalQuote=(battle,source,target,pct)=>source&&target?quoteTransfer(battle,battle.map.player,source,target,pct):null;
export function rehearsalSend(battle,source,target,pct,displayed){const q=rehearsalQuote(battle,source,target,pct);if(!q?.ok||!sameOffer(displayed,offerTerms(q)))return {ok:false,reason:'Review the current amount and destination.'};return submit(battle,{type:'transfer',owner:battle.map.player,source,target,pct,expectedStamp:q.stamp});}
