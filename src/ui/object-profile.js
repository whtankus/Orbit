import { PROFILE_TABS, getObjectProfile } from '../core/profiles.js';
import { createTabs, renderBreadcrumbs, renderRelatedTopics } from './components.js';

/**
 * Reusable 6-tab Educational Object Profile renderer.
 * Supports both inline mounting (e.g., inside #celestialPanel's Explore/Learning tabs)
 * and standalone modal inspection (#objectProfileModal) for any catalog object.
 */
export function createObjectProfileView({
  tabsMount,
  contentMount,
  breadcrumbsMount,
  relatedMount,
  onNavigateTopic,
  onSaveObject,
  isSaved,
  onCompare,
  onQuizComplete,
  doc = document
}) {
  let activeId = null;
  let activeTab = 'explore';
  let activeLayerIndex = 0;
  let quizIndex = 0;
  let selectedOption = null;
  let tabsCtrl = null;

  function renderTabContent() {
    if (!contentMount || !activeId) return;
    const profile = getObjectProfile(activeId);
    if (!profile) {
      contentMount.replaceChildren();
      return;
    }

    contentMount.replaceChildren();

    if (activeTab === 'explore') {
      const box = doc.createElement('div');
      box.className = 'profile-stage';

      const tag = doc.createElement('span');
      tag.className = 'profile-source-tag';
      tag.textContent = profile.visual?.authenticity || 'SCIENTIFIC PROFILE';
      box.append(tag);

      const actions = doc.createElement('div');
      actions.className = 'orbit-card-actions';

      if (onSaveObject) {
        const saved = isSaved?.(activeId);
        const saveBtn = doc.createElement('button');
        saveBtn.type = 'button';
        saveBtn.className = 'tool-btn';
        saveBtn.textContent = saved ? '✓ SAVED TO OBSERVATORY' : '＋ SAVE TO OBSERVATORY';
        saveBtn.disabled = !!saved;
        saveBtn.addEventListener('click', () => {
          onSaveObject(activeId, profile);
          saveBtn.textContent = '✓ SAVED TO OBSERVATORY';
          saveBtn.disabled = true;
        });
        actions.append(saveBtn);
      }

      if (onCompare) {
        const cmpBtn = doc.createElement('button');
        cmpBtn.type = 'button';
        cmpBtn.className = 'tool-btn advanced';
        cmpBtn.textContent = 'COMPARE →';
        cmpBtn.addEventListener('click', () => onCompare(activeId, profile));
        actions.append(cmpBtn);
      }

      if (actions.children.length) box.append(actions);
      contentMount.append(box);
      return;
    }

    if (activeTab === 'structure') {
      const box = doc.createElement('div');
      box.className = 'profile-stage';
      const layers = profile.structure || [];
      if (activeLayerIndex >= layers.length) activeLayerIndex = 0;

      const list = doc.createElement('div');
      list.className = 'profile-layer-list';
      layers.forEach((layer, idx) => {
        const btn = doc.createElement('button');
        btn.type = 'button';
        btn.className = 'profile-layer-btn' + (idx === activeLayerIndex ? ' active' : '');
        btn.setAttribute('aria-pressed', String(idx === activeLayerIndex));

        const swatch = doc.createElement('span');
        swatch.className = 'profile-layer-swatch';
        swatch.style.background = layer.color || 'var(--orbit-accent)';

        const name = doc.createElement('span');
        name.className = 'profile-layer-name';
        name.textContent = layer.name;

        const depth = doc.createElement('span');
        depth.className = 'profile-layer-depth';
        depth.textContent = layer.depth;

        btn.append(swatch, name, depth);
        btn.addEventListener('click', () => {
          activeLayerIndex = idx;
          renderTabContent();
        });
        list.append(btn);
      });

      const current = layers[activeLayerIndex];
      const detail = doc.createElement('div');
      detail.className = 'profile-layer-detail';
      if (current) {
        const title = doc.createElement('strong');
        title.textContent = `${current.name} · ${current.depth}`;
        const desc = doc.createElement('span');
        desc.textContent = current.description;
        detail.append(title, desc);
      }

      box.append(list, detail);
      contentMount.append(box);
      return;
    }

    if (activeTab === 'science') {
      const box = doc.createElement('div');
      box.className = 'profile-stage';
      const sci = profile.science;
      if (sci?.metrics?.length) {
        const dl = doc.createElement('dl');
        dl.className = 'orbit-metric-grid';
        for (const [label, val] of sci.metrics) {
          const item = doc.createElement('div');
          item.className = 'orbit-metric';
          const dt = doc.createElement('dt');
          dt.textContent = label;
          const dd = doc.createElement('dd');
          dd.textContent = val;
          item.append(dt, dd);
          dl.append(item);
        }
        box.append(dl);
      }
      if (sci?.explanation) {
        const p = doc.createElement('p');
        p.className = 'orbit-card-body';
        p.textContent = sci.explanation;
        box.append(p);
      }
      if (sci?.sourceUrl) {
        const link = doc.createElement('a');
        link.className = 'profile-source-link';
        link.href = sci.sourceUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = `SOURCE: ${sci.sourceLabel || 'NASA / JPL'} ↗`;
        box.append(link);
      }
      contentMount.append(box);
      return;
    }

    if (activeTab === 'compare') {
      const box = doc.createElement('div');
      box.className = 'profile-stage';
      const cmp = profile.compare;
      const caption = doc.createElement('div');
      caption.className = 'orbit-related-title';
      caption.textContent = `COMPARED WITH ${String(cmp?.referenceTitle || 'REFERENCE').toUpperCase()}`;
      box.append(caption);

      const rows = doc.createElement('div');
      rows.className = 'profile-compare-rows';
      for (const [metric, aVal, bVal, ratio] of cmp?.rows || []) {
        const row = doc.createElement('div');
        row.className = 'profile-compare-row';
        const head = doc.createElement('div');
        head.className = 'profile-compare-head';
        head.innerHTML = `<span></span><strong></strong>`;
        head.firstElementChild.textContent = metric.toUpperCase();
        head.lastElementChild.textContent = `${aVal} vs ${bVal}`;

        const bars = doc.createElement('div');
        bars.className = 'profile-compare-bars';
        const barA = doc.createElement('div');
        barA.className = 'profile-compare-bar';
        const fillA = doc.createElement('span');
        fillA.style.width = `${Math.max(8, Math.min(100, Math.round((ratio || 0.5) * 100)))}%`;
        barA.append(fillA);

        const barB = doc.createElement('div');
        barB.className = 'profile-compare-bar ref';
        const fillB = doc.createElement('span');
        fillB.style.width = '100%';
        barB.append(fillB);

        bars.append(barA, barB);
        row.append(head, bars);
        rows.append(row);
      }
      box.append(rows);
      contentMount.append(box);
      return;
    }

    if (activeTab === 'discover') {
      const box = doc.createElement('div');
      box.className = 'profile-stage';
      const disc = profile.discover;
      for (const item of disc?.highlights || []) {
        const card = doc.createElement('div');
        card.className = 'profile-layer-detail';
        card.textContent = item;
        box.append(card);
      }
      if (disc?.fieldNote) {
        const note = doc.createElement('div');
        note.className = 'profile-quiz-feedback';
        note.textContent = disc.fieldNote;
        box.append(note);
      }
      if (disc?.sourceUrl) {
        const link = doc.createElement('a');
        link.className = 'profile-source-link';
        link.href = disc.sourceUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = `${disc.sourceLabel || 'NASA REFERENCE'} ↗`;
        box.append(link);
      }
      contentMount.append(box);
      return;
    }

    if (activeTab === 'quiz') {
      const questions = profile.quiz || [];
      if (!questions.length) return;
      if (quizIndex >= questions.length) quizIndex = 0;
      const q = questions[quizIndex];

      const wrap = doc.createElement('div');
      wrap.className = 'profile-quiz';

      const qText = doc.createElement('p');
      qText.className = 'profile-quiz-q';
      qText.textContent = `Q${quizIndex + 1}/${questions.length}: ${q.q}`;
      wrap.append(qText);

      const opts = doc.createElement('div');
      opts.className = 'profile-quiz-opts';
      q.options.forEach((opt, idx) => {
        const btn = doc.createElement('button');
        btn.type = 'button';
        btn.className = 'orbit-quiz-opt';
        btn.textContent = opt;
        if (selectedOption !== null) {
          btn.disabled = true;
          if (idx === q.answer) btn.classList.add('correct');
          else if (idx === selectedOption) btn.classList.add('wrong');
        }
        btn.addEventListener('click', () => {
          selectedOption = idx;
          if (idx === q.answer) onQuizComplete?.(activeId, profile);
          renderTabContent();
        });
        opts.append(btn);
      });
      wrap.append(opts);

      if (selectedOption !== null) {
        const fb = doc.createElement('div');
        fb.className = 'profile-quiz-feedback';
        const prefix = selectedOption === q.answer ? 'Correct — ' : 'Not quite — ';
        fb.textContent = prefix + q.explanation;
        wrap.append(fb);
      }

      if (questions.length > 1) {
        const nav = doc.createElement('div');
        nav.className = 'profile-quiz-nav';
        const nextBtn = doc.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'tool-btn';
        nextBtn.textContent = quizIndex + 1 < questions.length ? 'NEXT QUESTION →' : 'RESTART QUIZ';
        nextBtn.addEventListener('click', () => {
          quizIndex = (quizIndex + 1) % questions.length;
          selectedOption = null;
          renderTabContent();
        });
        nav.append(nextBtn);
        wrap.append(nav);
      }

      contentMount.append(wrap);
    }
  }

  function setObject(id, { trail = [], relations = [], initialTab = 'explore', onTabChange } = {}) {
    activeId = id;
    activeTab = initialTab;
    activeLayerIndex = 0;
    quizIndex = 0;
    selectedOption = null;

    if (breadcrumbsMount && trail.length) {
      renderBreadcrumbs(breadcrumbsMount, trail, (item) => onNavigateTopic?.(item.action), doc);
    }

    if (tabsMount) {
      tabsCtrl = createTabs(tabsMount, {
        tabs: PROFILE_TABS,
        activeId: activeTab,
        label: 'Object learning sections',
        doc,
        onChange: (nextTab) => {
          activeTab = nextTab;
          onTabChange?.(nextTab);
          renderTabContent();
        }
      });
    }

    if (relatedMount) {
      renderRelatedTopics(relatedMount, relations, (target) => onNavigateTopic?.(target), { doc });
    }

    renderTabContent();
  }

  return {
    setObject,
    setTab(tab) {
      activeTab = tab;
      tabsCtrl?.setActive(tab);
      renderTabContent();
    },
    getActiveId: () => activeId
  };
}
