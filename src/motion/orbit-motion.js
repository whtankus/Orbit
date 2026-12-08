/**
 * ORBIT Central 3D & Cinematic Motion Engine
 * Provides unified scroll-driven depth, 3D card perspective tilt, pointer-responsive
 * lighting, magnetic actions, section atmosphere transitions, numerical interpolation,
 * and IntersectionObserver reveals while respecting prefers-reduced-motion.
 */

const SECTION_ATMOSPHERES = {
  explore: { accent: '#76D7FF', secondary: '#9A8CFF', glowX: '65%' },
  discover: { accent: '#9A8CFF', secondary: '#76D7FF', glowX: '28%' },
  sky: { accent: '#76D7FF', secondary: '#6BA4FF', glowX: '50%' },
  history: { accent: '#F6C879', secondary: '#9A8CFF', glowX: '35%' },
  missions: { accent: '#76D7FF', secondary: '#5EEAD4', glowX: '72%' },
  compare: { accent: '#76D7FF', secondary: '#F6C879', glowX: '50%' },
  research: { accent: '#9A8CFF', secondary: '#76D7FF', glowX: '78%' }
};

export function createOrbitMotionEngine() {
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  const cleanupTasks = [];
  let revealObserver = null;

  const isReduced = () => reducedMotionQuery.matches;
  const canHover3D = () => !isReduced() && finePointerQuery.matches;

  function setSectionAtmosphere(pageKey = 'explore') {
    const preset = SECTION_ATMOSPHERES[pageKey] || SECTION_ATMOSPHERES.explore;
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--atmos-accent', preset.accent);
    rootStyle.setProperty('--atmos-secondary', preset.secondary);
    rootStyle.setProperty('--atmos-glow-x', preset.glowX);
  }

  function animateNumber(el, targetValue, formatter, duration = 380) {
    if (!el || !Number.isFinite(targetValue)) return;
    if (isReduced()) {
      el.textContent = formatter(targetValue);
      el.dataset.numValue = String(targetValue);
      return;
    }
    const fromValue = Number(el.dataset.numValue);
    if (!Number.isFinite(fromValue) || Math.abs(fromValue - targetValue) < 0.0001) {
      el.textContent = formatter(targetValue);
      el.dataset.numValue = String(targetValue);
      return;
    }
    if (el._numAnim) cancelAnimationFrame(el._numAnim);
    const start = performance.now();
    const tick = now => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = formatter(fromValue + (targetValue - fromValue) * eased);
      if (t < 1) {
        el._numAnim = requestAnimationFrame(tick);
      } else {
        el.dataset.numValue = String(targetValue);
        el._numAnim = null;
      }
    };
    el._numAnim = requestAnimationFrame(tick);
  }

  function bindScrollContainers(containers) {
    containers.forEach(container => {
      if (!container) return;
      let rafId = 0;
      const update = () => {
        rafId = 0;
        const maxScroll = Math.max(1, container.scrollHeight - container.clientHeight);
        const progress = Math.min(1, Math.max(0, container.scrollTop / maxScroll));
        container.style.setProperty('--scroll-progress', progress.toFixed(4));
        container.style.setProperty('--scroll-y', container.scrollTop.toFixed(1) + 'px');
        if (isReduced()) return;
        const depthNodes = container.querySelectorAll('[data-depth]');
        const viewHeight = container.clientHeight || window.innerHeight;
        depthNodes.forEach(node => {
          const rect = node.getBoundingClientRect();
          const centerOffset = (rect.top + rect.height * 0.5 - viewHeight * 0.5) / Math.max(1, viewHeight);
          const depth = Number(node.dataset.depth) || 12;
          const shift = Math.max(-28, Math.min(28, -centerOffset * depth));
          node.style.setProperty('--depth-y', shift.toFixed(2) + 'px');
        });
      };
      const onScroll = () => {
        if (!rafId) rafId = requestAnimationFrame(update);
      };
      container.addEventListener('scroll', onScroll, { passive: true });
      cleanupTasks.push(() => {
        container.removeEventListener('scroll', onScroll);
        if (rafId) cancelAnimationFrame(rafId);
      });
    });
  }

  function attachTiltCards(selector) {
    const cards = document.querySelectorAll(selector);
    cards.forEach(card => {
      card.classList.add('orbit-tilt-card');
      let rafId = 0;
      let lastX = 0.5;
      let lastY = 0.5;
      const applyTilt = () => {
        rafId = 0;
        if (!canHover3D()) return;
        const rx = ((0.5 - lastY) * 6).toFixed(2) + 'deg';
        const ry = ((lastX - 0.5) * 6).toFixed(2) + 'deg';
        card.style.setProperty('--tilt-rx', rx);
        card.style.setProperty('--tilt-ry', ry);
        card.style.setProperty('--mx', (lastX * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (lastY * 100).toFixed(1) + '%');
      };
      const onMove = event => {
        if (!canHover3D()) return;
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        lastX = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
        lastY = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
        if (!rafId) rafId = requestAnimationFrame(applyTilt);
      };
      const onLeave = () => {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        card.style.setProperty('--tilt-rx', '0deg');
        card.style.setProperty('--tilt-ry', '0deg');
      };
      card.addEventListener('pointermove', onMove, { passive: true });
      card.addEventListener('pointerleave', onLeave, { passive: true });
      cleanupTasks.push(() => {
        card.removeEventListener('pointermove', onMove);
        card.removeEventListener('pointerleave', onLeave);
        if (rafId) cancelAnimationFrame(rafId);
      });
    });
  }

  function attachMagneticButtons(selector) {
    const buttons = document.querySelectorAll(selector);
    buttons.forEach(btn => {
      btn.classList.add('orbit-magnetic');
      const onMove = event => {
        if (!canHover3D()) return;
        const rect = btn.getBoundingClientRect();
        const dx = ((event.clientX - (rect.left + rect.width * 0.5)) / Math.max(1, rect.width)) * 8;
        const dy = ((event.clientY - (rect.top + rect.height * 0.5)) / Math.max(1, rect.height)) * 6;
        btn.style.setProperty('--mag-x', dx.toFixed(2) + 'px');
        btn.style.setProperty('--mag-y', dy.toFixed(2) + 'px');
      };
      const onLeave = () => {
        btn.style.setProperty('--mag-x', '0px');
        btn.style.setProperty('--mag-y', '0px');
      };
      btn.addEventListener('pointermove', onMove, { passive: true });
      btn.addEventListener('pointerleave', onLeave, { passive: true });
      cleanupTasks.push(() => {
        btn.removeEventListener('pointermove', onMove);
        btn.removeEventListener('pointerleave', onLeave);
      });
    });
  }

  function observeReveals(selector) {
    const nodes = document.querySelectorAll(selector);
    if (!nodes.length) return;
    if (isReduced() || !('IntersectionObserver' in window)) {
      nodes.forEach(node => node.classList.add('orbit-in-view'));
      return;
    }
    revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('orbit-in-view');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    nodes.forEach((el, idx) => {
      el.classList.add('orbit-reveal');
      el.style.setProperty('--reveal-delay', ((idx % 6) * 45) + 'ms');
      revealObserver.observe(el);
    });
  }

  function destroy() {
    revealObserver?.disconnect();
    revealObserver = null;
    while (cleanupTasks.length) {
      const fn = cleanupTasks.pop();
      try { fn(); } catch (_) {}
    }
  }

  return {
    isReduced,
    setSectionAtmosphere,
    animateNumber,
    bindScrollContainers,
    attachTiltCards,
    attachMagneticButtons,
    observeReveals,
    destroy
  };
}
