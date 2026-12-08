/**
 * Destination switcher: one compact control that opens a panel with all eleven
 * ORBIT destinations, object search and recently viewed items. Markup lives in
 * index.html; this module only wires behaviour and keeps ARIA state accurate.
 */
export function createNavigation({ index, byId, getRecents, onNavigate, onResult, doc = document }) {
  const $ = (id) => doc.getElementById(id);
  const root = $('destSwitch'), trigger = $('destTrigger'), panel = $('destPanel'), label = $('destCurrent');
  const input = $('destSearch'), results = $('destResults'), list = $('destList'), recentBox = $('destRecents'), recentList = $('destRecentList');
  if (!root || !trigger || !panel) return { setActive() {}, close() {}, destroy() {} };

  const items = [...panel.querySelectorAll('.dest-item')];
  const cleanup = [];
  const on = (target, type, fn, opts) => { target.addEventListener(type, fn, opts); cleanup.push(() => target.removeEventListener(type, fn, opts)); };
  let open = false;
  let found = [];

  function setOpen(next, { restoreFocus = false } = {}) {
    open = next;
    panel.hidden = !next;
    trigger.setAttribute('aria-expanded', String(next));
    root.classList.toggle('open', next);
    if (next) {
      renderRecents();
      requestAnimationFrame(() => input?.focus());
    } else {
      if (input) input.value = '';
      renderResults('');
      if (restoreFocus) trigger.focus();
    }
  }

  function renderRecents() {
    if (!recentBox || !recentList) return;
    const recents = (getRecents?.() || []).slice(0, 4);
    recentBox.hidden = recents.length === 0;
    recentList.replaceChildren(...recents.map((r) => {
      const b = doc.createElement('button');
      b.type = 'button'; b.className = 'dest-chip'; b.dataset.entry = r.id; b.textContent = r.title;
      return b;
    }));
  }

  function renderResults(query) {
    const q = query.trim();
    found = q ? index.search(q, 7) : [];
    list.hidden = !!q;
    if (recentBox && q) recentBox.hidden = true;
    results.hidden = !q;
    results.replaceChildren();
    if (!q) return;
    if (!found.length) {
      const empty = doc.createElement('p');
      empty.className = 'dest-empty'; empty.setAttribute('role', 'status');
      empty.textContent = `No destination or object matches “${q}”. Try a planet, a mission or a galaxy such as M31.`;
      results.append(empty);
      return;
    }
    found.forEach((entry, i) => {
      const b = doc.createElement('button');
      b.type = 'button'; b.className = 'dest-result'; b.dataset.entry = entry.id; b.setAttribute('role', 'option');
      if (i === 0) b.classList.add('first');
      const t = doc.createElement('b'); t.textContent = entry.title;
      const k = doc.createElement('small'); k.textContent = entry.kind.toUpperCase();
      b.append(t, k);
      results.append(b);
    });
  }

  function choose(entry) {
    if (!entry) return;
    setOpen(false);
    onResult?.(entry);
  }

  on(trigger, 'click', () => setOpen(!open));
  items.forEach((item) => on(item, 'click', () => { setOpen(false); onNavigate(item.dataset.dest); }));
  on(input, 'input', () => renderResults(input.value));
  on(results, 'click', (e) => { const b = e.target.closest('[data-entry]'); if (b) choose(byId(b.dataset.entry)); });
  on(recentList, 'click', (e) => { const b = e.target.closest('[data-entry]'); if (b) choose(byId(b.dataset.entry)); });
  on(panel, 'keydown', (e) => {
    if (e.key === 'Escape') { e.stopPropagation(); setOpen(false, { restoreFocus: true }); return; }
    if (e.key === 'Enter' && e.target === input && found[0]) { e.preventDefault(); choose(found[0]); return; }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      const focusables = [...panel.querySelectorAll(results.hidden ? '#destSearch, .dest-item' : '#destSearch, .dest-result')];
      const at = focusables.indexOf(doc.activeElement);
      const next = focusables[(at + (e.key === 'ArrowDown' ? 1 : -1) + focusables.length) % focusables.length];
      if (next) { e.preventDefault(); next.focus(); }
    }
  });
  on(doc, 'pointerdown', (e) => { if (open && !root.contains(e.target)) setOpen(false); });
  on(doc, 'keydown', (e) => {
    if (e.key === '/' && !open && !/^(INPUT|TEXTAREA|SELECT)$/.test(doc.activeElement?.tagName || '') && !doc.activeElement?.isContentEditable) {
      e.preventDefault(); setOpen(true);
    }
  });

  return {
    setActive(destId) {
      for (const item of items) {
        const active = item.dataset.dest === destId;
        item.classList.toggle('active', active);
        if (active) { item.setAttribute('aria-current', 'page'); label.textContent = item.dataset.label || item.textContent.trim(); }
        else item.removeAttribute('aria-current');
      }
    },
    close: () => setOpen(false),
    destroy() { cleanup.splice(0).forEach((fn) => fn()); }
  };
}
