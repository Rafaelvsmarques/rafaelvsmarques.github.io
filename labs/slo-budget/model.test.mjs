import test from 'node:test';import assert from 'node:assert/strict';import {calculateBudget} from './model.mjs';
test('99.9% and 65 failures',()=>{let x=calculateBudget(99.9,100000,65);assert.equal(x.allowed,100);assert.equal(x.remaining,35);assert.ok(Math.abs(x.burnRate-.65)<1e-10);assert.equal(x.met,true)});
test('exact bound',()=>assert.equal(calculateBudget(99,100,1).met,true));
test('exhaustion',()=>assert.equal(calculateBudget(99,100,2).met,false));
test('zero budget',()=>{let x=calculateBudget(100,100,1);assert.equal(x.burnRate,null);assert.equal(x.met,false)});
test('zero failures',()=>assert.equal(calculateBudget(99.9,10000,0).consumedPercent,0));
test('fractional threshold floors',()=>assert.equal(calculateBudget(99.9,1500,2).allowed,1));
test('bad inputs rejected',()=>{for(const args of [[101,100,0],[99,0,0],[99,100,101],[99,10,0.5]])assert.throws(()=>calculateBudget(...args))});
