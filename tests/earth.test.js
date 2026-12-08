import test from 'node:test';
import assert from 'node:assert/strict';
import { sunPosition, moonPosition, subsolarPoint, moonPhase, sunAltitude, twilightLabel, equatorialToScene, meanSolarHours } from '../src/earth/earth-geometry.js';

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b} (±${tol})`);

test('Sun declination matches the 2026 equinox and solstices', () => {
  near(sunPosition(new Date('2026-03-20T14:46:00Z')).dec, 0, 0.1, 'March equinox');
  near(sunPosition(new Date('2026-06-21T08:24:00Z')).dec, 23.44, 0.1, 'June solstice');
  near(sunPosition(new Date('2026-12-21T15:50:00Z')).dec, -23.44, 0.1, 'December solstice');
});

test('subsolar point follows UTC and the equation of time', () => {
  const p = subsolarPoint(new Date('2026-12-08T12:00:00Z'));
  near(p.lat, -22.8, 0.4, 'declination on 8 December');
  near(p.lon, -2.0, 0.3, 'longitude on 8 December (equation of time ≈ +8 min puts the Sun west of Greenwich at 12:00 UTC)');
  const q = subsolarPoint(new Date('2026-12-08T18:00:00Z'));
  near(q.lon, -2.0 - 90, 0.3, 'six hours later the Sun is 90° further west');
});

test('Moon elongation is near zero at the April 2024 total eclipse and near 180° at the March 2025 lunar eclipse', () => {
  const eclipse = moonPhase(new Date('2024-04-08T18:20:00Z'));
  assert.ok(eclipse.elongation < 1.5 || eclipse.elongation > 358.5, `elongation ${eclipse.elongation}`);
  assert.equal(eclipse.name, 'New Moon');
  const full = moonPhase(new Date('2025-03-14T07:00:00Z'));
  near(full.elongation, 180, 1.5, 'full moon');
  assert.equal(full.name, 'Full Moon');
  assert.ok(full.illumination > 0.99);
});

test('Moon distance stays within its real perigee–apogee range', () => {
  for (let d = 0; d < 60; d += 3) {
    const km = moonPosition(new Date(Date.UTC(2026, 0, 1 + d))).distanceKm;
    assert.ok(km > 354000 && km < 408000, `distance ${km}`);
  }
});

test('sun altitude is high at the subsolar point and negative on the opposite side', () => {
  const date = new Date('2026-12-08T12:00:00Z');
  const s = subsolarPoint(date);
  near(sunAltitude(date, s.lat, s.lon), 90, 0.2, 'zenith');
  assert.ok(sunAltitude(date, -s.lat, s.lon + 180) < -80);
  assert.equal(twilightLabel(10), 'Daylight');
  assert.equal(twilightLabel(-3), 'Civil twilight');
  assert.equal(twilightLabel(-20), 'Night');
});

test('scene vectors are unit length and place the March equinox on +x', () => {
  const v = equatorialToScene(0, 0);
  near(v.x, 1, 1e-9, 'x'); near(v.y, 0, 1e-9, 'y'); near(v.z, 0, 1e-9, 'z');
  const w = equatorialToScene(90, 0);
  near(w.z, -1, 1e-9, '+RA 90° runs toward -z');
  const u = equatorialToScene(123, 45);
  near(Math.hypot(u.x, u.y, u.z), 1, 1e-9, 'unit');
  near(meanSolarHours(new Date('2026-01-01T12:00:00Z'), 90), 18, 1e-9, 'mean solar time at 90°E');
});
