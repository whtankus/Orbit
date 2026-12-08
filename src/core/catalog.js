/**
 * Searchable catalogue of ORBIT destinations and objects. Names and routing
 * only: no astronomical measurements live here, so nothing can drift from the
 * sourced data shown on the destination pages.
 *
 * action types: page (open an overlay, optional anchor id), body (select a
 * Solar System body), mission (open a mission profile).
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
  return entries;
}
