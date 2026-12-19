import test from 'node:test';
import assert from 'node:assert/strict';
import { rankModels } from './model.mjs';
const item={id:'A',cost:1,latency:100,quality:90,local:true,available:true};
const policy={maxCost:2,maxLatency:150,minQuality:80,localOnly:true};
test('eligible model chosen',()=>assert.equal(rankModels([item],policy).selected,'A'));
test('policy is fail closed',()=>assert.equal(rankModels([{...item,local:false}],policy).selected,null));
test('unavailable, slow, expensive and inaccurate rejected',()=>{
  const models=[{...item,id:'B',available:false},{...item,id:'C',latency:151},{...item,id:'D',cost:3},{...item,id:'E',quality:79}];
  const result=rankModels(models,policy);assert.equal(result.selected,null);assert.equal(result.rejected.length,4);
});
test('higher quality wins and fallback retained',()=>assert.deepEqual(rankModels([item,{...item,id:'B',quality:95}],policy).fallback,['A']));
test('ties resolved by cost and then latency',()=>assert.equal(rankModels([item,{...item,id:'B',cost:.5},{...item,id:'C',cost:.5,latency:80}],policy).selected,'C'));
test('duplicate and nonfinite measurements rejected',()=>{assert.throws(()=>rankModels([item,item],policy));assert.throws(()=>rankModels([{...item,cost:Infinity}],policy));});
test('missing privacy policy rejected',()=>assert.throws(()=>rankModels([item],{...policy,localOnly:undefined})));
