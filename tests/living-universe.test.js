import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const luCss = readFileSync(new URL('../src/styles/living-universe.css', import.meta.url), 'utf8');
const mainJs = readFileSync(new URL('../src/app/main.js', import.meta.url), 'utf8');

test('Living Universe color system defines all 10 cosmic tokens and light theme overrides', () => {
  for (const hex of ['#05070D', '#080D19', '#101A30', '#477BFF', '#64DDF5', '#9275F5', '#F1F5FF', '#8792A8', '#80D6B0', '#F6C96B']) {
    assert.ok(luCss.includes(hex), `Missing color token ${hex}`);
  }
  assert.ok(luCss.includes('body.orbit-light'));
});

test('Living Universe animation language and 5 button variants are defined with reduced-motion support', () => {
  for (const anim of [
    'luStellarReveal',
    'luNebulaDrift',
    'luOrbitalMotion',
    'lu-gravity-pull',
    'luSupernovaFlash',
    'lu-portal',
    'luConstellationDraw',
    'luQuantumPulse',
    'luAuroraFlow',
    'luTelescopeFocus',
    'luEventHorizon',
    '[data-depth]'
  ]) {
    assert.ok(luCss.includes(anim), `Missing animation ${anim}`);
  }
  for (const btn of ['.lu-btn-stellar', '.lu-btn-orbit', '.lu-btn-nebula', '.lu-btn-magnetic', '.lu-btn-launch']) {
    assert.ok(luCss.includes(btn), `Missing button variant ${btn}`);
  }
  assert.ok(luCss.includes('prefers-reduced-motion: reduce'));
});

test('Homepage Living Universe sections, Cosmic Portal, and scroll progress are wired', () => {
  assert.ok(html.includes('href="./src/styles/living-universe.css"'));
  assert.ok(html.includes('id="cosmicPortal"'));
  assert.ok(html.includes('class="lu-dest-mosaic"'));
  assert.ok(html.includes('class="lu-spotlight-grid"'));
  assert.ok(html.includes('class="lu-mission-strip"'));
  assert.ok(html.includes('class="lu-footer"'));
  assert.ok(mainJs.includes('function triggerCosmicPortal'));
  assert.ok(mainJs.includes('data-landing-profile'));
  assert.ok(mainJs.includes('data-landing-topic'));
  assert.ok(mainJs.includes('lu-scroll-progress'));
});
