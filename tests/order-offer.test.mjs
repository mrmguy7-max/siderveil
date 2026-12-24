import test from 'node:test';import assert from 'node:assert/strict';import {init,step,quoteTransfer,submit,serialize} from '../src/core.mjs';import {offerTerms,sameOffer,quoteMessage} from '../src/order-offer.mjs';
test('displayed terms exclude clock stamp but include paid amount, source, target and fraction',()=>{const s=init('tutorial',{ai:{copper:false}}),q=quoteTransfer(s,'teal','a','b',100);step(s,19);const q19=quoteTransfer(s,'teal','a','b',100);assert.notEqual(q.stamp,q19.stamp);assert(sameOffer(offerTerms(q),offerTerms(q19)));step(s,2);const q21=quoteTransfer(s,'teal','a','b',100);assert(!sameOffer(offerTerms(q19),offerTerms(q21)));assert(!sameOffer(offerTerms(q21),offerTerms(quoteTransfer(s,'teal','a','b',50))));assert(!sameOffer(null,null));const before=serialize(s);assert(!submit(s,{type:'transfer',owner:'teal',source:'a',target:'b',pct:100,expectedStamp:q19.stamp}).ok);assert.equal(serialize(s),before);assert(submit(s,{type:'transfer',owner:'teal',source:'a',target:'b',pct:100,expectedStamp:q21.stamp}).ok);assert.equal(s.packets[0].count,q21.total)});
test('ETA change alone changes semantic offer and exact phase precision, human-readable invalid',()=>{const q={ok:true,owner:'teal',source:'a',target:'b',pct:50,total:12,eta:31,transfers:[{source:'a',target:'b',edgeId:'a-b',count:12,eta:31}]};assert(!sameOffer(offerTerms(q),offerTerms({...q,eta:50,transfers:[{...q.transfers[0],eta:50}]})));assert(!sameOffer(offerTerms(q),offerTerms({...q,target:'c'})));assert.equal(offerTerms({ok:false}),null);assert.equal(quoteMessage('unreachable-or-empty'),'No route or no units to send.');assert(!quoteMessage('stale-quote').includes('stale-quote'))});

import {timedWindowMessage,frontAttemptTime,securedFrontTime,outcomeLabel} from '../src/order-offer.mjs';
test('timed offer uses actual front tick, not absolute phase boundary; ETA contract unchanged',()=>{
 const edge={from:'forge',to:'relay',currentWindow:{fast:false,nextChange:240}};
 assert.equal(timedWindowMessage({tick:80,edges:[edge]},'forge','relay'),'Normal window; changes in 8.0s.');
 assert.equal(timedWindowMessage({tick:239,edges:[edge]},'relay','forge'),'Normal window; changes in 0.1s.');
 edge.currentWindow={fast:true,nextChange:320};
 assert.equal(timedWindowMessage({tick:240,edges:[edge]},'forge','relay'),'Fast window; changes in 4.0s.');
 assert.equal(timedWindowMessage({tick:240,edges:[edge]},'forge','unlinked'),'');
});
test('failed attempt duration is reported separately from secured receipts',()=>{
 assert.equal(frontAttemptTime({tick:812,result:{tick:811}}),'40.5s');
 assert.equal(securedFrontTime([]),'0.0s');
 assert.equal(securedFrontTime([{result:{tick:100}},{result:{tick:220}}]),'16.0s');
 assert.equal(outcomeLabel('relief-roots'),'Both opposing roots captured');
 assert.equal(outcomeLabel('sequence'),'Circuit and both Vaults secured');
});
