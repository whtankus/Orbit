/**
 * Personal Observatory store.
 *
 * Saved objects, named collections and recently viewed objects. Persistence is
 * behind a small adapter ({ getItem, setItem }) so local storage can later be
 * replaced by an authenticated cloud adapter without touching any caller. No
 * account is required; if storage is unavailable the store works in memory.
 */
export const STORE_KEY = 'orbit-personal-observatory-v1';
export const LEGACY_FIELD_LOG_KEY = 'orbit-discoveries-v1';
const MAX_RECENTS = 12;
const SCHEMA_VERSION = 1;

function memoryAdapter() {
  const data = new Map();
  return { getItem: (k) => (data.has(k) ? data.get(k) : null), setItem: (k, v) => { data.set(k, String(v)); } };
}

export function localStorageAdapter() {
  try {
    const s = globalThis.localStorage;
    const probe = '__orbit_probe__';
    s.setItem(probe, '1');
    s.removeItem(probe);
    return s;
  } catch {
    return memoryAdapter();
  }
}

const clean = (v, max = 120) => String(v ?? '').trim().slice(0, max);

function emptyState() {
  return { version: SCHEMA_VERSION, saved: [], collections: [], recents: [] };
}

function sanitize(raw) {
  const state = emptyState();
  if (!raw || typeof raw !== 'object') return state;
  const seen = new Set();
  for (const item of Array.isArray(raw.saved) ? raw.saved : []) {
    const id = clean(item?.id);
    if (!id || seen.has(id)) continue;
    seen.add(id);
    state.saved.push({ id, title: clean(item.title) || id, kind: clean(item.kind, 40) || 'Object', addedAt: Number(item.addedAt) || 0 });
  }
  for (const c of Array.isArray(raw.collections) ? raw.collections : []) {
    const id = clean(c?.id);
    const name = clean(c?.name, 60);
    if (!id || !name) continue;
    state.collections.push({ id, name, itemIds: [...new Set((Array.isArray(c.itemIds) ? c.itemIds : []).map((x) => clean(x)).filter(Boolean))] });
  }
  for (const r of Array.isArray(raw.recents) ? raw.recents : []) {
    const id = clean(r?.id);
    if (!id) continue;
    state.recents.push({ id, title: clean(r.title) || id, kind: clean(r.kind, 40) || 'Object', viewedAt: Number(r.viewedAt) || 0 });
  }
  state.recents = state.recents.slice(0, MAX_RECENTS);
  return state;
}

export function createObservatoryStore({ adapter = localStorageAdapter(), key = STORE_KEY, legacyKey = LEGACY_FIELD_LOG_KEY, now = () => Date.now() } = {}) {
  const listeners = new Set();
  let state = emptyState();
  let counter = 0;

  function load() {
    try {
      const stored = adapter.getItem(key);
      if (stored) { state = sanitize(JSON.parse(stored)); return; }
    } catch { /* fall through to legacy import */ }
    try {
      const legacy = JSON.parse(adapter.getItem(legacyKey) || '[]');
      if (Array.isArray(legacy)) state = sanitize({ saved: legacy });
    } catch { state = emptyState(); }
  }

  function commit() {
    try { adapter.setItem(key, JSON.stringify(state)); } catch (error) { console.warn('ORBIT could not persist your observatory in this browser.', error); }
    // Keep the pre-collections field log readable by older builds.
    try { adapter.setItem(legacyKey, JSON.stringify(state.saved.map(({ id, title, kind }) => ({ id, title, kind })))); } catch { /* ignore */ }
    for (const fn of [...listeners]) fn(snapshot());
  }

  const snapshot = () => structuredClone(state);
  load();

  return {
    snapshot,
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    isSaved: (id) => state.saved.some((i) => i.id === id),
    save({ id, title, kind }) {
      id = clean(id);
      if (!id || state.saved.some((i) => i.id === id)) return false;
      state.saved.push({ id, title: clean(title) || id, kind: clean(kind, 40) || 'Object', addedAt: now() });
      commit();
      return true;
    },
    remove(id) {
      const before = state.saved.length;
      state.saved = state.saved.filter((i) => i.id !== id);
      for (const c of state.collections) c.itemIds = c.itemIds.filter((x) => x !== id);
      if (state.saved.length !== before) commit();
      return state.saved.length !== before;
    },
    clearSaved() { state.saved = []; for (const c of state.collections) c.itemIds = []; commit(); },
    createCollection(name) {
      name = clean(name, 60);
      if (!name) return null;
      const existing = state.collections.find((c) => c.name.toLowerCase() === name.toLowerCase());
      if (existing) return existing.id;
      const id = `c${now().toString(36)}${(counter++).toString(36)}`;
      state.collections.push({ id, name, itemIds: [] });
      commit();
      return id;
    },
    deleteCollection(id) {
      const before = state.collections.length;
      state.collections = state.collections.filter((c) => c.id !== id);
      if (state.collections.length !== before) commit();
    },
    addToCollection(collectionId, itemId) {
      const c = state.collections.find((x) => x.id === collectionId);
      if (!c || !state.saved.some((i) => i.id === itemId) || c.itemIds.includes(itemId)) return false;
      c.itemIds.push(itemId);
      commit();
      return true;
    },
    removeFromCollection(collectionId, itemId) {
      const c = state.collections.find((x) => x.id === collectionId);
      if (!c || !c.itemIds.includes(itemId)) return false;
      c.itemIds = c.itemIds.filter((x) => x !== itemId);
      commit();
      return true;
    },
    touchRecent({ id, title, kind }) {
      id = clean(id);
      if (!id) return;
      state.recents = [{ id, title: clean(title) || id, kind: clean(kind, 40) || 'Object', viewedAt: now() }, ...state.recents.filter((r) => r.id !== id)].slice(0, MAX_RECENTS);
      commit();
    },
    clearRecents() { state.recents = []; commit(); }
  };
}
