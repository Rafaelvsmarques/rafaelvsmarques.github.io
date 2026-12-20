import test from 'node:test';import assert from 'node:assert/strict';import {calculateBudget, formatSuccessPercent} from './model.mjs';
test('99.9% and 65 failures',()=>{let x=calculateBudget(99.9,100000,65);assert.equal(x.allowed,100);assert.equal(x.remaining,35);assert.ok(Math.abs(x.burnRate-.65)<1e-10);assert.equal(x.met,true)});
test('exact bound',()=>assert.equal(calculateBudget(99,100,1).met,true));
test('exhaustion',()=>assert.equal(calculateBudget(99,100,2).met,false));
test('zero budget',()=>{let x=calculateBudget(100,100,1);assert.equal(x.burnRate,null);assert.equal(x.met,false)});
test('zero failures',()=>assert.equal(calculateBudget(99.9,10000,0).consumedPercent,0));
test('fractional threshold floors',()=>assert.equal(calculateBudget(99.9,1500,2).allowed,1));
test('bad inputs rejected',()=>{for(const args of [[101,100,0],[99,0,0],[99,100,101],[99,10,0.5]])assert.throws(()=>calculateBudget(...args))});

test('a positive target below one basis point is rejected',()=>{
 assert.throws(()=>calculateBudget(1e-12,100,100));
});

test('a single failure in one billion requests is not displayed as perfect success',()=>{
 const result=calculateBudget(100,1000000000,1);
 assert.equal(result.met,false);
 assert.equal(formatSuccessPercent(result.successPercent),'99,9999999%');
 assert.equal(formatSuccessPercent(100),'100%');
});
