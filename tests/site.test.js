import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const app = readFileSync(new URL("../src/app/main.js", import.meta.url), "utf8");
const styles = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
const planetarium = readFileSync(new URL("../src/planetarium/planetarium.js", import.meta.url), "utf8");
const stars = JSON.parse(readFileSync(new URL("../src/planetarium/data/stars.json", import.meta.url), "utf8"));
const skyCulture = JSON.parse(readFileSync(new URL("../src/planetarium/data/constellations.json", import.meta.url), "utf8"));

test("the page loads the standalone stylesheet and application module", () => {
  assert.match(html, /href="\.\/styles\.css"/);
  assert.match(html, /src="\.\/src\/app\/main\.js"/);
});

test("the application imports the JPL astronomy engine", () => {
  assert.match(app, /from '\.\.\/astronomy\/index\.js'/);
  assert.match(app, /function updatePlanetPositions/);
  assert.match(app, /orbitalPath\(name,simulationDate,240\)/);
});

test("the Solar System has a date control bounded to the JPL model interval", () => {
  assert.match(html, /id="simulationDate"[^>]*min="1800-01-01T00:00"[^>]*max="2050-12-31T23:59"/);
  assert.match(html, /JPL APPROX · J2000 ECLIPTIC/);
});

test("Night Sky reports calculated planet altitude and azimuth separately from its schematic stars", () => {
  assert.match(html, /id="skyPlanetReadout"/);
  assert.match(app, /observerEphemeris\(body,date,latitude,longitude\)/);
  assert.match(html, /SKY-AREA BORDERS/);
  assert.match(html, /proper motion is not propagated/);
  assert.match(html, /IAU\/Delporte/);
});

test("the external browser application module parses", () => {
  const source = app.replace(/^import\s+[\s\S]*?;\s*$/gm, "");
  assert.doesNotThrow(() => new Function(source));
});

test("the stylesheet has the observatory and responsive layouts", () => {
  assert.match(styles, /\.astro-timebar/);
  assert.match(styles, /@media\(max-width:600px\)/);
  assert.match(styles, /\.research-card/);
});

test("planetarium data contains a measured star catalogue and all IAU constellations", () => {
  assert.ok(stars.stars.length > 9000);
  assert.equal(skyCulture.constellations.length, 88);
  assert.equal(skyCulture.edges.length, 781);
});

test("every star used by the 88 Stellarium figures resolves to a Hipparcos catalogue row", () => {
  const ids = new Set(stars.stars.filter(row => row[0] > 0).map(row => row[0]));
  const referenced = new Set(skyCulture.constellations.flatMap(c => c.lines.flatMap(line => line.ids)));
  assert.ok(referenced.size > 600);
  for (const id of referenced) assert.ok(ids.has(id), "Missing HIP " + id);
});

test("planetarium uses date and observer horizon calculations", () => {
  assert.match(planetarium, /precessJ2000EquatorialToDate/);
  assert.match(planetarium, /B1875_JD/);
  assert.match(planetarium, /stereographicProject/);
  assert.match(planetarium, /horizontalCoordinates/);
});

test("Night Sky page exposes star search, magnitude and layer controls", () => {
  assert.match(html, /id="skyStarSearch"/);
  assert.match(html, /id="skyMagnitude"/);
  assert.match(html, /id="skyShowBoundaries"/);
  assert.match(html, /id="skyShowLines"/);
  assert.match(html, /id="skyShowLabels"/);
});


test("the observatory redesign establishes readable typography and responsive page layouts", () => {
  assert.match(html, /IBM[+ ]Plex[+ ]Mono:wght@400;500;600/);
  assert.match(html, /Space[+ ]Grotesk:wght@400;500;600;700/);
  assert.match(styles, /ORBIT 4\.0 — deliberate observatory design system/);
  assert.match(styles, /\.page-intro\{[^}]*font-size:16px/);
  assert.match(styles, /\.research-card p\{[^}]*font-size:15px/);
  assert.match(styles, /@media\(max-width:600px\)/);
  assert.match(html, /page-reference-note/);
});

test("the soundscape uses layered ambient tones and page-specific interaction feedback", () => {
  assert.match(app, /Soft, widely spaced harmonic layers/);
  assert.match(app, /function soundEffect\(kind='ui'\)/);
  assert.match(app, /tone\(659\.25/);
  assert.match(app, /b\.classList\.contains\('nav-tab'\)/);
  assert.match(app, /kind='page'/);
});

test("planetarium canvas labels use the refreshed readable type scale", () => {
  assert.match(planetarium, /11px IBM Plex Mono/);
  assert.match(planetarium, /10px IBM Plex Mono/);
  assert.match(planetarium, /600 12px Space Grotesk/);
});


test("the 3D view no longer shows the Celestial Profile card or SYSTEM NOMINAL telemetry", () => {
  assert.match(html, /class="panel"/);
  assert.match(styles, /\.panel\{display:none!important\}/);
  assert.match(styles, /\.telemetry\{display:none!important\}/);
});

test("Night Sky includes a plain-language guide, compass shortcuts and map key", () => {
  assert.match(html, /sky-howto/);
  assert.match(html, /sky-map-key/);
  assert.match(html, /data-sky-constellation="Ori"/);
  assert.match(html, /data-sky-constellation="UMa"/);
  assert.match(app, /data-sky-constellation/);
  assert.match(planetarium, /HORIZON · 0°/);
  assert.match(planetarium, /STRAIGHT UP/);
  assert.match(planetarium, /Showing stars above your horizon/);
});

test("cosmic history changes its art direction for all ten timeline eras", () => {
  assert.match(app, /\$\('historyStage'\)\.dataset\.epoch=String\(epochIndex\)/);
  for (let i = 0; i < 10; i++) {
    assert.match(styles, new RegExp('\\.history-stage\\[data-epoch="' + i + '"\\]'));
  }
});

test("touch controls are larger and readable at narrow widths", () => {
  assert.match(styles, /\.tool-btn\{font-size:10px;min-height:44px/);
  assert.match(styles, /\.nav-tab\{font-size:9\.5px/);
});


test("Sound Studio offers three selectable original soundtrack modes", () => {
  assert.match(html, /data-track="horizon"/);
  assert.match(html, /data-track="solar"/);
  assert.match(html, /data-track="deep"/);
  assert.match(html, /id="musicPlayBtn"/);
  assert.match(html, /id="musicStopBtn"/);
  assert.match(html, /id="musicVolume"/);
  assert.match(app, /function startMusicTrack\(\)/);
  assert.match(app, /function stopMusicTrack\(\)/);
  assert.match(app, /function soundtrackPulse\(\)/);
  assert.match(app, /musicBus/);
});

test("Night Sky supports zoom, time stepping, star shortcuts and browser geolocation", () => {
  for (const id of ["skyZoomIn","skyZoomOut","skyZoomReset","skyLocate","skyBackHour","skyNextHour","skyNextDay","skyTonight"]) {
    assert.match(html, new RegExp('id="' + id + '"'));
    assert.ok(app.includes("$('" + id + "').addEventListener"), "Missing handler for " + id);
  }
  assert.match(html, /data-sky-star="Sirius"/);
  assert.match(html, /data-sky-star="Vega"/);
  assert.match(app, /navigator\.geolocation\.getCurrentPosition/);
  assert.match(planetarium, /zoom\(delta\)/);
  assert.match(planetarium, /resetZoom\(\)/);
});

test("desktop and mobile layouts have dedicated Sound Studio and observatory compositions", () => {
  assert.match(styles, /Sound Studio: three distinct original generative compositions/);
  assert.match(styles, /@media\(min-width:1250px\)/);
  assert.match(styles, /@media\(max-width:600px\)/);
  assert.match(styles, /@media\(max-width:380px\)/);
  assert.match(styles, /@keyframes trackBars/);
  assert.match(styles, /button:hover/);
  assert.match(html, /STUDIO&nbsp; \+/);
});



test("responsive navigation preserves readable controls instead of shrinking the header", () => {
  assert.ok(styles.includes("Responsive foundation — predictable layouts across viewport sizes"));
  assert.ok(styles.includes("grid-template-rows:1fr 1fr"));
  assert.ok(styles.includes("overflow-x:auto"));
  assert.ok(styles.includes("env(safe-area-inset-bottom)"));
  assert.ok(styles.includes("100dvh"));
});

test("the 3D renderer uses a lower pixel ratio on compact screens and pauses hidden tabs", () => {
  assert.ok(app.includes("matches?1.2:1.55"));
  assert.ok(app.includes("active:()=>!isOverlayOpen&&!document.hidden"), "the shared scheduler must pause the solar scene when hidden or covered");
  assert.ok(app.includes("document.addEventListener('visibilitychange'"));
});


test("section navigation and hidden panels expose accurate accessibility state", () => {
  for (const id of ["historyPage","skyPage","researchPage"]) {
    assert.match(html, new RegExp('id="' + id + '" aria-hidden="true"'));
  }
  assert.ok(html.includes('aria-controls="historyPage"'));
  assert.ok(html.includes('aria-controls="skyPage"'));
  assert.ok(html.includes('aria-controls="researchPage"'));
  assert.ok(html.includes('id="soundMixer" aria-hidden="true" inert'));
  assert.ok(app.includes("p.setAttribute('aria-hidden',String(!visible))"));
  assert.ok(app.includes("b.setAttribute('aria-pressed',String(selected))"));
  assert.ok(app.includes("setAttribute('inert','')"));
});


test("research cards group their reference links into aligned action areas", () => {
  assert.equal((html.match(/class="research-links"/g) || []).length, 5);
  assert.match(styles, /\.research-links\{display:grid/);
  assert.match(styles, /\.research-card \.research-links a\{display:flex/);
});


test("planet hover reveals a compact accessible readout and double-click starts a closer approach", () => {
  assert.match(app, /id='celestialHover'/);
  assert.match(app, /aria-live','polite'/);
  assert.match(app, /function hideCelestialHover\(\)/);
  assert.match(app, /renderer\.domElement\.addEventListener\('pointerleave',hideCelestialHover\)/);
  assert.match(app, /renderer\.domElement\.addEventListener\('dblclick'/);
  assert.match(app, /CLOSE APPROACH/);
  assert.match(styles, /\.celestial-hover\.visible/);
  assert.match(styles, /@media\(max-width:600px\)\{\.celestial-hover\{display:none\}\}/);
});


test("cosmic timeline announces progress and supports continuous playback without era button strips", () => {
  assert.match(html, /id="timelineProgress" role="status" aria-live="polite"/);
  assert.match(html, /id="historyPlay"[^>]*aria-pressed="false"/);
  assert.match(app, /function renderEpoch\(i\)/);
  assert.match(app, /function playHistory\(\)/);
  assert.match(app, /setInterval\(\(\)=>\{if\(epochIndex>=epochs.length-1\)/);
  assert.doesNotMatch(html, /timeline-marker|historyMarkers/);
  assert.doesNotMatch(app, /historyMarkers/);
});


test("Night Sky includes an interactive deep-sky atlas and mapped Solar System planet gallery", () => {
  assert.match(html, /id="deepSkyGrid"/);
  assert.match(html, /id="skyWorldGrid"/);
  assert.match(html, /id="skyWorldFocus"/);
  assert.match(app, /deepSkyCatalog/);
  assert.match(app, /NASA \/ ESA \/ CSA \/ STScI/);
  assert.match(app, /renderSkyWorlds\(\)/);
  assert.match(app, /selectBody\(name,true\)/);
  assert.match(styles, /\.deep-sky-grid/);
  assert.match(styles, /\.sky-world-sphere/);
});


test("the night-sky chart emphasizes one selected constellation instead of drawing all 88 figures and borders", () => {
  assert.match(planetarium, /if \(!selected\) continue;/);
  assert.match(planetarium, /const selected = constellationByCode\.get\(selectedCode\);/);
  assert.match(planetarium, /selectedIds\.has\(star\.id\)/);
  assert.match(planetarium, /labelAnchors\.some/);
  assert.match(planetarium, /data-sky-constellation/);
  assert.match(html, /id="skyShowBoundaries" type="checkbox"/);
  assert.match(html, /id="skyShowLabels" type="checkbox"/);
});

test("cosmic history uses distinct physical scene treatments for the Big Bang afterglow, solar nebula, impact era and Earth", () => {
  assert.match(html, /epoch-nebula/);
  assert.match(html, /epoch-companion/);
  assert.match(html, /epoch-debris/);
  for (const epoch of [0,1,2,3,4,5,6,7,8,9]) {
    assert.match(styles, new RegExp('\\.history-stage\\[data-epoch="' + epoch + '"\\]'));
  }
  assert.match(styles, /historyDiskTurn/);
  assert.match(styles, /debrisDrift/);
  assert.match(app, /style\.setProperty\('--epoch-accent'/);
  assert.match(app, /},4200\)/);
});


test("the main Solar System gives atmospheric planets limb scattering and Saturn a detailed textured ring", () => {
  assert.ok(app.includes("rimColour=name==='Earth'"));
  assert.ok(app.includes("name==='Jupiter'?'0.92,0.66,0.42'"));
  assert.ok(app.includes("makeSaturnRingTexture"));
  assert.ok(app.includes("new THREE.RingGeometry(d.radius*1.12,d.radius*2.35,384)"));
  assert.ok(app.includes("new THREE.MeshStandardMaterial({map:makeSaturnRingTexture()"));
});


test("Night Sky stars and constellation figures use a more legible display scale", () => {
  assert.match(planetarium, /0\.45 \* zoomFactor/);
  assert.match(planetarium, /1\.65, 7\.6/);
  assert.match(planetarium, /segment\.thin \? 1\.8 : 3\.15/);
  assert.match(planetarium, /600 13px Space Grotesk/);
});

test("cosmic history uses one continuous stage and no horizontal era-button strip", () => {
  assert.doesNotMatch(html, /id="historyMarkers"/);
  assert.doesNotMatch(app, /historyMarkers/);
  assert.match(html, /CONTINUOUS COSMIC JOURNEY/);
  assert.match(styles, /\.history-layout\{display:grid;grid-template-columns:minmax\(0,1fr\)/);
});

test("section overlays align below the actual desktop and mobile headers", () => {
  assert.match(styles, /@media\(max-width:900px\)[\s\S]*?\.page-overlay\{inset:76px 0 0\}/);
  assert.match(styles, /@media\(max-width:560px\)\{\.page-overlay\{inset:62px 0 0/);
});


test("planetary rendering uses high-detail globe geometry and mapped Earth night/cloud layers", () => {
  assert.match(app, /sphereSegments=.*128/);
  assert.match(app, /2k_earth_clouds\.jpg/);
  assert.match(app, /2k_earth_nightmap\.jpg/);
  assert.match(app, /nightSide\*smoothstep/);
  assert.match(app, /makeSaturnRingTexture/);
  assert.match(app, /RingGeometry\(d\.radius\*1\.12,d\.radius\*2\.35,384\)/);
});


test("the observatory defaults to the dark theme and persists a light/dark theme preference", () => {
  assert.ok(html.includes('class="orbit-dark landing-active"'));
  assert.ok(html.includes('id="themeToggle"'));
  assert.ok(app.includes("function applyOrbitTheme(theme,persist=false)"));
  assert.ok(app.includes("localStorage.setItem('orbit-theme'"));
  assert.ok(styles.includes("body.orbit-light .page-overlay"));
  assert.ok(styles.includes(".theme-toggle"));
});

test("planet comparison uses existing profiles and date-specific approximate ephemerides", () => {
  assert.ok(html.includes('data-page="compare"'));
  assert.ok(html.includes('id="comparePage"'));
  assert.ok(html.includes('id="comparePlanetA"'));
  assert.ok(html.includes('id="comparePlanetB"'));
  assert.ok(app.includes("function renderPlanetComparison()"));
  assert.ok(app.includes("calculatePlanetStates(simulationDate)"));
  assert.ok(app.includes("function periodInDays(value)"));
  assert.ok(app.includes("function rotationInHours(value)"));
  assert.ok(app.includes("function handleCompareChange(changed)"));
  assert.ok(styles.includes(".compare-worlds"));
  assert.ok(styles.includes(".compare-metric-row"));
});


test("the sound studio contains six original tracks and selects a matching score for each section", () => {
  for (const track of ["horizon","solar","deep","galaxy","chronicle","planetarium"]) {
    assert.match(html, new RegExp('data-track="' + track + '"'));
    assert.ok(app.includes(track + ":{") || app.includes(track + ": {"));
  }
  assert.match(app, /const pageTrack=\{explore:'solar',compare:'solar',history:'chronicle',sky:'planetarium',research:'galaxy'\}/);
  assert.match(html, /GENERATIVE AUDIO · SIX SCORES/);
});

test("the deep-sky atlas has six objects and labels generated artwork as illustration", () => {
  assert.match(app, /function galaxyArtwork\(kind\)/);
  for (const id of ["andromeda","whirlpool","sombrero","pinwheel","ngc1300","m82"]) assert.ok(app.includes("id:'" + id + "'"));
  assert.match(app, /ORBIT procedural illustration · not telescope data/);
  assert.match(styles, /\.deep-sky-grid\{grid-template-columns:repeat\(3,minmax\(0,1fr\)\)/);
});

test("the starfield uses soft stellar sprites and increased point density", () => {
  assert.match(app, /function starSpriteTexture\(\)/);
  assert.match(app, /map:stellarDisc/);
  assert.match(app, /starField\(14500,190,.13,.94\)/);
  assert.match(app, /starField\(4200,105,.065,.48\)/);
});

test("cosmic history has twelve timeline milestones and dedicated scenes for the new stages", () => {
  assert.match(html, /id="historyRange" type="range" min="0" max="11"/);
  assert.match(app, /ERA 10 · COMPLEX LIFE/);
  assert.match(app, /ERA 11 · TECHNOLOGICAL CIVILISATION/);
  assert.match(app, /ERA 12 · PRESENT DAY/);
  assert.match(styles, /\.history-stage\[data-epoch="10"\]/);
  assert.match(styles, /\.history-stage\[data-epoch="11"\]/);
});


test("Cosmic Discovery provides exoplanets, sourced nebulae, black-hole controls and cosmic events", () => {
  assert.ok(html.includes('data-page="discover"'));
  assert.ok(html.includes('id="discoverPage"'));
  assert.ok(html.includes('id="exoplanetGrid"'));
  assert.ok(html.includes('id="nebulaGrid"'));
  assert.ok(html.includes('id="blackHoleMassRange"'));
  assert.ok(html.includes('id="blackHoleSpinRange"'));
  assert.ok(html.includes('id="cosmicEventGrid"'));
  assert.ok(app.includes("const exoplanets=["));
  assert.ok(app.includes("const nebulae=["));
  assert.ok(app.includes("const cosmicEvents=["));
  assert.ok(app.includes("function updateBlackHole()"));
  assert.ok(styles.includes(".black-hole-lab"));
  assert.ok(styles.includes(".event-grid"));
});

test("Cosmic Discovery includes logarithmic scale steps and a persistent local field log", () => {
  assert.ok(html.includes('id="scaleRange"'));
  assert.ok(html.includes('id="favoritesList"'));
  assert.ok(html.includes('id="discoverFavorites"'));
  assert.ok(app.includes("const scaleProfiles=["));
  assert.ok(app.includes("createObservatoryStore()"), "field log persistence goes through the Personal Observatory store");
  assert.ok(!app.includes("localStorage.setItem(favoriteKey"), "no ad hoc field-log storage remains in main.js");
  assert.ok(app.includes("function saveFieldNote"));
  assert.ok(styles.includes(".scale-explorer"));
  assert.ok(styles.includes(".favorite-item"));
});


test("Space Mission Explorer exposes four selectable mission profiles", () => {
  assert.match(html, /data-page="missions"/);
  assert.match(html, /id="missionsPage"/);
  for (const id of ["voyager1", "cassini", "perseverance", "artemis"]) {
    assert.match(html, new RegExp('data-mission="' + id + '"'));
    assert.ok(app.includes(id + ":{"), "Missing mission profile " + id);
  }
  assert.match(app, /function renderMission\(/);
  assert.match(app, /missionSourceLink/);
});

test("mission profiles distinguish current status and completed Artemis II milestones", () => {
  assert.match(app, /INTERSTELLAR · DATA INTERRUPTION/);
  assert.match(app, /18 NOV 2026/);
  assert.match(app, /COMPLETED · APRIL 2026/);
  assert.match(app, /10 APR 2026/);
  assert.match(html, /Planned mission phases can change/);
});

test("mission explorer provides responsive and reduced-motion styling", () => {
  assert.match(styles, /\.mission-layout/);
  assert.match(styles, /\.mission-timeline/);
  assert.match(styles, /@media\(max-width:800px\)/);
  assert.match(styles, /@media\(prefers-reduced-motion:reduce\).*\.mission-select/s);
});

test("ORBIT 5.0 establishes the cinematic observatory design system, landing experience, and enhanced tools", () => {
  assert.match(html, /Inter:wght@400;500;600;700/);
  assert.match(html, /id="landingScreen"/);
  assert.match(html, /id="exploreObservatoryBtn"/);
  assert.match(html, /id="panelToggleBtn"/);
  assert.match(html, /id="panelCompareBtn"/);
  assert.match(html, /id="researchSearch"/);
  assert.match(html, /data-mission="jwst"/);
  assert.match(html, /data-mission="europaclipper"/);
  assert.match(styles, /--orbit-bg: #050914/);
  assert.match(styles, /--orbit-card: #101C30/);
  assert.match(styles, /--orbit-accent: #76D7FF/);
  assert.match(styles, /--orbit-accent-2: #9A8CFF/);
  assert.match(app, /function dismissLanding\(/);
  assert.match(app, /function filterResearchLibrary\(/);
});

test("unified animation system implements parallax, nebula drift, numerical transitions, scroll reveals and cleanup", () => {
  const motion = readFileSync(new URL("../src/motion/orbit-motion.js", import.meta.url), "utf8");
  assert.match(app, /createOrbitMotionEngine/);
  assert.match(app, /function handleParallaxPointer/);
  assert.match(app, /function animateMetricValue/);
  assert.match(app, /nebulaGroup\.position\.set/);
  assert.match(app, /audioAnalyser/);
  assert.match(app, /window\.addEventListener\('pagehide'/);
  assert.match(motion, /bindScrollContainers/);
  assert.match(motion, /attachTiltCards/);
  assert.match(motion, /attachMagneticButtons/);
  assert.match(motion, /IntersectionObserver/);
  assert.match(planetarium, /animateConstellationDraw/);
  assert.match(styles, /@keyframes orbitRiseIn/);
  assert.match(styles, /\.orbit-tilt-card/);
  assert.match(styles, /prefers-reduced-motion: reduce/);
});
