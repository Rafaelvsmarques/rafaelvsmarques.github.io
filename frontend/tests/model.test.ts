import test from 'node:test';
import assert from 'node:assert/strict';
import {filterProjects,triage,contrast,campaign,metricInput} from '../src/model.ts';
import fs from 'node:fs';
const data=JSON.parse(fs.readFileSync(new URL('../src/catalog.json',import.meta.url),'utf8'));
test('38 unique catalog projects and 37 unique learning titles',()=>{assert.equal(data.projects.length,38);assert.equal(new Set(data.projects.map((p:any)=>p.slug)).size,38);assert.equal(data.courses.length,37);assert.equal(new Set(data.courses.map((c:any)=>c[0])).size,37);assert.equal(data.projects.filter((p:any)=>p.demo).length,15)});
test('Trilha MG links to its independent source and public demonstration',()=>{const project=data.projects.find((p:any)=>p.slug==='trilha-mg');assert.equal(project.source,'https://github.com/Rafaelvsmarques/trilha-mg');assert.equal(project.demo,'labs/trilha-mg/')});
test('search bilingual and accent insensitive',()=>{assert.equal(filterProjects(data.projects,'SUPPORTOPS','all').length,1);assert.ok(filterProjects(data.projects,'triagem','all').length>0);assert.ok(filterProjects(data.projects,'seguranca','all').length>0);assert.equal(filterProjects(data.projects,'zz-nothing','all').length,0)});
test('filters combine with query',()=>{assert.equal(filterProjects(data.projects,'SupportOps','ai').length,1);assert.equal(filterProjects(data.projects,'SupportOps','sec').length,0)});
test('triage critical always requests human review',()=>{assert.deepEqual(triage('critical','api'),{priority:'P1',review:true,source:'KB-003'});assert.deepEqual(triage('team','network'),{priority:'P2',review:false,source:'KB-002'})});
test('contrast black-white and same colors',()=>{assert.equal(contrast('#000000','#ffffff'),21);assert.equal(contrast('#123456','#123456'),1)});
test('campaign handles zero and impossible conversions',()=>{assert.deepEqual(campaign(100,350,200,12),{roas:3.5,rate:6});assert.deepEqual(campaign(0,350,0,12),{roas:null,rate:null});assert.equal(campaign(100,0,10,11).rate,null)});
test('campaign rejects invalid, fractional, unsafe and overflowing values',()=>{
 for(const sample of [[100,350,15.5,12],[100,350,15,1.5],[100,350,Number.MAX_SAFE_INTEGER+1,12],[100,350,NaN,12]]) assert.equal(campaign(...sample as [number,number,number,number]).rate,null);
 for(const sample of [[100,-1,10,2],[-1,100,10,2],[100,Infinity,10,2],[1e-300,1e300,10,2]]) assert.equal(campaign(...sample as [number,number,number,number]).roas,null);
 assert.deepEqual(campaign(100.50,350.25,20,0),{roas:350.25/100.5,rate:0});
});

test('metric inputs distinguish empty or invalid input from numeric zero',()=>{
 assert.deepEqual(metricInput('0',true),{text:'0',value:0});
 assert.deepEqual(metricInput('100.50',true),{text:'100.50',value:100.5});
 for(const [text,valid] of [['',true],['-1',false],['15.5',false],['Infinity',true]] as const){
  assert.equal(metricInput(text,valid).text,text);
  assert.ok(Number.isNaN(metricInput(text,valid).value));
 }
});
