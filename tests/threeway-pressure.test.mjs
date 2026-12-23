import test from 'node:test';import assert from 'node:assert/strict';
import {init,step,submit,serialize,restore,replay,endReport,view} from '../src/core.mjs';
test('three-faction stalemate fixture finishes legally with actual public orders and no injected outcome',()=>{
 const ai={teal:{difficulty:'standard',policy:'defensive'},copper:{difficulty:'standard',policy:'cut'},violet:{difficulty:'standard',policy:'expansion'}};
 const options={difficulty:'standard',ai,seed:9123,maxTicks:7200};
 const s=init('crossroads',options);step(s,7200);assert.equal(s.result.winner,'copper');assert.equal(s.result.tick,4801);assert(endReport(s).conserved);
 const manual=init('crossroads',{...options,ai:{teal:false,copper:false,violet:false}});
 for(const c of s.commands){step(manual,c.tick-manual.tick);assert(submit(manual,c).ok)}
 step(manual,s.tick-manual.tick);assert.deepEqual(view(manual),view(s));assert.deepEqual(endReport(manual),endReport(s));assert.equal(serialize(replay(s)),serialize(s));
 const live=init('crossroads',options);step(live,3000);assert.deepEqual(restore(serialize(live)),live);
});
