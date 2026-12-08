/**
 * Earth Observatory 3D scene. Loaded lazily the first time the Earth page opens.
 *
 * - Day/night shading, twilight and city lights from a calculated Sun direction.
 * - Rotating cloud layer, atmospheric rim, calculated Moon and compressed Moon orbit.
 * - Click-to-select location, zoom and rotation, keyboard control.
 * - Runs as one task on the shared scheduler; every GPU resource is released in dispose().
 *
 * The renderer exists only while the page is open, so ORBIT never holds two
 * live WebGL contexts, which matters on phones.
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { sunPosition, moonPosition, equatorialToScene, earthRotation } from './earth-geometry.js';

export const MOON_SCENE_UNITS_PER_MEAN_DISTANCE = 3.6;
export const MOON_RADIUS_RATIO = 1737.4 / 6371.0;
const MEAN_MOON_KM = 384400;
const DEG = Math.PI / 180;

const DAY_VERT = /* glsl */`
varying vec2 vUv; varying vec3 vNormalW;
void main(){ vUv = uv; vNormalW = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

const DAY_FRAG = /* glsl */`
uniform sampler2D dayMap; uniform sampler2D nightMap; uniform vec3 sunDir; uniform float nightLights;
varying vec2 vUv; varying vec3 vNormalW;
void main(){
  vec3 n = normalize(vNormalW);
  float d = dot(n, normalize(sunDir));
  float dayMix = smoothstep(-0.07, 0.16, d);
  vec3 dayTex = texture2D(dayMap, vUv).rgb;
  vec3 nightTex = texture2D(nightMap, vUv).rgb;
  vec3 lit = dayTex * (0.16 + 0.92 * max(d, 0.0));
  vec3 dark = dayTex * 0.012 + nightTex * vec3(1.0, 0.82, 0.55) * 1.35 * nightLights;
  float twilight = smoothstep(-0.07, 0.02, d) * (1.0 - smoothstep(0.02, 0.2, d));
  vec3 color = mix(dark, lit, dayMix) + vec3(1.0, 0.42, 0.16) * twilight * 0.07;
  gl_FragColor = vec4(color, 1.0);
  #include <colorspace_fragment>
}`;

const ATMO_VERT = /* glsl */`
varying vec3 vNormalW; varying vec3 vViewDir;
void main(){
  vec4 world = modelMatrix * vec4(position, 1.0);
  vNormalW = normalize(mat3(modelMatrix) * normal);
  vViewDir = normalize(cameraPosition - world.xyz);
  gl_Position = projectionMatrix * viewMatrix * world;
}`;

const ATMO_FRAG = /* glsl */`
uniform vec3 sunDir; varying vec3 vNormalW; varying vec3 vViewDir;
void main(){
  float rim = pow(1.0 - max(dot(normalize(vNormalW), normalize(vViewDir)), 0.0), 2.6);
  float sunSide = dot(normalize(vNormalW), normalize(sunDir));
  float lit = smoothstep(-0.35, 0.55, sunSide);
  vec3 blue = vec3(0.26, 0.58, 1.0);
  vec3 warm = vec3(1.0, 0.52, 0.26);
  float horizon = 1.0 - smoothstep(0.0, 0.35, abs(sunSide));
  vec3 color = mix(blue, warm, horizon * 0.55);
  gl_FragColor = vec4(color, rim * lit * 0.95);
  #include <colorspace_fragment>
}`;

function seeded(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

function proceduralEarthTexture() {
  const c = document.createElement('canvas');
  c.width = 1024; c.height = 512;
  const x = c.getContext('2d');
  x.fillStyle = '#0d3b66'; x.fillRect(0, 0, 1024, 512);
  const r = seeded(7);
  x.fillStyle = '#2f6b3f';
  for (let i = 0; i < 70; i++) { x.beginPath(); x.ellipse(r() * 1024, 90 + r() * 330, 18 + r() * 70, 10 + r() * 40, r() * 3, 0, 6.28); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function glowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,248,230,1)'); g.addColorStop(0.18, 'rgba(255,236,200,.55)'); g.addColorStop(1, 'rgba(255,210,150,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/** Latitude/longitude (degrees, east-positive) to a point in the Earth's local frame. */
export function latLonToLocal(latDeg, lonDeg, radius = 1) {
  const la = latDeg * DEG, lo = lonDeg * DEG;
  return new THREE.Vector3(radius * Math.cos(la) * Math.cos(lo), radius * Math.sin(la), -radius * Math.cos(la) * Math.sin(lo));
}
export function localToLatLon(v) {
  const n = v.clone().normalize();
  return { lat: Math.asin(THREE.MathUtils.clamp(n.y, -1, 1)) / DEG, lon: Math.atan2(-n.z, n.x) / DEG };
}

export function createEarthObservatory({ stage, scheduler, textureBase, onFrame, onLocation, onImagery, reducedMotion = () => false }) {
  const compact = matchMedia('(max-width: 700px)').matches;
  const disposables = [];
  const track = (o) => { disposables.push(o); return o; };
  const cleanup = [];
  const listen = (t, type, fn, opts) => { t.addEventListener(type, fn, opts); cleanup.push(() => t.removeEventListener(type, fn, opts)); };

  const renderer = new THREE.WebGLRenderer({ antialias: !compact, alpha: false, powerPreference: 'high-performance' });
  let maxPixelRatio = Math.min(devicePixelRatio || 1, compact ? 1.5 : 2);
  renderer.setPixelRatio(maxPixelRatio);
  renderer.setClearColor(0x050914, 1);
  renderer.domElement.className = 'earth-canvas';
  renderer.domElement.setAttribute('role', 'img');
  renderer.domElement.setAttribute('aria-label', 'Interactive 3D Earth with calculated daylight and the Moon');
  stage.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 300);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.06;
  controls.enablePan = false; controls.minDistance = 1.7; controls.maxDistance = 12;
  controls.rotateSpeed = 0.6; controls.zoomSpeed = 0.7; controls.autoRotateSpeed = 0.45;
  controls.autoRotate = !reducedMotion();

  const loader = new THREE.TextureLoader(); loader.crossOrigin = 'anonymous';
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  let usingFallback = false, pendingTextures = 4, disposed = false;

  const sunLight = new THREE.DirectionalLight(0xffffff, 2.6); scene.add(sunLight);
  scene.add(new THREE.AmbientLight(0x1a2a44, 0.35));

  const segW = compact ? 64 : 112, segH = compact ? 48 : 80;
  const sphere = track(new THREE.SphereGeometry(1, segW, segH));

  const dayTex = { value: null }, nightTex = { value: null };
  const earthMat = track(new THREE.ShaderMaterial({
    vertexShader: DAY_VERT, fragmentShader: DAY_FRAG,
    uniforms: { dayMap: dayTex, nightMap: nightTex, sunDir: { value: new THREE.Vector3(1, 0, 0) }, nightLights: { value: 1 } }
  }));
  const earth = new THREE.Mesh(sphere, earthMat); scene.add(earth);

  const cloudMat = track(new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, depthWrite: false }));
  const clouds = new THREE.Mesh(sphere, cloudMat); clouds.scale.setScalar(1.011); scene.add(clouds);

  const atmoMat = track(new THREE.ShaderMaterial({
    vertexShader: ATMO_VERT, fragmentShader: ATMO_FRAG, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { sunDir: { value: new THREE.Vector3(1, 0, 0) } }
  }));
  const atmosphere = new THREE.Mesh(sphere, atmoMat); atmosphere.scale.setScalar(1.045); scene.add(atmosphere);

  const moonMat = track(new THREE.MeshStandardMaterial({ color: 0xb9b9b9, roughness: 1, metalness: 0 }));
  const moon = new THREE.Mesh(track(new THREE.SphereGeometry(MOON_RADIUS_RATIO, 48, 32)), moonMat); scene.add(moon);

  const orbitGeo = track(new THREE.BufferGeometry());
  const ORBIT_SAMPLES = 128;
  orbitGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array((ORBIT_SAMPLES + 1) * 3), 3));
  const orbitLine = new THREE.Line(orbitGeo, track(new THREE.LineBasicMaterial({ color: 0x76d7ff, transparent: true, opacity: 0.32 })));
  scene.add(orbitLine);
  let lastOrbitMs = -Infinity;

  const glowMat = track(new THREE.SpriteMaterial({ map: track(glowTexture()), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.9 }));
  const sunGlow = new THREE.Sprite(glowMat); sunGlow.scale.setScalar(16); scene.add(sunGlow);

  // Stars: one draw call.
  const starRand = seeded(11), starCount = compact ? 1100 : 2200, sp = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const u = starRand() * 2 - 1, a = starRand() * Math.PI * 2, s = Math.sqrt(1 - u * u);
    sp[i * 3] = 120 * s * Math.cos(a); sp[i * 3 + 1] = 120 * u; sp[i * 3 + 2] = 120 * s * Math.sin(a);
  }
  const starGeo = track(new THREE.BufferGeometry()); starGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const stars = new THREE.Points(starGeo, track(new THREE.PointsMaterial({ color: 0xcfe2ff, size: 1.3, sizeAttenuation: false, transparent: true, opacity: 0.8, depthWrite: false })));
  scene.add(stars);

  // Selected-location marker lives in the Earth's frame so it turns with the planet.
  const marker = new THREE.Group(); marker.visible = false; earth.add(marker);
  const ringGeo = track(new THREE.RingGeometry(0.022, 0.03, 40));
  const ringMat = track(new THREE.MeshBasicMaterial({ color: 0x76d7ff, side: THREE.DoubleSide, transparent: true, depthTest: false }));
  const ring = new THREE.Mesh(ringGeo, ringMat); ring.renderOrder = 5; marker.add(ring);
  const dotMat = track(new THREE.MeshBasicMaterial({ color: 0xffffff, depthTest: false }));
  const dot = new THREE.Mesh(track(new THREE.CircleGeometry(0.008, 16)), dotMat); dot.renderOrder = 6; marker.add(dot);

  function loadTexture(file, assign, { srgb = true } = {}) {
    loader.load(textureBase + file, (t) => {
      if (disposed) { t.dispose(); return; }
      if (srgb) t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = maxAniso;
      track(t); assign(t); done(false);
    }, undefined, () => { if (!disposed) { assign(null); done(true); } });
  }
  function done(failed) {
    if (failed) usingFallback = true;
    if (--pendingTextures <= 0) onImagery?.({ ready: true, fallback: usingFallback });
  }
  loadTexture('2k_earth_daymap.jpg', (t) => { dayTex.value = t || track(proceduralEarthTexture()); });
  loadTexture('2k_earth_nightmap.jpg', (t) => { nightTex.value = t || track(new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1)); if (!t) nightTex.value.needsUpdate = true; });
  loadTexture('2k_earth_clouds.jpg', (t) => { if (t) { cloudMat.alphaMap = t; cloudMat.needsUpdate = true; } else clouds.visible = false; }, { srgb: false });
  loadTexture('2k_moon.jpg', (t) => { if (t) { moonMat.map = t; moonMat.color.set(0xffffff); moonMat.needsUpdate = true; } });
  // placeholder textures keep the shader valid until the real ones arrive
  const blank = track(new THREE.DataTexture(new Uint8Array([6, 12, 24, 255]), 1, 1)); blank.needsUpdate = true;
  dayTex.value = blank; nightTex.value = blank;

  const state = {
    live: true, rate: 0, simMs: Date.now(),
    layers: { clouds: true, lights: true, moonOrbit: true, autoRotate: !reducedMotion() },
    location: null
  };

  function resize() {
    const w = Math.max(stage.clientWidth, 1), h = Math.max(stage.clientHeight, 1);
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize); ro.observe(stage); resize();
  cleanup.push(() => ro.disconnect());

  // Start with the day side in view, terminator to one side.
  (function initialCamera() {
    const sun = sunPosition(new Date(state.simMs)), s = equatorialToScene(sun.ra, sun.dec);
    const dir = new THREE.Vector3(s.x, s.y, s.z).applyAxisAngle(new THREE.Vector3(0, 1, 0), -0.7);
    dir.y = Math.max(dir.y, 0) + 0.18; camera.position.copy(dir.normalize().multiplyScalar(compact ? 5 : 4.1));
    controls.update();
  })();

  function updateOrbit(centerMs) {
    if (Math.abs(centerMs - lastOrbitMs) < 3 * 86400000) return;
    lastOrbitMs = centerMs;
    const pos = orbitGeo.attributes.position, span = 27.3217 * 86400000;
    for (let i = 0; i <= ORBIT_SAMPLES; i++) {
      const m = moonPosition(new Date(centerMs - span / 2 + (span * i) / ORBIT_SAMPLES));
      const v = equatorialToScene(m.ra, m.dec);
      const r = (m.distanceKm / MEAN_MOON_KM) * MOON_SCENE_UNITS_PER_MEAN_DISTANCE;
      pos.setXYZ(i, v.x * r, v.y * r, v.z * r);
    }
    pos.needsUpdate = true; orbitGeo.computeBoundingSphere();
  }

  let infoClock = 0, cloudDrift = 0, slowFrames = 0, fastFrames = 0;
  const _dir = new THREE.Vector3(), _toEarth = new THREE.Vector3(), _xAxis = new THREE.Vector3(1, 0, 0);

  function frame(dt) {
    if (state.live) state.simMs = Date.now(); else state.simMs += dt * state.rate * 1000;
    const date = new Date(state.simMs);
    const sun = sunPosition(date), mp = moonPosition(date);
    const s = equatorialToScene(sun.ra, sun.dec), m = equatorialToScene(mp.ra, mp.dec);

    earthMat.uniforms.sunDir.value.set(s.x, s.y, s.z); atmoMat.uniforms.sunDir.value.set(s.x, s.y, s.z);
    earthMat.uniforms.nightLights.value = state.layers.lights ? 1 : 0;
    sunLight.position.set(s.x * 60, s.y * 60, s.z * 60); sunGlow.position.set(s.x * 60, s.y * 60, s.z * 60);
    const rot = earthRotation(date);
    earth.rotation.y = rot;
    cloudDrift += dt * 0.0006 * (state.live ? 1 : Math.max(1, Math.abs(state.rate) / 3600));
    clouds.rotation.y = rot + cloudDrift; clouds.visible = state.layers.clouds && !!cloudMat.alphaMap;

    const r = (mp.distanceKm / MEAN_MOON_KM) * MOON_SCENE_UNITS_PER_MEAN_DISTANCE;
    moon.position.set(m.x * r, m.y * r, m.z * r);
    _toEarth.copy(moon.position).negate().normalize(); moon.quaternion.setFromUnitVectors(_xAxis, _toEarth);
    orbitLine.visible = state.layers.moonOrbit; if (orbitLine.visible) updateOrbit(state.simMs);

    controls.autoRotate = state.layers.autoRotate && !reducedMotion();
    controls.update();
    renderer.render(scene, camera);

    // adaptive quality: step the pixel ratio down if frames stay slow
    const fps = dt > 0 ? 1 / dt : 60;
    if (fps < 28) { slowFrames++; fastFrames = 0; } else { fastFrames++; slowFrames = Math.max(0, slowFrames - 1); }
    if (slowFrames > 90 && maxPixelRatio > 1) { maxPixelRatio = Math.max(1, maxPixelRatio - 0.25); renderer.setPixelRatio(maxPixelRatio); resize(); slowFrames = 0; }

    infoClock += dt;
    if (infoClock > 0.25) {
      infoClock = 0;
      onFrame?.({ date, live: state.live, rate: state.rate, sun, moon: mp, location: state.location });
    }
  }

  const removeTask = scheduler.add('earth', frame, { active: () => !disposed });

  // ----- interaction -----
  const raycaster = new THREE.Raycaster(), ndc = new THREE.Vector2();
  let down = null;
  function pickAt(clientX, clientY) {
    const rect = renderer.domElement.getBoundingClientRect();
    ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObject(earth, false)[0];
    return hit ? localToLatLon(earth.worldToLocal(hit.point.clone())) : null;
  }
  listen(renderer.domElement, 'pointerdown', (e) => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
  listen(renderer.domElement, 'pointerup', (e) => {
    if (!down) return;
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y), held = performance.now() - down.t;
    down = null;
    if (moved < 5 && held < 600) { const p = pickAt(e.clientX, e.clientY); if (p) setLocation(p.lat, p.lon, { fromPointer: true }); }
  });
  listen(stage, 'keydown', (e) => {
    const axisY = new THREE.Vector3(0, 1, 0);
    const step = 0.12;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { camera.position.applyAxisAngle(axisY, e.key === 'ArrowLeft' ? step : -step); }
    else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      const right = new THREE.Vector3().crossVectors(camera.up, camera.position).normalize();
      const next = camera.position.clone().applyAxisAngle(right, e.key === 'ArrowUp' ? -step : step);
      if (Math.abs(next.clone().normalize().y) < 0.97) camera.position.copy(next);
    } else if (e.key === '+' || e.key === '=') zoom(0.85);
    else if (e.key === '-' || e.key === '_') zoom(1.18);
    else return;
    e.preventDefault(); controls.update();
  });

  function setLocation(lat, lon, { fromPointer = false } = {}) {
    lat = THREE.MathUtils.clamp(lat, -90, 90); lon = ((lon + 180) % 360 + 360) % 360 - 180;
    state.location = { lat, lon };
    marker.visible = true;
    const p = latLonToLocal(lat, lon, 1.004);
    marker.position.copy(p); marker.lookAt(p.clone().multiplyScalar(2));
    onLocation?.({ lat, lon, fromPointer });
  }
  function clearLocation() { state.location = null; marker.visible = false; }
  function zoom(factor) {
    _dir.copy(camera.position).multiplyScalar(factor);
    const d = THREE.MathUtils.clamp(_dir.length(), controls.minDistance, controls.maxDistance);
    camera.position.copy(_dir.setLength(d)); controls.update();
  }
  function resetView() {
    const sun = sunPosition(new Date(state.simMs)), s = equatorialToScene(sun.ra, sun.dec);
    const dir = new THREE.Vector3(s.x, s.y, s.z).applyAxisAngle(new THREE.Vector3(0, 1, 0), -0.7);
    dir.y = Math.max(dir.y, 0) + 0.18; camera.position.copy(dir.normalize().multiplyScalar(compact ? 5 : 4.1)); controls.update();
  }
  /** Rotate the camera so a location faces the viewer. */
  function focusLocation(lat, lon) {
    const local = latLonToLocal(lat, lon, 1), world = earth.localToWorld(local.clone()).normalize();
    camera.position.copy(world.multiplyScalar(Math.max(camera.position.length(), 2.6))); controls.update();
  }

  function dispose() {
    if (disposed) return;
    disposed = true; removeTask();
    cleanup.splice(0).forEach((fn) => fn());
    controls.dispose();
    for (const d of disposables) d.dispose?.();
    scene.traverse((o) => { if (o.material?.map) o.material.map.dispose?.(); });
    renderer.dispose(); renderer.forceContextLoss?.();
    renderer.domElement.remove();
  }

  return {
    state, setLocation, clearLocation, focusLocation, zoom, resetView, dispose,
    setTime({ live, rate, offsetHours }) {
      if (live !== undefined) { state.live = live; if (live) state.rate = 0; }
      if (rate !== undefined) { state.rate = rate; if (rate !== 0) state.live = false; }
      if (offsetHours !== undefined) { state.live = false; state.rate = 0; state.simMs = Date.now() + offsetHours * 3600000; }
    },
    setLayer(name, on) { if (name in state.layers) state.layers[name] = !!on; },
    get usingFallbackImagery() { return usingFallback; }
  };
}
