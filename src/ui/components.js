/**
 * ORBIT Unified Design System — shared, accessible UI primitives.
 * Used across overlays, educational object profiles, and interconnected navigation
 * so every page shares consistent breadcrumbs, tabs, cards, tooltips, sliders,
 * and related-topic chips.
 */

export function renderBreadcrumbs(container, trail, onSelect, doc = document) {
  if (!container) return;
  container.replaceChildren();
  const nav = doc.createElement('nav');
  nav.className = 'orbit-breadcrumbs';
  nav.setAttribute('aria-label', 'Breadcrumb');
  const ol = doc.createElement('ol');

  trail.forEach((item, index) => {
    const li = doc.createElement('li');
    const isLast = index === trail.length - 1;
    if (isLast || !item.action) {
      const span = doc.createElement('span');
      span.className = 'orbit-crumb-current';
      if (isLast) span.setAttribute('aria-current', 'page');
      span.textContent = item.label;
      li.append(span);
    } else {
      const btn = doc.createElement('button');
      btn.type = 'button';
      btn.className = 'orbit-crumb-btn';
      btn.textContent = item.label;
      btn.addEventListener('click', () => onSelect?.(item));
      li.append(btn);
    }
    if (!isLast) {
      const sep = doc.createElement('span');
      sep.className = 'orbit-crumb-sep';
      sep.setAttribute('aria-hidden', 'true');
      sep.textContent = '/';
      li.append(sep);
    }
    ol.append(li);
  });

  nav.append(ol);
  container.append(nav);
}

export function createTabs(container, { tabs, activeId, onChange, label = 'Sections', doc = document }) {
  if (!container) return { setActive() {}, destroy() {} };
  container.replaceChildren();

  const tablist = doc.createElement('div');
  tablist.className = 'orbit-tabs';
  tablist.setAttribute('role', 'tablist');
  tablist.setAttribute('aria-label', label);

  const buttons = new Map();
  let current = activeId || tabs[0]?.id;

  function activate(id, focus = false) {
    if (!buttons.has(id)) return;
    current = id;
    for (const [tid, btn] of buttons.entries()) {
      const selected = tid === id;
      btn.classList.toggle('active', selected);
      btn.setAttribute('aria-selected', String(selected));
      btn.tabIndex = selected ? 0 : -1;
      if (selected && focus) btn.focus();
    }
    onChange?.(id);
  }

  tabs.forEach((tab, idx) => {
    const btn = doc.createElement('button');
    btn.type = 'button';
    btn.className = 'orbit-tab';
    btn.setAttribute('role', 'tab');
    btn.id = `orbit-tab-${tab.id}`;
    btn.dataset.tab = tab.id;
    btn.textContent = tab.label;
    const selected = tab.id === current;
    btn.classList.toggle('active', selected);
    btn.setAttribute('aria-selected', String(selected));
    btn.tabIndex = selected ? 0 : -1;

    btn.addEventListener('click', () => activate(tab.id, false));
    btn.addEventListener('keydown', (e) => {
      const ids = tabs.map((t) => t.id);
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % ids.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + ids.length) % ids.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = ids.length - 1;
      if (nextIdx !== null) {
        e.preventDefault();
        activate(ids[nextIdx], true);
      }
    });

    buttons.set(tab.id, btn);
    tablist.append(btn);
  });

  container.append(tablist);

  return {
    setActive: (id) => activate(id, false),
    getActive: () => current,
    destroy: () => container.replaceChildren()
  };
}

export function renderRelatedTopics(container, relations, onSelect, { title = 'CONNECTED TOPICS', doc = document } = {}) {
  if (!container) return;
  container.replaceChildren();
  if (!relations || relations.length === 0) {
    container.hidden = true;
    return;
  }
  container.hidden = false;
  container.className = 'orbit-related-bar';

  const heading = doc.createElement('span');
  heading.className = 'orbit-related-title';
  heading.textContent = title;
  container.append(heading);

  const list = doc.createElement('div');
  list.className = 'orbit-related-list';

  for (const rel of relations) {
    const btn = doc.createElement('button');
    btn.type = 'button';
    btn.className = 'orbit-related-chip';
    btn.dataset.entry = rel.target.id;
    btn.dataset.relation = rel.type;

    const tag = doc.createElement('small');
    tag.textContent = rel.label || rel.target.kind;
    const name = doc.createElement('span');
    name.textContent = rel.target.title;
    btn.append(tag, name);
    btn.addEventListener('click', () => onSelect?.(rel.target, rel));
    list.append(btn);
  }

  container.append(list);
}

export function createCard({ kicker, title, body, meta = [], actions = [], doc = document }) {
  const card = doc.createElement('article');
  card.className = 'orbit-card';
  if (kicker) {
    const k = doc.createElement('div');
    k.className = 'orbit-card-kicker';
    k.textContent = kicker;
    card.append(k);
  }
  if (title) {
    const h = doc.createElement('h4');
    h.className = 'orbit-card-title';
    h.textContent = title;
    card.append(h);
  }
  if (body) {
    const p = doc.createElement('p');
    p.className = 'orbit-card-body';
    p.textContent = body;
    card.append(p);
  }
  if (meta.length) {
    const dl = doc.createElement('dl');
    dl.className = 'orbit-metric-grid';
    for (const [label, val] of meta) {
      const row = doc.createElement('div');
      row.className = 'orbit-metric';
      const dt = doc.createElement('dt');
      dt.textContent = label;
      const dd = doc.createElement('dd');
      dd.textContent = val;
      row.append(dt, dd);
      dl.append(row);
    }
    card.append(dl);
  }
  if (actions.length) {
    const row = doc.createElement('div');
    row.className = 'orbit-card-actions';
    for (const act of actions) {
      const btn = doc.createElement('button');
      btn.type = 'button';
      btn.className = act.primary ? 'tool-btn advanced' : 'tool-btn';
      btn.textContent = act.label;
      btn.addEventListener('click', act.onClick);
      row.append(btn);
    }
    card.append(row);
  }
  return card;
}

export function createSlider({ id, label, min = 0, max = 100, step = 1, value = 50, formatValue = (v) => String(v), onInput, doc = document }) {
  const wrap = doc.createElement('label');
  wrap.className = 'orbit-slider';
  wrap.htmlFor = id;

  const head = doc.createElement('span');
  head.className = 'orbit-slider-head';
  const titleEl = doc.createElement('span');
  titleEl.textContent = label;
  const out = doc.createElement('output');
  out.htmlFor = id;
  out.textContent = formatValue(value);
  head.append(titleEl, out);

  const input = doc.createElement('input');
  input.id = id;
  input.type = 'range';
  input.min = String(min);
  input.max = String(max);
  input.step = String(step);
  input.value = String(value);
  input.addEventListener('input', () => {
    const num = Number(input.value);
    out.textContent = formatValue(num);
    onInput?.(num);
  });

  wrap.append(head, input);
  return { element: wrap, input, output: out };
}

export function createTooltip({ label, text, doc = document }) {
  const wrap = doc.createElement('span');
  wrap.className = 'orbit-tooltip-wrap';
  const btn = doc.createElement('button');
  btn.type = 'button';
  btn.className = 'orbit-tooltip-trigger';
  btn.setAttribute('aria-label', label || 'More information');
  btn.textContent = '?';
  const tip = doc.createElement('span');
  tip.className = 'orbit-tooltip';
  tip.setAttribute('role', 'tooltip');
  tip.textContent = text;
  wrap.append(btn, tip);
  return wrap;
}
