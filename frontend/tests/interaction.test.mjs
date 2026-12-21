import {test} from 'node:test';
import assert from 'node:assert/strict';
import {currentSection, localeHref} from '../../interaction.mjs';

test('scrollspy follows document order, not menu order', () => {
  const sections = [{id:'sobre',top:-600},{id:'competencias',top:40},{id:'projetos',top:650},{id:'labs',top:1200},{id:'contato',top:2300}];
  assert.equal(currentSection(sections, 120, false), 'competencias');
  assert.equal(currentSection(sections, 120, true), 'contato');
  assert.equal(currentSection([{id:'sobre',top:600}], 120, false), '');
  assert.equal(currentSection([], 120, true), '');
});

test('switching language uses the current section and canonical locale path', () => {
  assert.equal(localeHref('en.html','projetos'), 'en.html#projetos');
  assert.equal(localeHref('index.html#labs','sobre'), 'index.html#sobre');
  assert.equal(localeHref('en.html#labs',''), 'en.html');
});


test('explicit destination survives intermediate scrolling and yields to manual scroll', () => {
  const entries = [{id:'sobre',top:-400},{id:'competencias',top:60},{id:'projetos',top:200}];
  assert.equal(currentSection(entries, 120, false, 'projetos'), 'projetos');
  assert.equal(currentSection(entries, 120, false, ''), 'competencias');
  assert.equal(currentSection(entries, 120, true, 'projetos'), 'projetos');
  assert.equal(currentSection(entries, 120, false, 'missing'), 'competencias');
});
