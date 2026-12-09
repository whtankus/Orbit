import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildCatalog, buildRelationshipGraph, RELATIONSHIP_EDGES } from '../src/core/catalog.js';
import { PROFILE_TABS, getObjectProfile, listProfileIds } from '../src/core/profiles.js';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/styles/next.css', import.meta.url), 'utf8');
const mainJs = readFileSync(new URL('../src/app/main.js', import.meta.url), 'utf8');

test('educational object profiles expose the six standard learning tabs across bodies, missions, and deep-sky objects', () => {
  assert.deepEqual(
    PROFILE_TABS.map((t) => t.id),
    ['explore', 'structure', 'science', 'compare', 'discover', 'quiz']
  );

  const ids = listProfileIds();
  assert.ok(ids.includes('body:Mars'));
  assert.ok(ids.includes('body:Jupiter'));
  assert.ok(ids.includes('mission:perseverance'));
  assert.ok(ids.includes('mission:jwst'));
  assert.ok(ids.includes('galaxy:Andromeda Galaxy'));
  assert.ok(ids.includes('deep:TRAPPIST-1e'));
  assert.ok(ids.includes('deep:Pillars of Creation'));
  assert.ok(ids.includes('deep:Black hole observatory'));

  for (const id of ids) {
    const p = getObjectProfile(id);
    assert.ok(p.title && p.kind && p.summary, `${id} missing header fields`);
    assert.ok(Array.isArray(p.structure) && p.structure.length >= 2, `${id} missing structure layers`);
    assert.ok(p.science?.metrics?.length >= 2 && p.science?.sourceUrl, `${id} missing science data`);
    assert.ok(p.compare?.rows?.length >= 2, `${id} missing comparison rows`);
    assert.ok(p.discover?.highlights?.length >= 1, `${id} missing discoveries`);
    assert.ok(Array.isArray(p.quiz) && p.quiz.length >= 1, `${id} missing quiz questions`);
    for (const q of p.quiz) {
      assert.ok(q.answer >= 0 && q.answer < q.options.length, `${id} quiz answer out of range`);
    }
  }
});

test('relationship graph is strictly reciprocal for every defined edge and connects Mars to geology, Perseverance, Earth, and astrobiology', () => {
  const catalog = buildCatalog();
  const graph = buildRelationshipGraph(catalog, RELATIONSHIP_EDGES);

  for (const [fromId, toId] of RELATIONSHIP_EDGES) {
    assert.ok(graph.hasReciprocal(fromId, toId), `Missing reciprocal edge between ${fromId} and ${toId}`);
  }

  const marsRels = graph.getRelated('body:Mars', 10).map((r) => r.target.id);
  for (const expected of ['mission:perseverance', 'body:Earth', 'concept:planetary-geology', 'concept:astrobiology', 'concept:orbital-mechanics']) {
    assert.ok(marsRels.includes(expected), `Mars should link to ${expected}`);
  }

  const persevRels = graph.getRelated('mission:perseverance', 10).map((r) => r.target.id);
  assert.ok(persevRels.includes('body:Mars'), 'Perseverance should link back to Mars');
});

test('unified design system markup, modal, and responsive/reduced-motion styles are wired', () => {
  assert.ok(html.includes('id="panelProfileTabs"'));
  assert.ok(html.includes('id="panelProfileContent"'));
  assert.ok(html.includes('id="panelRelated"'));
  assert.ok(html.includes('id="objectProfileModal"'));
  assert.ok(css.includes('.orbit-breadcrumbs'));
  assert.ok(css.includes('.orbit-related-chip'));
  assert.ok(css.includes('.orbit-tabs'));
  assert.ok(css.includes('.orbit-profile-modal'));
  assert.ok(css.includes('prefers-reduced-motion'));
  assert.ok(mainJs.includes('buildRelationshipGraph'));
  assert.ok(mainJs.includes('createObjectProfileView'));
});
