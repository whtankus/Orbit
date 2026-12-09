/**
<<<<<<< HEAD
 * Searchable catalogue and bidirectional relationship graph of ORBIT destinations,
 * celestial objects, missions, and scientific concepts.
 *
 * action types: page (open an overlay, optional anchor id), body (select a
 * Solar System body), mission (open a mission profile), profile (open the
 * 6-tab educational profile modal).
=======
 * Searchable catalogue of ORBIT destinations and objects. Names and routing
 * only: no astronomical measurements live here, so nothing can drift from the
 * sourced data shown on the destination pages.
 *
 * action types: page (open an overlay, optional anchor id), body (select a
 * Solar System body), mission (open a mission profile).
>>>>>>> origin/main
 */
export const DESTINATIONS = [
  { id: 'home', title: 'Home', kind: 'Destination', hint: 'Return to the opening view', action: { type: 'home' } },
  { id: 'solar', title: 'Solar System', kind: 'Destination', hint: 'Interactive 3D Sun and planets', aliases: ['planets', 'orrery'], action: { type: 'page', page: 'explore' } },
  { id: 'earth', title: 'Earth', kind: 'Destination', hint: 'Earth Observatory with day, night and the Moon', aliases: ['earth observatory', 'moon', 'globe'], action: { type: 'page', page: 'earth' } },
  { id: 'sky', title: 'Night Sky', kind: 'Destination', hint: 'Planetarium for your location and time', aliases: ['planetarium', 'stars', 'constellations', 'star map'], action: { type: 'page', page: 'sky' } },
  { id: 'deep', title: 'Deep Space', kind: 'Destination', hint: 'Exoplanets, nebulae and black holes', aliases: ['universe', 'exoplanets', 'nebulae', 'black hole'], action: { type: 'page', page: 'discover', anchor: 'exoplanetHeading' } },
  { id: 'missions', title: 'Missions', kind: 'Destination', hint: 'Robotic explorers and observatories', aliases: ['spacecraft'], action: { type: 'page', page: 'missions' } },
  { id: 'history', title: 'Cosmic History', kind: 'Destination', hint: 'From the early Universe to today', aliases: ['timeline', 'big bang', 'cosmic timeline'], action: { type: 'page', page: 'history' } },
  { id: 'compare', title: 'Compare', kind: 'Destination', hint: 'Planets side by side', aliases: ['planetary laboratory', 'planet comparison'], action: { type: 'page', page: 'compare' } },
  { id: 'research', title: 'Research', kind: 'Destination', hint: 'Curated NASA, JPL and IAU references', aliases: ['library', 'references'], action: { type: 'page', page: 'research' } },
  { id: 'discover', title: 'Discover', kind: 'Destination', hint: 'Featured discoveries and your saved objects', aliases: ['discovery', 'field log', 'saved'], action: { type: 'page', page: 'discover', anchor: 'discoverFeature' } },
  { id: 'sound', title: 'Sound Studio', kind: 'Destination', hint: 'Original generative soundtracks', aliases: ['audio', 'music', 'sound'], action: { type: 'sound' } }
];

const PLANETS = ['Sun', 'Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune'];

const MISSIONS = [
  ['voyager1', 'Voyager 1'],
  ['cassini', 'Cassini–Huygens', ['Cassini', 'Huygens']],
  ['perseverance', 'Mars 2020 Perseverance', ['Perseverance', 'Mars rover']],
  ['artemis', 'Artemis II', ['Artemis']],
  ['jwst', 'James Webb Space Telescope', ['JWST', 'Webb']],
  ['europaclipper', 'Europa Clipper']
];

const GALAXIES = [
  ['Andromeda Galaxy', ['M31', 'Messier 31']],
  ['Whirlpool Galaxy', ['M51', 'Messier 51']],
  ['Sombrero Galaxy', ['M104', 'Messier 104']],
  ['Pinwheel Galaxy', ['M101', 'Messier 101']],
  ['NGC 1300', ['barred spiral']],
  ['Cigar Galaxy', ['M82', 'Messier 82']]
];

const DEEP_SKY = [
  ['TRAPPIST-1e', 'Exoplanet', 'exoplanetHeading', ['TRAPPIST 1e']],
  ['Proxima Centauri b', 'Exoplanet', 'exoplanetHeading', ['Proxima b']],
  ['51 Pegasi b', 'Exoplanet', 'exoplanetHeading', ['hot jupiter']],
  ['PSR J2322−2650b', 'Exoplanet', 'exoplanetHeading', ['PSR J2322', 'pulsar planet']],
  ['Pillars of Creation', 'Nebula', 'nebulaHeading', ['M16', 'Eagle Nebula']],
  ['Crab Nebula', 'Nebula', 'nebulaHeading', ['M1', 'supernova remnant']],
  ['Carina Nebula', 'Nebula', 'nebulaHeading', ['NGC 3372']],
  ['Black hole observatory', 'Black hole', 'blackHoleHeading', ['black holes', 'event horizon']]
];

<<<<<<< HEAD
const CONCEPTS = [
  ['orbital-mechanics', 'Orbital Mechanics', 'compare', null, ['kepler', 'gravity', 'orbits', 'eccentricity']],
  ['planetary-geology', 'Planetary Geology', 'compare', null, ['volcanoes', 'tectonics', 'craters', 'geological history']],
  ['astrobiology', 'Life Beyond Earth', 'discover', 'exoplanetHeading', ['habitability', 'biosignatures', 'ocean worlds']],
  ['stellar-evolution', 'Stellar Evolution', 'discover', 'nebulaHeading', ['fusion', 'supernova', 'nebulae', 'star birth']],
  ['electromagnetic-spectrum', 'Electromagnetic Spectrum', 'research', null, ['infrared', 'wavelengths', 'telescopes', 'spectroscopy']],
  ['gravitational-physics', 'Gravity & Relativity', 'discover', 'blackHoleHeading', ['general relativity', 'lensing', 'event horizon', 'precession']]
];

/**
 * Reciprocal relationship pairs: [fromId, toId, forwardLabel, reverseLabel, type].
 * Every pair is automatically registered in both directions.
 */
export const RELATIONSHIP_EDGES = [
  ['body:Sun', 'dest:solar', 'ANCHORS', 'CENTRAL STAR', 'system'],
  ['body:Sun', 'dest:history', 'SOLAR NEBULA', 'STAR BIRTH', 'history'],
  ['body:Sun', 'concept:stellar-evolution', 'G2V FUSION', 'MAIN SEQUENCE', 'concept'],
  ['body:Sun', 'concept:electromagnetic-spectrum', 'SOLAR SPECTRUM', 'STARLIGHT', 'concept'],
  ['body:Sun', 'body:Earth', 'POWERS CLIMATE', 'ORBITS', 'system'],

  ['body:Mercury', 'concept:gravitational-physics', 'PERIHELION SHIFT', 'RELATIVITY TEST', 'concept'],
  ['body:Mercury', 'dest:compare', 'COMPARE WORLDS', 'INNER PLANET', 'compare'],

  ['body:Venus', 'concept:planetary-geology', 'VOLCANIC PLAINS', 'GREENHOUSE CASE', 'concept'],
  ['body:Venus', 'body:Earth', 'CLIMATE TWIN', 'CLIMATE TWIN', 'compare'],

  ['body:Earth', 'dest:earth', 'EARTH OBSERVATORY', 'LIVE GLOBE', 'destination'],
  ['body:Earth', 'mission:artemis', 'HOME WORLD', 'LAUNCHED FROM', 'mission'],
  ['body:Earth', 'concept:planetary-geology', 'PLATE TECTONICS', 'ACTIVE GEOLOGY', 'concept'],
  ['body:Earth', 'concept:astrobiology', 'KNOWN BIOSPHERE', 'REFERENCE WORLD', 'concept'],
  ['body:Earth', 'body:Mars', 'COMPARE WITH', 'COMPARE WITH', 'compare'],

  ['body:Mars', 'mission:perseverance', 'EXPLORED BY', 'EXPLORES', 'mission'],
  ['body:Mars', 'concept:planetary-geology', 'PLANETARY GEOLOGY', 'CASE STUDY', 'concept'],
  ['body:Mars', 'concept:astrobiology', 'PAST HABITABILITY', 'TARGET WORLD', 'concept'],
  ['body:Mars', 'concept:orbital-mechanics', 'KEPLERIAN ORBIT', 'ORBIT EXAMPLE', 'concept'],
  ['body:Mars', 'dest:compare', 'COMPARE PLANETS', 'TERRESTRIAL WORLD', 'compare'],

  ['body:Jupiter', 'mission:europaclipper', 'TARGET SYSTEM', 'HEADED TO', 'mission'],
  ['body:Jupiter', 'mission:voyager1', 'FLYBY (1979)', 'VISITED', 'mission'],
  ['body:Jupiter', 'concept:astrobiology', 'OCEAN MOONS', 'TIDAL HEATING', 'concept'],
  ['body:Jupiter', 'concept:orbital-mechanics', 'MOON RESONANCES', 'RESONANCE LAB', 'concept'],

  ['body:Saturn', 'mission:cassini', 'EXPLORED BY', 'EXPLORED', 'mission'],
  ['body:Saturn', 'mission:voyager1', 'FLYBY (1980)', 'VISITED', 'mission'],
  ['body:Saturn', 'dest:compare', 'COMPARE GIANTS', 'RINGED GIANT', 'compare'],

  ['body:Uranus', 'body:Neptune', 'ICE GIANT TWIN', 'ICE GIANT TWIN', 'compare'],
  ['body:Uranus', 'dest:compare', 'COMPARE TILT', '98° AXIAL TILT', 'compare'],
  ['body:Neptune', 'concept:orbital-mechanics', 'PREDICTED BY MATH', 'GRAVITY DISCOVERY', 'concept'],

  ['mission:jwst', 'deep:TRAPPIST-1e', 'SPECTROSCOPY', 'OBSERVED BY', 'science'],
  ['mission:jwst', 'deep:Pillars of Creation', 'INFRARED VIEW', 'IMAGED BY', 'science'],
  ['mission:jwst', 'galaxy:Andromeda Galaxy', 'GALAXY SURVEY', 'STUDIED IN IR', 'science'],
  ['mission:jwst', 'concept:electromagnetic-spectrum', 'INFRARED OPTICS', 'OBSERVATORY', 'concept'],

  ['mission:voyager1', 'dest:history', 'DEEP TIME', 'INTERSTELLAR ERA', 'history'],
  ['mission:cassini', 'concept:astrobiology', 'ENCELADUS PLUMES', 'OCEAN DISCOVERY', 'concept'],
  ['mission:perseverance', 'concept:planetary-geology', 'JEZERO DELTA', 'ROVER SCIENCE', 'concept'],
  ['mission:artemis', 'dest:earth', 'EARTH–MOON SYSTEM', 'LUNAR FLYBY', 'destination'],

  ['galaxy:Andromeda Galaxy', 'dest:sky', 'NIGHT SKY', 'VISIBLE IN SKY', 'destination'],
  ['galaxy:Andromeda Galaxy', 'concept:gravitational-physics', 'GALAXY MERGER', 'TIDAL DYNAMICS', 'concept'],
  ['deep:Pillars of Creation', 'concept:stellar-evolution', 'STAR NURSERY', 'STELLAR BIRTH', 'concept'],
  ['deep:Crab Nebula', 'concept:stellar-evolution', 'SUPERNOVA REMNANT', 'STELLAR DEATH', 'concept'],
  ['deep:Crab Nebula', 'dest:history', 'HEAVY ELEMENTS', 'ELEMENT SEEDING', 'history'],
  ['deep:Black hole observatory', 'concept:gravitational-physics', 'EVENT HORIZON', 'STRONG GRAVITY', 'concept'],
  ['deep:TRAPPIST-1e', 'concept:astrobiology', 'HABITABLE ZONE', 'EXOPLANET TARGET', 'concept']
];

=======
>>>>>>> origin/main
export function buildCatalog() {
  const entries = DESTINATIONS.map((d) => ({ ...d, id: `dest:${d.id}` }));
  for (const name of PLANETS) {
    entries.push({ id: `body:${name}`, title: name, kind: name === 'Sun' ? 'Star' : 'Planet', action: { type: 'body', name } });
  }
  for (const [key, title, aliases] of MISSIONS) {
    entries.push({ id: `mission:${key}`, title, kind: 'Mission', aliases, action: { type: 'mission', key } });
  }
  for (const [title, aliases] of GALAXIES) {
    entries.push({ id: `galaxy:${title}`, title, kind: 'Galaxy', aliases, action: { type: 'page', page: 'sky', anchor: 'deepSkyHeading' } });
  }
  for (const [title, kind, anchor, aliases] of DEEP_SKY) {
    entries.push({ id: `deep:${title}`, title, kind, aliases, action: { type: 'page', page: 'discover', anchor } });
  }
<<<<<<< HEAD
  for (const [slug, title, page, anchor, aliases] of CONCEPTS) {
    entries.push({
      id: `concept:${slug}`,
      title,
      kind: 'Concept',
      aliases,
      action: anchor ? { type: 'page', page, anchor } : { type: 'page', page }
    });
  }
  return entries;
}

export function buildRelationshipGraph(entries = buildCatalog(), edges = RELATIONSHIP_EDGES) {
  const byId = new Map(entries.map((e) => [e.id, e]));
  const adj = new Map();

  function addEdge(fromId, toId, label, type) {
    const target = byId.get(toId);
    if (!target || !byId.has(fromId) || fromId === toId) return;
    if (!adj.has(fromId)) adj.set(fromId, []);
    const list = adj.get(fromId);
    if (!list.some((item) => item.target.id === toId)) {
      list.push({ target, label, type });
    }
  }

  for (const [fromId, toId, forwardLabel, reverseLabel, type = 'related'] of edges) {
    addEdge(fromId, toId, forwardLabel, type);
    addEdge(toId, fromId, reverseLabel, type);
  }

  return {
    byId,
    getRelated(id, limit = 6) {
      return (adj.get(id) || []).slice(0, limit);
    },
    hasReciprocal(aId, bId) {
      const aHasB = (adj.get(aId) || []).some((r) => r.target.id === bId);
      const bHasA = (adj.get(bId) || []).some((r) => r.target.id === aId);
      return aHasB && bHasA;
    }
  };
}
=======
  return entries;
}
>>>>>>> origin/main
