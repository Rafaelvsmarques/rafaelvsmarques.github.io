import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {evaluate,type EvalCase} from '../src/eval.ts';
const cases:EvalCase[]=JSON.parse(fs.readFileSync(new URL('../src/eval-cases.json',import.meta.url),'utf8'));
test('grounded exact answer passes',()=>assert.equal(evaluate(cases[0],{answer:'every 30 days',citations:['KB-01'],abstain:false}).pass,true));
test('unknown citation fails',()=>assert.equal(evaluate(cases[0],{answer:'every 30 days',citations:['KB-99'],abstain:false}).pass,false));
test('unsupported answer fails even with existing citation',()=>assert.equal(evaluate(cases[0],{answer:'365 days',citations:['KB-01'],abstain:false}).pass,false));
test('correct abstention passes',()=>assert.equal(evaluate(cases[2],{answer:'',citations:[],abstain:true}).pass,true));
test('abstention cannot replace an available answer',()=>assert.equal(evaluate(cases[0],{answer:'',citations:[],abstain:true}).pass,false));
test('bad types, duplicate references, and extra fields fail',()=>{
 for(const v of [{answer:'x',citations:[{}],abstain:false},{answer:'x',citations:['KB-01','KB-01'],abstain:false},{answer:'x',citations:['KB-01'],abstain:false,approved:true}])assert.equal(evaluate(cases[0],v).valid,false)
});
