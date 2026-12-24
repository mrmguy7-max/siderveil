import test from 'node:test';import assert from 'node:assert/strict';import {captureCount} from '../src/shell.mjs';
test('ordinary and Echo shared capture count agrees for zero, one and many',()=>{assert.equal(captureCount(0),'0 captures');assert.equal(captureCount(1),'1 capture');assert.equal(captureCount(2),'2 captures');assert.equal(captureCount(19),'19 captures')});
