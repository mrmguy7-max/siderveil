import test from 'node:test';
import assert from 'node:assert/strict';
import {fixedClock} from '../src/clock.mjs';
import {storage,recordVictory} from '../src/storage.mjs';
import {init,step,submit,serialize,restore} from '../src/core.mjs';
const memory=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)}};
test('20 Hz independent of render; pause drops elapsed; 2x',()=>{
 let n=0,run=true,s=1;const clock=fixedClock({tick:()=>n++,canRun:()=>run,speed:()=>s});
 clock.frame(0);for(let i=10;i<=1000;i+=10)clock.frame(i);assert.equal(n,20);
 run=false;clock.frame(1100);clock.frame(1500);assert.equal(n,20);
 run=true;s=2;clock.frame(1550);assert.equal(n,22);clock.reset();clock.frame(10000);assert.equal(n,22);
});
test('ranked save and practice are isolated, corrupt data retained',()=>{
 const store=memory(),db=storage(store,{validateActive:a=>!!restore(a.battle)});
 let ranked=db.load('ranked'),practice=db.load('practice');ranked=recordVictory(ranked,'tutorial','learning',2);assert(db.write('ranked',ranked));practice.active={battle:serialize(init('fork',{seed:9}))};assert(db.write('practice',practice));assert.equal(db.load('ranked').stars.tutorial.learning,2);assert.equal(db.load('ranked').active,null);
 store.setItem('siderveil.v1.ranked','not-json');const fallback=db.load('ranked');assert.deepEqual(fallback.stars,{});assert(!db.write('ranked',fallback));assert.equal(store.getItem('siderveil.v1.ranked'),'not-json');assert(db.reset());assert.equal(store.getItem('siderveil.v1.ranked'),null);
});
test('actual core exact replay continuation with in-flight packet',()=>{
 const a=init('tutorial',{difficulty:'standard',seed:1234});assert(submit(a,{type:'transfer',owner:a.map.player,source:'a',target:'b',pct:75}).ok);step(a,5);assert(a.packets.length);const r=restore(serialize(a));assert.equal(serialize(a),serialize(r));step(a,110);step(r,110);assert.equal(serialize(a),serialize(r));
});