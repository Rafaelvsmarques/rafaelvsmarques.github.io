import test from 'node:test';
import assert from 'node:assert/strict';
import { reviewDependencies } from './model.mjs';
const item={name:'demo-lib',version:'1.2.3',license:'MIT',direct:true};
test('dependência fixada com licença da política',()=>assert.equal(reviewDependencies([item]).review,0));
test('versão flutuante exige revisão',()=>assert.equal(reviewDependencies([{...item,version:'latest'}]).review,1));
test('licença desconhecida ou composta exige revisão',()=>{
 for(const license of ['', 'GPL-3.0-only', 'MIT OR Apache-2.0']) assert.equal(reviewDependencies([{...item,license}]).review,1);
});
test('dependência transitiva também passa pela política',()=>assert.equal(reviewDependencies([{...item,direct:false,license:'unknown'}]).rows[0].dependency,'Transitiva'));
test('duplicidade detectada',()=>assert.throws(()=>reviewDependencies([item,item])));
test('mesmo nome com versões diferentes é permitido para análise',()=>assert.equal(reviewDependencies([item,{...item,version:'2.0.0'}]).total,2));
test('estrutura inválida rejeitada',()=>{for(const row of [null,{...item,version:1},{...item,name:'../file'},{...item,direct:'false'}])assert.throws(()=>reviewDependencies([row]));});
