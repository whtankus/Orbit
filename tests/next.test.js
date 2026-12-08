import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { buildCatalog, DESTINATIONS } from '../src/core/catalog.js';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const app = readFileSync(new URL('../src/app/main.js', import.meta.url), 'utf8');
const earthObs = readFileSync(new URL('../src/earth/earth-observatory.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/styles/next.css', import.meta.url), 'utf8');

test('navigation exposes all eleven destinations and every one is routable', () => {
  const required = ['home', 'solar', 'earth', 'sky', 'deep', 'missions', 'history', 'compare', 'research', 'discover', 'sound'];
  assert.deepEqual(DESTINATIONS.map((d) => d.id), required);
  for (const id of required) assert.ok(html.includes(`data-dest="${id}"`), `index.html is missing destination ${id}`);
  assert.equal(html.match(/class="dest-item"/g).length, 11);
});

test('catalogue ids are unique and page targets exist in the markup', () => {
  const entries = buildCatalog();
  assert.equal(new Set(entries.map((e) => e.id)).size, entries.length);
  for (const e of entries) {
    if (e.action.type === 'page' && e.action.page !== 'explore') assert.ok(html.includes(`id="${e.action.page}Page"`), `${e.id} targets missing page ${e.action.page}`);
    if (e.action.anchor) assert.ok(html.includes(`id="${e.action.anchor}"`), `${e.id} targets missing anchor ${e.action.anchor}`);
  }
});

test('the Solar System scene runs on the shared scheduler, with no private rAF loop', () => {
  assert.ok(app.includes("scheduler.add('solar'"));
  assert.ok(!app.includes('requestAnimationFrame(animate)'));
  assert.ok(earthObs.includes("scheduler.add('earth'"));
  assert.ok(!earthObs.includes('requestAnimationFrame'));
});

test('Earth Observatory is lazy loaded, disposes GPU resources and labels its data honestly', () => {
  const page = readFileSync(new URL('../src/earth/earth-page.js', import.meta.url), 'utf8');
  assert.ok(page.includes("import('./earth-observatory.js')"));
  assert.ok(!app.includes("from '../earth/earth-observatory.js'"), 'main.js must not statically import the 3D module');
  for (const call of ['renderer.dispose()', 'controls.dispose()', 'removeTask()', 'forceContextLoss']) assert.ok(earthObs.includes(call), call);
  for (const phrase of ['not a live satellite view', 'no weather', 'CC BY 4.0', 'nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact', 'NOT TO SCALE']) assert.ok(html.includes(phrase), phrase);
  assert.ok(css.includes('prefers-reduced-motion'));
});
