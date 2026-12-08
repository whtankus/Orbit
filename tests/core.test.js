import test from 'node:test';
import assert from 'node:assert/strict';
import { createScheduler } from '../src/core/scheduler.js';
import { createObservatoryStore, STORE_KEY, LEGACY_FIELD_LOG_KEY } from '../src/core/store.js';
import { createSearchIndex } from '../src/core/search.js';

function fakeEnv() {
  let pending = null, id = 0, isHidden = false;
  return {
    env: { raf: (cb) => { pending = cb; return ++id; }, caf: () => { pending = null; }, hidden: () => isHidden },
    tick(t) { const cb = pending; pending = null; if (cb) cb(t); return !!cb; },
    hide(v) { isHidden = v; },
    get queued() { return pending !== null; }
  };
}
function memoryStorage(initial = {}) {
  const m = new Map(Object.entries(initial));
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), raw: m };
}

test('scheduler drives all tasks from a single frame request', () => {
  const f = fakeEnv(); const s = createScheduler(f.env); const calls = [];
  s.add('a', () => calls.push('a')); s.add('b', () => calls.push('b'));
  f.tick(1000); f.tick(1016);
  assert.deepEqual(calls, ['a', 'b', 'a', 'b']);
  assert.equal(f.queued, true);
});

test('scheduler stops requesting frames when no task is active or the tab is hidden, and wakes on demand', () => {
  const f = fakeEnv(); const s = createScheduler(f.env); let on = false;
  s.add('x', () => {}, { active: () => on });
  assert.equal(f.queued, false);
  on = true; s.wake();
  assert.equal(f.queued, true);
  f.tick(1); on = false; f.tick(17);
  assert.equal(f.queued, false);
  on = true; f.hide(true); s.wake();
  assert.equal(f.queued, false);
  f.hide(false); s.wake();
  assert.equal(f.queued, true);
});

test('scheduler clamps large frame gaps and removes failing tasks without breaking others', () => {
  const f = fakeEnv(); const s = createScheduler(f.env); const dts = []; const quiet = console.error; console.error = () => {};
  s.add('bad', () => { throw new Error('boom'); }); s.add('good', (dt) => dts.push(dt));
  f.tick(1000); f.tick(9000);
  console.error = quiet;
  assert.equal(s.has('bad'), false);
  assert.equal(dts[1], 0.05);
});

test('scheduler destroy cancels the pending frame and clears tasks', () => {
  const f = fakeEnv(); const s = createScheduler(f.env);
  s.add('a', () => {}); s.destroy();
  assert.equal(f.queued, false); assert.equal(s.size, 0);
});

test('store saves, de-duplicates, removes and notifies subscribers', () => {
  const a = memoryStorage(); const store = createObservatoryStore({ adapter: a, now: () => 5 }); let seen = 0;
  store.subscribe(() => seen++);
  assert.equal(store.save({ id: 'planet:mars', title: 'Mars', kind: 'Planet' }), true);
  assert.equal(store.save({ id: 'planet:mars', title: 'Mars', kind: 'Planet' }), false);
  assert.equal(store.isSaved('planet:mars'), true);
  assert.equal(store.remove('planet:mars'), true);
  assert.equal(seen, 2);
  assert.equal(store.snapshot().saved.length, 0);
});

test('store collections only accept saved items and drop removed ones', () => {
  const store = createObservatoryStore({ adapter: memoryStorage() });
  store.save({ id: 'g:m31', title: 'Andromeda', kind: 'Galaxy' });
  const c = store.createCollection('Favourite galaxies');
  assert.equal(store.createCollection('favourite GALAXIES'), c);
  assert.equal(store.addToCollection(c, 'unknown'), false);
  assert.equal(store.addToCollection(c, 'g:m31'), true);
  assert.equal(store.addToCollection(c, 'g:m31'), false);
  store.remove('g:m31');
  assert.deepEqual(store.snapshot().collections[0].itemIds, []);
  assert.equal(store.createCollection('   '), null);
});

test('store keeps the twelve most recent unique views, newest first', () => {
  let t = 0; const store = createObservatoryStore({ adapter: memoryStorage(), now: () => ++t });
  for (let i = 0; i < 15; i++) store.touchRecent({ id: 'o' + i, title: 'O' + i, kind: 'Object' });
  store.touchRecent({ id: 'o10', title: 'O10', kind: 'Object' });
  const r = store.snapshot().recents;
  assert.equal(r.length, 12); assert.equal(r[0].id, 'o10'); assert.equal(r.filter((x) => x.id === 'o10').length, 1);
});

test('store persists across instances and imports the legacy field log once', () => {
  const a = memoryStorage({ [LEGACY_FIELD_LOG_KEY]: JSON.stringify([{ id: 'nebula:crab', title: 'Crab Nebula', kind: 'Nebula' }]) });
  const first = createObservatoryStore({ adapter: a });
  assert.equal(first.isSaved('nebula:crab'), true);
  first.save({ id: 'planet:venus', title: 'Venus', kind: 'Planet' });
  const second = createObservatoryStore({ adapter: a });
  assert.equal(second.snapshot().saved.length, 2);
  assert.ok(a.raw.has(STORE_KEY));
  assert.equal(JSON.parse(a.getItem(LEGACY_FIELD_LOG_KEY)).length, 2);
});

test('store survives corrupt data and failing storage', () => {
  const corrupt = createObservatoryStore({ adapter: memoryStorage({ [STORE_KEY]: '{nope' }) });
  assert.deepEqual(corrupt.snapshot().saved, []);
  const quiet = console.warn; console.warn = () => {};
  const broken = createObservatoryStore({ adapter: { getItem: () => { throw new Error('x'); }, setItem: () => { throw new Error('x'); } } });
  assert.equal(broken.save({ id: 'a', title: 'A', kind: 'Object' }), true);
  console.warn = quiet;
  assert.equal(broken.isSaved('a'), true);
});

test('search ranks exact and prefix matches, honours aliases and ignores accents and punctuation', () => {
  const idx = createSearchIndex([
    { id: 'p:mars', title: 'Mars', kind: 'Planet' },
    { id: 'm:marsrover', title: 'Mars 2020 Perseverance', kind: 'Mission', aliases: ['Perseverance rover'] },
    { id: 'g:m31', title: 'Andromeda Galaxy', kind: 'Galaxy', aliases: ['M31', 'Messier 31'] },
    { id: 'd:earth', title: 'Earth Observatory', kind: 'Destination' }
  ]);
  assert.equal(idx.search('mars')[0].id, 'p:mars');
  assert.equal(idx.search('m-31')[0].id, 'g:m31');
  assert.equal(idx.search('rover')[0].id, 'm:marsrover');
  assert.equal(idx.search('  ').length, 0);
  assert.equal(idx.search('zzz').length, 0);
  assert.equal(idx.search('obs')[0].id, 'd:earth');
});
