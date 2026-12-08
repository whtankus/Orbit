/**
 * Earth Observatory page controller: DOM wiring only. The heavy 3D module is
 * imported the first time the page opens and disposed when it closes.
 */
import { sunAltitude, twilightLabel, meanSolarHours, moonPhase, subsolarPoint } from './earth-geometry.js';

export function formatLatLon(lat, lon) {
  const f = (v, pos, neg) => `${Math.abs(v).toFixed(2)}° ${v >= 0 ? pos : neg}`;
  return `${f(lat, 'N', 'S')}, ${f(lon, 'E', 'W')}`;
}

/** Validate coordinate text. Returns { lat, lon } or { error }. */
export function parseLatLon(latText, lonText) {
  const lat = Number(String(latText).trim()), lon = Number(String(lonText).trim());
  if (String(latText).trim() === '' || String(lonText).trim() === '') return { error: 'Enter both a latitude and a longitude.' };
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return { error: 'Coordinates must be numbers, for example 28.61 and 77.21.' };
  if (lat < -90 || lat > 90) return { error: 'Latitude must be between −90° (south) and 90° (north).' };
  if (lon < -180 || lon > 180) return { error: 'Longitude must be between −180° (west) and 180° (east).' };
  return { lat, lon };
}

export function formatHours(h) {
  const total = Math.round(h * 60) % 1440, hh = Math.floor(total / 60), mm = total % 60;
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

export function formatDistanceKm(km) { return `${(Math.round(km / 100) * 100).toLocaleString('en-US')} km`; }

export function createEarthPage({ scheduler, textureBase, store, toast = () => {}, doc = document }) {
  const $ = (id) => doc.getElementById(id);
  const stage = $('earthStage');
  if (!stage) return { setOpen() {} };

  const ui = { layers: { clouds: true, lights: true, moonOrbit: true, autoRotate: true }, location: null, rate: 0, live: true, offset: 0 };
  let obs = null, building = false, open = false, token = 0;
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced()) ui.layers.autoRotate = false;

  const setPressed = (el, on) => el?.setAttribute('aria-pressed', String(!!on));

  function syncLayerButtons() {
    doc.querySelectorAll('[data-earth-layer]').forEach((b) => setPressed(b, ui.layers[b.dataset.earthLayer]));
  }
  function syncTimeButtons() {
    setPressed($('earthLive'), ui.live);
    setPressed($('earthPause'), !ui.live && ui.rate === 0);
    setPressed($('earthRate1'), ui.rate === 3600);
    setPressed($('earthRate2'), ui.rate === 21600);
    $('earthOffset').value = String(ui.offset);
    $('earthOffsetValue').textContent = ui.live ? 'NOW' : `${ui.offset >= 0 ? '+' : '−'}${Math.abs(ui.offset).toFixed(1)} H`;
  }
  function syncSave() {
    const saved = store?.isSaved('body:Earth');
    setPressed($('earthSaveBtn'), saved);
    $('earthSaveBtn').textContent = saved ? '✓ SAVED TO MY OBSERVATORY' : '＋ SAVE TO MY OBSERVATORY';
  }

  function showFallback(message) {
    $('earthLoading').hidden = true;
    $('earthFallback').hidden = false;
    if (message) $('earthFallbackText').textContent = message;
  }

  function renderLocation(date) {
    const loc = ui.location;
    const readout = $('earthLocReadout');
    readout.hidden = !loc; $('earthLocNote').hidden = !loc; $('earthClearLoc').hidden = !loc;
    $('earthLocHint').hidden = !!loc;
    if (!loc) return;
    const alt = sunAltitude(date, loc.lat, loc.lon);
    $('earthLocCoords').textContent = formatLatLon(loc.lat, loc.lon);
    $('earthLocSun').textContent = `${alt >= 0 ? '+' : '−'}${Math.abs(alt).toFixed(1)}°`;
    $('earthLocLight').textContent = twilightLabel(alt);
    $('earthLocTime').textContent = formatHours(meanSolarHours(date, loc.lon));
  }

  function onFrame({ date, live, rate, moon }) {
    const utc = date.toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
    $('earthUtc').textContent = utc;
    $('earthHudTime').textContent = utc;
    $('earthHudMode').textContent = live ? 'LIVE · DEVICE CLOCK' : rate ? 'SIMULATED · TIME-LAPSE' : 'SIMULATED · PAUSED';
    const sub = subsolarPoint(date), mp = moonPhase(date);
    $('earthSubsolar').textContent = formatLatLon(sub.lat, sub.lon);
    $('earthMoonPhase').textContent = mp.name;
    $('earthMoonIllum').textContent = `${Math.round(mp.illumination * 100)}%`;
    $('earthMoonDist').textContent = `≈ ${formatDistanceKm(moon.distanceKm)}`;
    renderLocation(date);
  }

  function applyUiState() {
    if (!obs) return;
    for (const [k, v] of Object.entries(ui.layers)) obs.setLayer(k, v);
    if (ui.location) { obs.setLocation(ui.location.lat, ui.location.lon); }
  }

  function setLocation(lat, lon, { focus = false } = {}) {
    ui.location = { lat, lon };
    obs?.setLocation(lat, lon);
    if (focus) obs?.focusLocation(lat, lon);
    renderLocation(new Date());
    $('earthLat').value = lat.toFixed(2); $('earthLon').value = lon.toFixed(2);
  }

  async function build() {
    if (obs || building) return;
    building = true; const mine = ++token;
    $('earthLoading').hidden = false; $('earthFallback').hidden = true;
    try {
      const mod = await import('./earth-observatory.js');
      if (!open || mine !== token) return;
      obs = mod.createEarthObservatory({
        stage, scheduler, textureBase, reducedMotion: reduced,
        onFrame,
        onLocation: ({ lat, lon, fromPointer }) => { ui.location = { lat, lon }; $('earthLat').value = lat.toFixed(2); $('earthLon').value = lon.toFixed(2); renderLocation(new Date()); if (fromPointer) toast('LOCATION SELECTED'); },
        onImagery: ({ fallback }) => {
          $('earthLoading').hidden = true;
          $('earthImageryStatus').textContent = fallback ? 'Some imagery could not be loaded, so a simplified globe is shown in its place.' : '';
        }
      });
      applyUiState(); syncTimeButtons(); scheduler.wake();
    } catch (error) {
      console.warn('ORBIT Earth Observatory could not start.', error);
      showFallback('3D rendering is unavailable in this browser or on this device. The coordinate tools and reference data below still work.');
    } finally { building = false; }
  }

  function release() { if (obs) { obs.dispose(); obs = null; } }

  // ---- controls ----
  $('earthLive').addEventListener('click', () => { Object.assign(ui, { live: true, rate: 0, offset: 0 }); obs?.setTime({ live: true }); syncTimeButtons(); });
  $('earthPause').addEventListener('click', () => { Object.assign(ui, { live: false, rate: 0 }); obs?.setTime({ rate: 0, offsetHours: ui.offset }); syncTimeButtons(); });
  for (const [id, rate] of [['earthRate1', 3600], ['earthRate2', 21600]]) {
    $(id).addEventListener('click', () => {
      if (reduced() && !confirm('Your device asks for reduced motion. Start the time-lapse anyway?')) return;
      ui.live = false; ui.rate = rate; obs?.setTime({ rate }); syncTimeButtons();
    });
  }
  $('earthOffset').addEventListener('input', (e) => { ui.offset = Number(e.target.value); ui.live = ui.offset === 0 && ui.live; if (ui.offset !== 0) ui.live = false; ui.rate = 0; obs?.setTime({ offsetHours: ui.offset }); syncTimeButtons(); });
  doc.querySelectorAll('[data-earth-layer]').forEach((b) => b.addEventListener('click', () => { const k = b.dataset.earthLayer; ui.layers[k] = !ui.layers[k]; obs?.setLayer(k, ui.layers[k]); syncLayerButtons(); }));
  $('earthZoomIn').addEventListener('click', () => obs?.zoom(0.82));
  $('earthZoomOut').addEventListener('click', () => obs?.zoom(1.22));
  $('earthReset').addEventListener('click', () => obs?.resetView());

  $('earthCoordForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const result = parseLatLon($('earthLat').value, $('earthLon').value), err = $('earthCoordError');
    if (result.error) { err.textContent = result.error; err.hidden = false; return; }
    err.hidden = true; setLocation(result.lat, result.lon, { focus: true });
  });
  $('earthClearLoc').addEventListener('click', () => { ui.location = null; obs?.clearLocation(); $('earthLat').value = ''; $('earthLon').value = ''; renderLocation(new Date()); });
  $('earthGeolocate').addEventListener('click', () => {
    const err = $('earthCoordError');
    if (!navigator.geolocation) { err.textContent = 'This browser cannot provide a location. Enter coordinates instead.'; err.hidden = false; return; }
    err.hidden = true; toast('REQUESTING YOUR LOCATION');
    navigator.geolocation.getCurrentPosition(
      (pos) => setLocation(pos.coords.latitude, pos.coords.longitude, { focus: true }),
      () => { err.textContent = 'Location permission was not granted. You can still click the globe or enter coordinates.'; err.hidden = false; },
      { timeout: 8000, maximumAge: 600000 }
    );
  });
  $('earthSaveBtn').addEventListener('click', () => {
    if (!store) return;
    if (store.isSaved('body:Earth')) { store.remove('body:Earth'); toast('REMOVED FROM MY OBSERVATORY'); }
    else { store.save({ id: 'body:Earth', title: 'Earth', kind: 'Planet' }); toast('SAVED TO MY OBSERVATORY'); }
  });
  store?.subscribe(syncSave);
  syncLayerButtons(); syncTimeButtons(); syncSave();

  return {
    setOpen(next) {
      if (next === open) return;
      open = next;
      if (next) { store?.touchRecent({ id: 'dest:earth', title: 'Earth Observatory', kind: 'Destination' }); build(); }
      else { token++; release(); }
    }
  };
}
