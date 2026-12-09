/**
 * ORBIT Educational Object Profiles — unified 6-tab scientific knowledge model
 * for Solar System worlds, missions, galaxies, nebulae, exoplanets, and black holes.
 *
 * Tabs: Explore · Structure · Science · Compare · Discover · Test Yourself
 */

export const PROFILE_TABS = [
  { id: 'explore', label: 'Explore' },
  { id: 'structure', label: 'Structure' },
  { id: 'science', label: 'Science' },
  { id: 'compare', label: 'Compare' },
  { id: 'discover', label: 'Discover' },
  { id: 'quiz', label: 'Test Yourself' }
];

const BODY_PROFILES = {
  'body:Sun': {
    title: 'Sun',
    kind: 'Star',
    kicker: 'G2V MAIN-SEQUENCE STAR',
    summary: 'A magnetically active sphere of hot plasma. Its gravity governs the Solar System, while core hydrogen fusion powers planetary climates.',
    visual: { gradient: 'radial-gradient(circle at 38% 36%, #fff5cf, #ffb24a 48%, #9f3c16 100%)', authenticity: '3D PROCEDURAL + SOLAR DYNAMICS DATA' },
    structure: [
      { name: 'Thermonuclear Core', depth: '0–0.25 R☉', color: '#fff2b2', description: 'At ~15 million K, proton-proton fusion converts ~600 million tonnes of hydrogen into helium every second.' },
      { name: 'Radiative Zone', depth: '0.25–0.70 R☉', color: '#ffbe5e', description: 'Photons scatter through dense ionized plasma, taking roughly 100,000+ years to random-walk outward.' },
      { name: 'Convective Zone', depth: '0.70–1.00 R☉', color: '#f08232', description: 'Rising hot plasma plumes and sinking cooler cells carry thermal energy to the visible surface.' },
      { name: 'Photosphere & Corona', depth: 'Surface & Outer Halo', color: '#ff5d2e', description: 'The ~5,770 K photosphere emits sunlight; magnetic loops heat the tenuous outer corona above 1 million K.' }
    ],
    science: {
      metrics: [['SURFACE GRAVITY', '274 m/s² (27.9 g)'], ['PHOTOSPHERE TEMP', '~5,772 K'], ['MASS SHARE', '99.86% of Solar System'], ['SPECTRAL CLASS', 'G2V Yellow Dwarf']],
      explanation: 'Hydrostatic equilibrium balances inward gravitational collapse against outward thermal and radiation pressure from nuclear fusion.',
      sourceLabel: 'NASA Solar Fact Sheet',
      sourceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html'
    },
    compare: {
      referenceTitle: 'Earth',
      rows: [
        ['Diameter', '1,392,700 km', '12,742 km', 1],
        ['Mass (Earth = 1)', '333,000×', '1×', 1],
        ['Surface Gravity', '274 m/s²', '9.81 m/s²', 1]
      ]
    },
    discover: {
      highlights: [
        'Solar magnetic cycles reverse polarity roughly every 11 years, driving sunspots and coronal mass ejections.',
        'Helioseismology measures acoustic waves inside the Sun to map its hidden interior.'
      ],
      fieldNote: 'Every photon that warms Earth today began as a gamma-ray inside the solar core.',
      sourceLabel: 'NASA Science · The Sun',
      sourceUrl: 'https://science.nasa.gov/sun/'
    },
    quiz: [
      {
        q: 'What physical process powers the Sun’s energy output?',
        options: ['Chemical combustion of hydrogen', 'Nuclear fusion of hydrogen into helium in the core', 'Gravitational tidal heating from Jupiter'],
        answer: 1,
        explanation: 'Core temperatures near 15 million K allow protons to fuse into helium, releasing binding energy as radiation.'
      },
      {
        q: 'Roughly what fraction of the Solar System’s total mass is in the Sun?',
        options: ['About 50%', 'About 85%', 'More than 99.8%'],
        answer: 2,
        explanation: 'The Sun holds 99.86% of the Solar System’s mass, which is why its gravity anchors all planetary orbits.'
      }
    ]
  },
  'body:Mercury': {
    title: 'Mercury',
    kind: 'Planet',
    kicker: 'TERRESTRIAL PLANET',
    summary: 'The smallest and innermost planet, scarred by ancient impact basins and extreme day–night temperature swings.',
    visual: { gradient: 'radial-gradient(circle at 34% 30%, #c6bfb8, #8c857e 58%, #16181e 100%)', authenticity: 'JPL EPHEMERIS + MESSENGER SURFACE MAP' },
    structure: [
      { name: 'Iron-Rich Core', depth: '~85% of radius', color: '#d8b48a', description: 'An unusually massive metallic core (partially molten) generates a weak global magnetosphere.' },
      { name: 'Silicate Mantle & Crust', depth: 'Outer ~400 km', color: '#8f8880', description: 'Compressed by cooling contraction, leaving planet-wide thrust scarps (lobate scarps) across the crust.' },
      { name: 'Surface Exosphere', depth: 'Trace halo', color: '#5c6676', description: 'Too tenuous to trap heat, allowing temperatures to swing from ~430 °C at noon to −180 °C at night.' }
    ],
    science: {
      metrics: [['SURFACE GRAVITY', '3.70 m/s² (0.38 g)'], ['ORBIT ECCENTRICITY', '0.2056 (highest planet)'], ['RESONANCE', '3:2 spin–orbit lock'], ['MEAN DISTANCE', '0.387 AU']],
      explanation: 'Mercury’s high orbital eccentricity causes measurable relativistic perihelion precession—an early triumph of Einstein’s general relativity.',
      sourceLabel: 'NASA Mercury Fact Sheet',
      sourceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/mercuryfact.html'
    },
    compare: {
      referenceTitle: 'Earth',
      rows: [
        ['Diameter', '4,879 km', '12,742 km', 0.38],
        ['Orbital Period', '88 days', '365.25 days', 0.24],
        ['Surface Gravity', '3.70 m/s²', '9.81 m/s²', 0.38]
      ]
    },
    discover: {
      highlights: [
        'MESSENGER confirmed water-ice deposits preserved in permanently shadowed craters near Mercury’s poles.',
        'One solar day (sunrise to sunrise) lasts 176 Earth days—twice as long as Mercury’s 88-day year.'
      ],
      fieldNote: 'BepiColombo (ESA/JAXA) is en route to map Mercury’s magnetosphere and interior in unprecedented detail.',
      sourceLabel: 'NASA Science · Mercury',
      sourceUrl: 'https://science.nasa.gov/mercury/'
    },
    quiz: [
      {
        q: 'Why does Mercury experience extreme temperature swings between day and night?',
        options: ['It has no significant atmosphere to retain heat', 'Its core freezes every night', 'It orbits outside the habitable zone'],
        answer: 0,
        explanation: 'Without a dense atmosphere to redistribute or trap thermal energy, sunlit rock superheats while nightside rock plunges below −170 °C.'
      },
      {
        q: 'What is unusual about Mercury’s internal structure?',
        options: ['It is mostly liquid water', 'Its iron core takes up ~85% of its radius', 'It has no crust'],
        answer: 1,
        explanation: 'Mercury’s iron core dominates the planet’s interior, making it the second-densest major planet after Earth.'
      }
    ]
  },
  'body:Venus': {
    title: 'Venus',
    kind: 'Planet',
    kicker: 'TERRESTRIAL PLANET',
    summary: 'Earth’s near-twin in size and mass, transformed by a runaway carbon-dioxide greenhouse into the hottest planetary surface in the Solar System.',
    visual: { gradient: 'radial-gradient(circle at 34% 30%, #f1cc93, #c4874b 58%, #1e130c 100%)', authenticity: 'JPL EPHEMERIS + MAGELLAN / AKATSUKI DATA' },
    structure: [
      { name: 'Metallic Core', depth: '~3,000 km radius', color: '#e0a96d', description: 'Similar in size to Earth’s core, though Venus lacks a strong global intrinsic magnetic field.' },
      { name: 'Basaltic Mantle & Crust', depth: 'Volcanic plains', color: '#9c6239', description: 'Covered in vast volcanic plains, thousands of volcanoes, and highland plateaus.' },
      { name: 'CO₂ Greenhouse & Acid Clouds', depth: 'Surface to ~70 km', color: '#e6d3a7', description: '92-bar surface pressure and sulfuric-acid clouds trap infrared heat at ~464 °C.' }
    ],
    science: {
      metrics: [['SURFACE GRAVITY', '8.87 m/s² (0.90 g)'], ['SURFACE PRESSURE', '~92 bar'], ['MEAN SURFACE TEMP', '~464 °C'], ['AXIAL TILT', '177.4° (retrograde)']],
      explanation: 'Venus demonstrates how atmospheric composition governs planetary climate: despite orbiting farther from the Sun than Mercury, its thick CO₂ blanket makes it hotter.',
      sourceLabel: 'NASA Venus Fact Sheet',
      sourceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html'
    },
    compare: {
      referenceTitle: 'Earth',
      rows: [
        ['Diameter', '12,104 km', '12,742 km', 0.95],
        ['Surface Gravity', '8.87 m/s²', '9.81 m/s²', 0.9],
        ['Surface Pressure', '92 bar', '1 bar', 1]
      ]
    },
    discover: {
      highlights: [
        'Venus rotates backwards (retrograde) so slowly that a sidereal day (243 Earth days) is longer than its year (225 days).',
        'Upcoming missions VERITAS and EnVision will use radar to test whether volcanoes on Venus remain active today.'
      ],
      fieldNote: 'Studying Venus helps astronomers understand how rocky exoplanets can tip into runaway greenhouse states.',
      sourceLabel: 'NASA Science · Venus',
      sourceUrl: 'https://science.nasa.gov/venus/'
    },
    quiz: [
      {
        q: 'Why is Venus hotter than Mercury even though it is farther from the Sun?',
        options: ['Tidal heating from a large moon', 'A dense CO₂ atmosphere causing a runaway greenhouse effect', 'Stronger solar wind at Venus'],
        answer: 1,
        explanation: 'Venus’s 92-bar carbon-dioxide atmosphere traps outgoing infrared radiation far more efficiently than Mercury’s airless surface.'
      }
    ]
  },
  'body:Earth': {
    title: 'Earth',
    kind: 'Planet',
    kicker: 'TERRESTRIAL PLANET',
    summary: 'An ocean-covered rocky world shielded by a geomagnetic field and nitrogen-oxygen atmosphere—the only known biosphere in the universe.',
    visual: { gradient: 'radial-gradient(circle at 34% 30%, #7ecbff, #2d74b3 56%, #071324 100%)', authenticity: 'JPL EPHEMERIS + NASA BLUE MARBLE / VIIRS' },
    structure: [
      { name: 'Inner & Outer Iron Core', depth: '2,900–6,371 km', color: '#f7c57a', description: 'Convection in the liquid outer iron core drives the geodynamo that sustains Earth’s magnetic shield.' },
      { name: 'Convecting Silicate Mantle', depth: '35–2,900 km', color: '#c45b3b', description: 'Slow mantle convection drives plate tectonics, recycling crust, carbon, and water over geological time.' },
      { name: 'Hydrosphere & Atmosphere', depth: 'Surface to ~100 km', color: '#58b4ff', description: 'Liquid oceans cover ~71% of the surface; 78% N₂ and 21% O₂ support life and moderate climate.' }
    ],
    science: {
      metrics: [['SURFACE GRAVITY', '9.81 m/s² (1.00 g)'], ['AXIAL TILT', '23.44° (seasons)'], ['ALBEDO', '0.306'], ['ESCAPE VELOCITY', '11.19 km/s']],
      explanation: 'Earth’s 23.44° axial tilt creates seasons as different hemispheres tilt toward or away from the Sun, while the Moon stabilizes that tilt over millions of years.',
      sourceLabel: 'NASA Earth Fact Sheet',
      sourceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html'
    },
    compare: {
      referenceTitle: 'Mars',
      rows: [
        ['Diameter', '12,742 km', '6,779 km', 1],
        ['Surface Gravity', '9.81 m/s²', '3.72 m/s²', 1],
        ['Surface Pressure', '1.01 bar', '0.006 bar', 1]
      ]
    },
    discover: {
      highlights: [
        'Plate tectonics and liquid water act as a planetary thermostat via the carbonate-silicate cycle.',
        'Earth’s magnetosphere deflects solar wind particles, protecting the upper atmosphere from rapid stripping.'
      ],
      fieldNote: 'Open the Earth Observatory destination to inspect live solar illumination, seasons, and Moon phase geometry.',
      sourceLabel: 'NASA Science · Earth',
      sourceUrl: 'https://science.nasa.gov/earth/'
    },
    quiz: [
      {
        q: 'What primarily causes Earth’s seasons?',
        options: ['Changes in Earth’s distance from the Sun', 'Earth’s 23.44° axial tilt relative to its orbital plane', 'Lunar tidal pull on the atmosphere'],
        answer: 1,
        explanation: 'Earth is actually closest to the Sun in early January; seasons happen because the 23.44° axial tilt changes solar angle and day length.'
      },
      {
        q: 'Which layer generates Earth’s protective magnetic field?',
        options: ['The liquid outer iron core', 'The oceanic crust', 'The stratosphere'],
        answer: 0,
        explanation: 'Convective motion of electrically conducting liquid iron in the outer core sustains Earth’s geodynamo.'
      }
    ]
  },
  'body:Mars': {
    title: 'Mars',
    kind: 'Planet',
    kicker: 'TERRESTRIAL PLANET',
    summary: 'A cold desert planet preserving ancient river deltas, giant shield volcanoes, and polar ice caps—our prime laboratory for planetary geology and past habitability.',
    visual: { gradient: 'radial-gradient(circle at 34% 30%, #e4936e, #b65738 58%, #1e0d08 100%)', authenticity: 'JPL EPHEMERIS + MRO / VIKING IMAGERY' },
    structure: [
      { name: 'Iron-Nickel-Sulfur Core', depth: 'Central ~1,830 km', color: '#d49a6a', description: 'InSight seismic data showed a liquid core; Mars lost its global magnetic dynamo ~4 billion years ago.' },
      { name: 'Crust & Giant Volcanoes', depth: 'Up to ~70 km thick', color: '#b85c3c', description: 'Without active plate tectonics, stationary mantle plumes built Olympus Mons (~22 km tall) and Tharsis.' },
      { name: 'Thin CO₂ Atmosphere & Polar Ice', depth: '~6 mbar surface', color: '#d8b7a6', description: '95% CO₂ atmosphere at <1% of Earth’s pressure; seasonal dry-ice and permanent water-ice caps.' }
    ],
    science: {
      metrics: [['SURFACE GRAVITY', '3.72 m/s² (0.38 g)'], ['SOLAR DAY (SOL)', '24h 39m 35s'], ['AXIAL TILT', '25.19°'], ['MOONS', '2 (Phobos, Deimos)']],
      explanation: 'Ancient lakebeds like Jezero Crater show liquid water once flowed on Mars before loss of its magnetic field allowed solar wind to thin the atmosphere.',
      sourceLabel: 'NASA Mars Fact Sheet',
      sourceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/marsfact.html'
    },
    compare: {
      referenceTitle: 'Earth',
      rows: [
        ['Diameter', '6,779 km', '12,742 km', 0.53],
        ['Surface Gravity', '3.72 m/s²', '9.81 m/s²', 0.38],
        ['Day Length', '24h 37m', '23h 56m', 1]
      ]
    },
    discover: {
      highlights: [
        'Perseverance is caching core samples from Jezero Crater’s ancient river delta to test for biosignatures.',
        'Valles Marineris stretches over 4,000 km—nearly the width of the continental United States.'
      ],
      fieldNote: 'Mars connects planetary geology, Earth’s early history, robotic exploration (Perseverance), and astrobiology.',
      sourceLabel: 'NASA Science · Mars',
      sourceUrl: 'https://science.nasa.gov/mars/'
    },
    quiz: [
      {
        q: 'Why could Olympus Mons grow nearly three times taller than Mount Everest?',
        options: ['Mars lacks moving tectonic plates, so lava piled over the same hotspot', 'Mars has stronger gravity', 'Mars has thicker oceans'],
        answer: 0,
        explanation: 'Lower gravity and the absence of plate tectonics allowed a stationary hotspot to erupt in one place for hundreds of millions of years.'
      },
      {
        q: 'Why is Jezero Crater a primary target for Perseverance?',
        options: ['It is the youngest volcano on Mars', 'It preserves an ancient lake and river delta where biosignatures could be trapped', 'It has a thick oxygen atmosphere'],
        answer: 1,
        explanation: 'Fine-grained clay and carbonate sediments deposited in ancient lake deltas are ideal for preserving potential organic molecules.'
      }
    ]
  },
  'body:Jupiter': {
    title: 'Jupiter',
    kind: 'Planet',
    kicker: 'GAS GIANT',
    summary: 'The largest planet in the Solar System—a rapid-spinning hydrogen-helium world with banded jet streams, an immense magnetosphere, and ocean-bearing moons.',
    visual: { gradient: 'radial-gradient(circle at 34% 30%, #ebd2b5, #b88760 58%, #1b1109 100%)', authenticity: 'JPL EPHEMERIS + JUNO / HUBBLE DATA' },
    structure: [
      { name: 'Dilute Heavy-Element Core', depth: 'Deep interior', color: '#a8927d', description: 'Juno gravity measurements suggest a fuzzy, diluted core mixed with metallic hydrogen rather than a sharp rock boundary.' },
      { name: 'Liquid Metallic Hydrogen', depth: 'Mantle', color: '#7ea6d6', description: 'Extreme pressures ionize hydrogen into an electrical conductor, powering the strongest planetary magnetic field.' },
      { name: 'Banded Ammonia Cloud Decks', depth: 'Upper troposphere', color: '#d4a379', description: 'Rapid 9h 56m rotation stretches convection into alternating bright zones, dark belts, and the Great Red Spot.' }
    ],
    science: {
      metrics: [['CLOUD-TOP GRAVITY', '24.79 m/s² (2.53 g)'], ['ROTATION PERIOD', '9h 56m (fastest planet)'], ['KNOWN MOONS', '115+ (Galilean 4)'], ['MEAN DISTANCE', '5.20 AU']],
      explanation: 'Jupiter’s gravity shepherds asteroids and comets while tidal flexing from orbital resonance heats Io’s volcanoes and Europa’s subsurface ocean.',
      sourceLabel: 'NASA Jupiter Fact Sheet',
      sourceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/jupiterfact.html'
    },
    compare: {
      referenceTitle: 'Earth',
      rows: [
        ['Diameter', '139,820 km', '12,742 km', 1],
        ['Mass (Earth = 1)', '317.8×', '1×', 1],
        ['Day Length', '9.9 hours', '23.9 hours', 0.41]
      ]
    },
    discover: {
      highlights: [
        'Juno revealed deep, cyclone-ringed poles and intense X-ray/UV auroras powered by Io’s volcanic plasma.',
        'Europa Clipper is en route to investigate whether Europa’s global saltwater ocean could support life.'
      ],
      fieldNote: 'Jupiter acts as a miniature planetary system, demonstrating tidal heating and resonance physics.',
      sourceLabel: 'NASA Science · Jupiter',
      sourceUrl: 'https://science.nasa.gov/jupiter/'
    },
    quiz: [
      {
        q: 'What generates Jupiter’s extraordinarily strong magnetic field?',
        options: ['A solid iron crust', 'Electric currents in rapidly rotating liquid metallic hydrogen', 'Its icy rings'],
        answer: 1,
        explanation: 'At megabar pressures, hydrogen behaves as a liquid metal; Jupiter’s 10-hour spin drives a huge dynamo.'
      },
      {
        q: 'Why does Europa likely maintain a liquid ocean beneath its ice shell?',
        options: ['Tidal flexing caused by its orbital resonance with Io and Ganymede', 'Direct sunlight at 5.2 AU', 'Radioactive ocean salts'],
        answer: 0,
        explanation: 'Gravitational tugs from Jupiter and neighboring moons flex Europa’s interior, generating tidal heat.'
      }
    ]
  },
  'body:Saturn': {
    title: 'Saturn',
    kind: 'Planet',
    kicker: 'GAS GIANT',
    summary: 'A low-density gas giant famous for its expansive water-ice ring system, hexagonal polar jet stream, and ocean/hydrocarbon moons Enceladus and Titan.',
    visual: { gradient: 'radial-gradient(circle at 34% 30%, #f1dfb5, #c6a972 58%, #1a150c 100%)', ring: '#d8c398', authenticity: 'JPL EPHEMERIS + CASSINI DATA' },
    structure: [
      { name: 'Rock-Ice Core', depth: 'Central interior', color: '#9c8a72', description: 'Surrounded by metallic hydrogen and molecular hydrogen-helium envelopes; mean density is only 0.687 g/cm³.' },
      { name: 'Hexagonal Polar Jet', depth: 'North pole', color: '#d9c08e', description: 'A persistent six-sided standing wave in Saturn’s upper atmosphere spanning ~29,000 km.' },
      { name: 'Main Ring System', depth: 'Up to ~282,000 km wide', color: '#e6d7b8', description: 'Billions of water-ice particles (dust-grain to house-sized) sculpted into ringlets by shepherd moons and resonances.' }
    ],
    science: {
      metrics: [['MEAN DENSITY', '0.687 g/cm³ (< water)'], ['RING THICKNESS', 'Typically 10–100 m'], ['KNOWN MOONS', '293 (Titan, Enceladus)'], ['ORBITAL PERIOD', '29.4 Earth years']],
      explanation: 'Saturn’s rings sit largely inside its Roche limit—where tidal forces prevent icy debris from accreting into a single moon.',
      sourceLabel: 'NASA Saturn Fact Sheet',
      sourceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/saturnfact.html'
    },
    compare: {
      referenceTitle: 'Jupiter',
      rows: [
        ['Diameter', '116,460 km', '139,820 km', 0.83],
        ['Mean Density', '0.687 g/cm³', '1.326 g/cm³', 0.52],
        ['Orbital Period', '29.4 years', '11.86 years', 1]
      ]
    },
    discover: {
      highlights: [
        'Cassini flew through water-ice plumes erupting from Enceladus’s south pole, confirming a global subsurface ocean with organic molecules.',
        'Huygens landed on Titan in 2005, revealing rivers and lakes of liquid methane and ethane.'
      ],
      fieldNote: 'Saturn’s rings are a living laboratory of disk physics—similar to protoplanetary disks around young stars.',
      sourceLabel: 'NASA Science · Saturn',
      sourceUrl: 'https://science.nasa.gov/saturn/'
    },
    quiz: [
      {
        q: 'What are Saturn’s main rings primarily made of?',
        options: ['Solid iron plates', 'Countless particles of nearly pure water ice with trace rock', 'Glowing ionized gas'],
        answer: 1,
        explanation: 'Cassini spectroscopy showed Saturn’s main rings are over 90–99% water ice, ranging from micron dust to boulder-sized chunks.'
      }
    ]
  },
  'body:Uranus': {
    title: 'Uranus',
    kind: 'Planet',
    kicker: 'ICE GIANT',
    summary: 'An ice giant tipped nearly onto its side at 98°, producing decades-long polar seasons and a tilted, off-center magnetic field.',
    visual: { gradient: 'radial-gradient(circle at 34% 30%, #c8f1f4, #72bac4 58%, #0a1a1f 100%)', authenticity: 'JPL EPHEMERIS + VOYAGER 2 / JWST DATA' },
    structure: [
      { name: 'Silicate/Iron-Nickel Core', depth: 'Deep center', color: '#7b8c96', description: 'A small rocky core beneath a deep mantle of supercritical water, ammonia, and methane ices.' },
      { name: 'Ionic Ice Mantle', depth: 'Bulk interior', color: '#4c99aa', description: 'Electrically conductive water-ammonia fluid generates a magnetosphere tilted ~59° from the spin axis.' },
      { name: 'Hydrogen-Helium-Methane Haze', depth: 'Upper atmosphere', color: '#9de0e4', description: 'Methane absorbs red sunlight, giving Uranus its pale cyan hue.' }
    ],
    science: {
      metrics: [['AXIAL TILT', '97.77° (sideways)'], ['ORBITAL PERIOD', '84 Earth years'], ['MEAN DISTANCE', '19.19 AU'], ['KNOWN MOONS', '29']],
      explanation: 'Because Uranus’s spin axis lies nearly in its orbital plane, each pole experiences ~42 continuous years of sunlight followed by 42 years of darkness.',
      sourceLabel: 'NASA Uranus Fact Sheet',
      sourceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/uranusfact.html'
    },
    compare: {
      referenceTitle: 'Neptune',
      rows: [
        ['Diameter', '50,724 km', '49,244 km', 1],
        ['Orbital Period', '84 years', '165 years', 0.51],
        ['Axial Tilt', '97.8°', '28.3°', 1]
      ]
    },
    discover: {
      highlights: [
        'James Webb Space Telescope infrared observations resolved bright seasonal polar caps and faint inner rings.',
        'Sub-Neptune / ice-giant sizes are among the most common exoplanets discovered across the Milky Way.'
      ],
      fieldNote: 'Uranus’s extreme tilt is widely attributed to one or more giant proto-planetary impacts early in Solar System history.',
      sourceLabel: 'NASA Science · Uranus',
      sourceUrl: 'https://science.nasa.gov/uranus/'
    },
    quiz: [
      {
        q: 'How does Uranus’s 98° axial tilt affect its seasons?',
        options: ['It has no seasons at all', 'Each pole receives roughly 42 years of continuous sunlight then 42 years of darkness', 'Its seasons last 3 months'],
        answer: 1,
        explanation: 'With its spin axis nearly in the orbital plane, each hemisphere faces the Sun for half of Uranus’s 84-year orbit.'
      }
    ]
  },
  'body:Neptune': {
    title: 'Neptune',
    kind: 'Planet',
    kicker: 'ICE GIANT',
    summary: 'The outermost known major planet—a frigid, wind-swept ice giant first predicted by mathematics before being seen through a telescope in 1846.',
    visual: { gradient: 'radial-gradient(circle at 34% 30%, #7aa5ff, #3055b8 58%, #070e24 100%)', authenticity: 'JPL EPHEMERIS + VOYAGER 2 / HUBBLE DATA' },
    structure: [
      { name: 'Rocky Core & Hot Ice Mantle', depth: 'Interior', color: '#4568b8', description: 'High-pressure water, ammonia, and methane “ices” radiate more than twice the heat Neptune receives from the Sun.' },
      { name: 'Supersonic Cloud Bands', depth: 'Atmosphere', color: '#618ef2', description: 'Internal heat drives winds exceeding 2,000 km/h—the fastest sustained planetary winds in the Solar System.' },
      { name: 'Triton & Faint Ring Arcs', depth: 'Outer system', color: '#9ab9ff', description: 'Largest moon Triton orbits backwards (retrograde), pointing to capture from the Kuiper Belt.' }
    ],
    science: {
      metrics: [['ORBITAL PERIOD', '164.8 Earth years'], ['PEAK WINDS', '>2,000 km/h'], ['MEAN DISTANCE', '30.07 AU'], ['DISCOVERED', '1846 (predicted)']],
      explanation: 'Gravitational perturbations in Uranus’s orbit allowed Urbain Le Verrier and John Couch Adams to predict Neptune’s position before Johann Galle observed it.',
      sourceLabel: 'NASA Neptune Fact Sheet',
      sourceUrl: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/neptunefact.html'
    },
    compare: {
      referenceTitle: 'Uranus',
      rows: [
        ['Diameter', '49,244 km', '50,724 km', 0.97],
        ['Orbital Period', '165 years', '84 years', 1],
        ['Distance from Sun', '30.1 AU', '19.2 AU', 1]
      ]
    },
    discover: {
      highlights: [
        'Triton erupts nitrogen-gas geysers from a young, cantaloupe-textured icy surface.',
        'Neptune’s 3:2 orbital resonance sculpts Pluto and other resonant Kuiper Belt objects.'
      ],
      fieldNote: 'Neptune completed its first full orbit since its 1846 discovery in July 2011.',
      sourceLabel: 'NASA Science · Neptune',
      sourceUrl: 'https://science.nasa.gov/neptune/'
    },
    quiz: [
      {
        q: 'How was Neptune first discovered in 1846?',
        options: ['By a passing spacecraft', 'Mathematically predicted from gravitational perturbations in Uranus’s orbit', 'By naked-eye observation'],
        answer: 1,
        explanation: 'Deviations in Uranus’s predicted path led astronomers to calculate where an unseen eighth planet must be.'
      }
    ]
  }
};

const MISSION_PROFILES = {
  'mission:perseverance': {
    title: 'Mars 2020 · Perseverance',
    kind: 'Mission',
    kicker: 'ACTIVE MARS ROVER · JEZERO CRATER',
    summary: 'Exploring an ancient Martian lake-delta system to study planetary geology, climate evolution, and cache rock cores for potential future return.',
    visual: { gradient: 'radial-gradient(circle at 35% 35%, #f09e72, #a84829 60%, #170a06 100%)', authenticity: 'NASA / JPL MISSION ARCHIVE' },
    structure: [
      { name: 'MMRTG Nuclear Power', depth: 'Aft power source', color: '#f3b06d', description: 'Plutonium-238 radioisotope generator supplies steady electricity and thermal warmth through Martian winters.' },
      { name: 'Remote Sensing Mast', depth: 'Mastcam-Z & SuperCam', color: '#8cc9ff', description: 'Zoom cameras and laser-induced breakdown spectroscopy analyze mineral chemistry from metres away.' },
      { name: 'Robotic Arm & Sample Cache', depth: 'PIXL · SHERLOC · Coring', color: '#cfd9e6', description: 'Drills and hermetically seals rock and regolith cores in ultra-clean titanium tubes.' }
    ],
    science: {
      metrics: [['LANDED', '18 FEB 2021'], ['SITE', 'Jezero Crater (18.38°N)'], ['INSTRUMENTS', '7 science payloads'], ['TECH DEMO', 'Ingenuity (72 flights)']],
      explanation: 'Jezero preserves river delta sediments deposited ~3.5 billion years ago, when Mars had flowing surface water.',
      sourceLabel: 'NASA Mars 2020',
      sourceUrl: 'https://science.nasa.gov/mission/mars-2020-perseverance/'
    },
    compare: {
      referenceTitle: 'Voyager 1',
      rows: [
        ['Distance from Earth', '~0.5–2.5 AU', '>165 AU (1 light-day)', 0.02],
        ['Mission Role', 'Surface Astrobiology', 'Interstellar Plasma', 1]
      ]
    },
    discover: {
      highlights: [
        'MOXIE successfully produced breathable-grade oxygen directly from Mars’s CO₂ atmosphere.',
        'Ingenuity proved powered aerodynamic flight is possible in Mars’s ~1%-density air.'
      ],
      fieldNote: 'Every core sample connects Mars geology directly to questions about early Earth and life beyond Earth.',
      sourceLabel: 'NASA Perseverance',
      sourceUrl: 'https://science.nasa.gov/mission/mars-2020-perseverance/'
    },
    quiz: [
      {
        q: 'What did the MOXIE experiment aboard Perseverance demonstrate?',
        options: ['Extracting oxygen from Mars’s CO₂ atmosphere', 'Drilling 10 km into the Martian core', 'Detecting gravitational waves'],
        answer: 0,
        explanation: 'MOXIE electrolyzed carbon dioxide into oxygen, demonstrating in-situ resource utilization for future human missions.'
      }
    ]
  },
  'mission:jwst': {
    title: 'James Webb Space Telescope',
    kind: 'Mission',
    kicker: 'INFRARED OBSERVATORY · SUN–EARTH L2',
    summary: 'A 6.5-metre segmented gold-coated infrared space telescope observing the first galaxies, star-forming nebulae, and exoplanet atmospheres.',
    visual: { gradient: 'radial-gradient(circle at 38% 35%, #ffe69a, #b88428 55%, #111522 100%)', authenticity: 'NASA / ESA / CSA OBSERVATORY' },
    structure: [
      { name: '6.5 m Segmented Mirror', depth: '18 beryllium-gold hexagons', color: '#f5cc66', description: 'Gold coating reflects infrared light efficiently; actuators align segments to nanometre precision.' },
      { name: '5-Layer Sunshield', depth: 'Tennis-court scale', color: '#9ab4d6', description: 'Passively cools instruments below 50 K by blocking heat from the Sun, Earth, and Moon.' },
      { name: 'NIRCam · NIRSpec · MIRI', depth: '0.6–28 µm', color: '#79d0ff', description: 'Captures deep-field images and transmission spectra of distant exoplanet atmospheres.' }
    ],
    science: {
      metrics: [['ORBIT', 'Sun–Earth L2 (~1.5M km)'], ['WAVELENGTH', '0.6–28.3 µm (IR)'], ['APERTURE', '6.5 metres'], ['LAUNCHED', '25 DEC 2021']],
      explanation: 'Cosmic expansion stretches ultraviolet/visible light from the earliest galaxies into infrared wavelengths, making infrared sensitivity essential.',
      sourceLabel: 'NASA Webb Mission',
      sourceUrl: 'https://science.nasa.gov/mission/webb/'
    },
    compare: {
      referenceTitle: 'Hubble (HST)',
      rows: [
        ['Mirror Diameter', '6.5 m', '2.4 m', 1],
        ['Primary Regime', 'Near/Mid-Infrared', 'UV / Visible', 1]
      ]
    },
    discover: {
      highlights: [
        'Detected CO₂, CH₄, and H₂O signatures in exoplanet atmospheres via transit spectroscopy.',
        'Resolved star-forming pillars and early luminous galaxies within the first few hundred million years after the Big Bang.'
      ],
      fieldNote: 'JWST links the Electromagnetic Spectrum Explorer directly to Deep Space and Cosmic History.',
      sourceLabel: 'NASA Webb',
      sourceUrl: 'https://science.nasa.gov/mission/webb/'
    },
    quiz: [
      {
        q: 'Why does JWST observe primarily in infrared light rather than visible light?',
        options: ['Infrared penetrates cosmic dust and captures redshifted light from the earliest galaxies', 'Visible light cannot travel in space', 'Gold mirrors absorb all visible light'],
        answer: 0,
        explanation: 'Cosmic expansion redshifts distant galaxy light into the infrared, and longer IR wavelengths pass through dense dust clouds.'
      }
    ]
  },
  'mission:cassini': {
    title: 'Cassini–Huygens',
    kind: 'Mission',
    kicker: 'SATURN ORBITER & TITAN LANDER · 1997–2017',
    summary: 'Thirteen years orbiting Saturn transformed planetary science—uncovering Enceladus’s ocean plumes, Titan’s methane lakes, and ring dynamics.',
    visual: { gradient: 'radial-gradient(circle at 36% 36%, #f0dcaf, #a78958 60%, #14110b 100%)', ring: '#d8c398', authenticity: 'NASA / ESA / ASI MISSION ARCHIVE' },
    structure: [
      { name: 'Cassini Orbiter', depth: '12 instruments', color: '#d8c398', description: 'Mapped Saturn’s gravity, magnetic field, rings, and icy moons across 294 orbits.' },
      { name: 'Huygens Probe (ESA)', depth: 'Titan surface lander', color: '#e69f5c', description: 'Parachuted through Titan’s hazy nitrogen-methane atmosphere in January 2005.' }
    ],
    science: {
      metrics: [['ORBIT INSERTION', '01 JUL 2004'], ['END OF MISSION', '15 SEP 2017'], ['ORBITS', '294'], ['TITAN LANDING', '14 JAN 2005']],
      explanation: 'Cassini’s Grand Finale dove between Saturn and its innermost rings, directly measuring ring mass and upper-atmosphere chemistry.',
      sourceLabel: 'NASA Cassini',
      sourceUrl: 'https://science.nasa.gov/mission/cassini/'
    },
    compare: {
      referenceTitle: 'Europa Clipper',
      rows: [
        ['Target System', 'Saturn & Titan', 'Jupiter & Europa', 1],
        ['Mission Status', 'Completed (2017)', 'En route (arrives 2030)', 1]
      ]
    },
    discover: {
      highlights: [
        'Discovered active cryovolcanic water plumes erupting from Enceladus’s south polar fractures.',
        'Measured Saturn’s ring mass, suggesting the rings may be surprisingly young (~10–100 million years).'
      ],
      fieldNote: 'Cassini was intentionally deorbited into Saturn to protect potentially habitable ocean moons.',
      sourceLabel: 'NASA Cassini',
      sourceUrl: 'https://science.nasa.gov/mission/cassini/'
    },
    quiz: [
      {
        q: 'Why did NASA intentionally plunge Cassini into Saturn in 2017?',
        options: ['To protect potentially habitable moons like Enceladus and Titan from contamination', 'To mine metallic hydrogen', 'Because Saturn pulled it off course'],
        answer: 0,
        explanation: 'With fuel nearly depleted, planetary protection rules required disposing of the spacecraft safely inside Saturn.'
      }
    ]
  },
  'mission:voyager1': {
    title: 'Voyager 1',
    kind: 'Mission',
    kicker: 'INTERSTELLAR MISSION · LAUNCHED 1977',
    summary: 'Humanity’s farthest spacecraft—conducted landmark flybys of Jupiter and Saturn before crossing the heliopause into interstellar space.',
    visual: { gradient: 'radial-gradient(circle at 36% 36%, #99d4ff, #38659e 60%, #070d1a 100%)', authenticity: 'NASA / JPL INTERSTELLAR ARCHIVE' },
    structure: [
      { name: '3.7 m High-Gain Dish', depth: 'Deep Space Network link', color: '#d4e2f4', description: 'Maintains radio contact across more than 25 billion kilometres.' },
      { name: 'Particles & Fields Suite', depth: 'Magnetometer · Plasma Wave', color: '#76d7ff', description: 'Measures the density and magnetic orientation of interstellar plasma beyond the heliosphere.' },
      { name: 'Golden Record', depth: 'Cultural time capsule', color: '#e8c166', description: 'Gold-plated copper phonograph disc carrying Earth’s sounds, music, and greetings.' }
    ],
    science: {
      metrics: [['LAUNCHED', '05 SEP 1977'], ['HELIOPAUSE', '25 AUG 2012'], ['DISTANCE', '~1 light-day (Nov 2026)'], ['POWER', 'Plutonium RTGs']],
      explanation: 'Voyager 1 directly samples the interstellar medium where the Sun’s solar wind gives way to plasma from other stars.',
      sourceLabel: 'NASA Voyager',
      sourceUrl: 'https://science.nasa.gov/mission/voyager/'
    },
    compare: {
      referenceTitle: 'JWST',
      rows: [
        ['Distance from Earth', '>25.9 billion km', '1.5 million km', 1],
        ['Mission Role', 'In-situ Interstellar Probe', 'Infrared Telescope', 1]
      ]
    },
    discover: {
      highlights: [
        'Captured the iconic “Pale Blue Dot” portrait of Earth from 6 billion km away in 1990.',
        'Discovered active volcanism on Jupiter’s moon Io in 1979.'
      ],
      fieldNote: 'One light-day (~25.9 billion km) means radio signals take 24 hours one-way to reach Voyager 1.',
      sourceLabel: 'NASA Voyager',
      sourceUrl: 'https://science.nasa.gov/mission/voyager/'
    },
    quiz: [
      {
        q: 'What boundary did Voyager 1 cross in August 2012?',
        options: ['The asteroid belt', 'The heliopause into interstellar space', 'The Andromeda Galaxy'],
        answer: 1,
        explanation: 'The heliopause marks where the Sun’s solar wind bubble ends and interstellar plasma begins.'
      }
    ]
  },
  'mission:artemis': {
    title: 'Artemis II',
    kind: 'Mission',
    kicker: 'CREWED LUNAR FLYBY · APRIL 2026',
    summary: 'The first crewed flight of NASA’s Space Launch System and Orion spacecraft, carrying four astronauts around the Moon and safely back to Earth.',
    visual: { gradient: 'radial-gradient(circle at 35% 35%, #d9e6f6, #6d89ab 58%, #0c121e 100%)', authenticity: 'NASA / CSA MISSION ARCHIVE' },
    structure: [
      { name: 'Orion Crew Module', depth: '4 astronauts', color: '#cfdceb', description: 'Tested life support, radiation shielding, and deep-space navigation on a ~10-day lunar trajectory.' },
      { name: 'European Service Module', depth: 'Propulsion & solar arrays', color: '#78b8ff', description: 'Provided power, thermal control, oxygen, and trajectory-correction burns.' }
    ],
    science: {
      metrics: [['LAUNCH', '01 APR 2026'], ['LUNAR FLYBY', '06 APR 2026'], ['SPLASHDOWN', '10 APR 2026'], ['AGENCIES', 'NASA / CSA']],
      explanation: 'A free-return trajectory uses the Moon’s gravity to swing Orion naturally back toward Earth, minimizing propellant risk.',
      sourceLabel: 'NASA Artemis II',
      sourceUrl: 'https://www.nasa.gov/mission/artemis-ii/'
    },
    compare: {
      referenceTitle: 'Perseverance',
      rows: [
        ['Crew', '4 Astronauts', 'Uncrewed Rover', 1],
        ['Destination', 'Earth–Moon System', 'Mars Surface', 1]
      ]
    },
    discover: {
      highlights: [
        'Validated deep-space crewed life-support and high-speed Earth atmospheric reentry.',
        'Established operational experience ahead of future lunar south-pole landings.'
      ],
      fieldNote: 'Artemis II connects Earth–Moon orbital mechanics directly to human spaceflight.',
      sourceLabel: 'NASA Artemis II',
      sourceUrl: 'https://www.nasa.gov/mission/artemis-ii/'
    },
    quiz: [
      {
        q: 'What is the advantage of a lunar free-return trajectory?',
        options: ['The Moon’s gravity naturally bends the spacecraft back toward Earth', 'It requires zero launch rocket', 'It lands directly on Mars'],
        answer: 0,
        explanation: 'A free-return trajectory uses lunar gravity to return the crew safely to Earth even without a major engine burn at the Moon.'
      }
    ]
  },
  'mission:europaclipper': {
    title: 'Europa Clipper',
    kind: 'Mission',
    kicker: 'JUPITER SYSTEM · OCEAN WORLD EXPLORER',
    summary: 'En route to Jupiter to perform dozens of close flybys of Europa, testing whether its subsurface saltwater ocean has conditions suitable for life.',
    visual: { gradient: 'radial-gradient(circle at 35% 35%, #e6ecf5, #8ba8c9 58%, #0d1624 100%)', authenticity: 'NASA / JPL MISSION ARCHIVE' },
    structure: [
      { name: 'Radiation-Hardened Vault', depth: 'Titanium/aluminum shield', color: '#a8c2e0', description: 'Protects electronics from Jupiter’s intense radiation belts during repeated Europa flybys.' },
      { name: 'Ice-Penetrating Radar & Magnetometer', depth: '9 instruments', color: '#76d7ff', description: 'Measures ice-shell thickness and ocean salinity/depth beneath Europa’s frozen crust.' }
    ],
    science: {
      metrics: [['LAUNCHED', '14 OCT 2024'], ['JUPITER ARRIVAL', 'APR 2030'], ['TARGET', 'Europa subsurface ocean'], ['AGENCY', 'NASA / JPL']],
      explanation: 'By orbiting Jupiter in elongated loops rather than orbiting Europa directly, the spacecraft limits radiation exposure between flybys.',
      sourceLabel: 'NASA Europa Clipper',
      sourceUrl: 'https://science.nasa.gov/mission/europa-clipper/'
    },
    compare: {
      referenceTitle: 'Cassini',
      rows: [
        ['Target System', 'Jupiter / Europa', 'Saturn / Enceladus', 1],
        ['Primary Focus', 'Subsurface Ocean Habitability', 'Rings, Titan & Enceladus', 1]
      ]
    },
    discover: {
      highlights: [
        'Uses a Mars gravity assist (March 2025) and Earth gravity assist to reach Jupiter in 2030.',
        'Carries a thermal spectrometer to search for warm ice fractures or active water plumes.'
      ],
      fieldNote: 'Europa Clipper bridges Solar System planetary science and astrobiology.',
      sourceLabel: 'NASA Europa Clipper',
      sourceUrl: 'https://science.nasa.gov/mission/europa-clipper/'
    },
    quiz: [
      {
        q: 'Why does Europa Clipper orbit Jupiter rather than Europa itself?',
        options: ['To limit exposure to Jupiter’s intense radiation belts', 'Europa has no gravity', 'To stay closer to the Sun'],
        answer: 0,
        explanation: 'Elongated Jupiter orbits let the spacecraft dip in for fast Europa flybys and spend most of each orbit outside peak radiation.'
      }
    ]
  }
};

function makeDeepProfile({ id, title, kind, kicker, summary, gradient, authenticity, layers, metrics, explanation, sourceLabel, sourceUrl, refTitle, compareRows, highlights, fieldNote, quiz }) {
  return [id, {
    title,
    kind,
    kicker,
    summary,
    visual: { gradient, authenticity },
    structure: layers,
    science: { metrics, explanation, sourceLabel, sourceUrl },
    compare: { referenceTitle: refTitle, rows: compareRows },
    discover: { highlights, fieldNote, sourceLabel, sourceUrl },
    quiz
  }];
}

const DEEP_PROFILES = Object.fromEntries([
  makeDeepProfile({
    id: 'galaxy:Andromeda Galaxy',
    title: 'Andromeda Galaxy (M31)',
    kind: 'Galaxy',
    kicker: 'SA(s)b SPIRAL GALAXY · LOCAL GROUP',
    summary: 'The nearest major spiral galaxy to the Milky Way (~2.54 million light-years away), containing roughly one trillion stars.',
    gradient: 'radial-gradient(ellipse at 50% 50%, #fff0cf 8%, #7db4ff 42%, #0a1226 80%)',
    authenticity: 'NASA / ESA HUBBLE & GALEX DATA',
    layers: [
      { name: 'Galactic Core & SMBH', depth: 'Central bulge', color: '#ffd999', description: 'Houses a supermassive black hole (~10⁸ solar masses) surrounded by older yellow-red stars.' },
      { name: 'Spiral Star-Forming Disk', depth: '~152,000 ly across', color: '#7ec0ff', description: 'Dust lanes and young blue O/B star clusters trace tightly wound spiral arms.' },
      { name: 'Halo & Dwarf Satellites', depth: 'Outer sphere', color: '#5b729c', description: 'Contains globular clusters, tidal streams from past mergers, and satellite galaxies like M32 and M110.' }
    ],
    metrics: [['DISTANCE', '~2.54 million ly'], ['DIAMETER', '~152,000 ly'], ['STARS', '~1 trillion'], ['RADIAL VELOCITY', '−110 km/s (approaching)']],
    explanation: 'Mutual gravity is drawing Andromeda and the Milky Way together for a gradual merger in ~4.5 billion years.',
    sourceLabel: 'NASA Science · Andromeda',
    sourceUrl: 'https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-31/',
    refTitle: 'Milky Way',
    compareRows: [['Diameter', '~152,000 ly', '~100,000 ly', 1], ['Estimated Stars', '~1 trillion', '~100–400 billion', 1]],
    highlights: ['Visible to the unaided eye under dark skies as a faint elongated smudge in Andromeda.', 'Hubble’s PHAT survey resolved over 100 million individual stars in M31’s disk.'],
    fieldNote: 'Galaxies are cosmic ecosystems where gas collapses into stars and supernovae enrich future worlds.',
    quiz: [{ q: 'What will happen to most individual stars when Andromeda and the Milky Way merge?', options: ['Almost all stars will collide head-on', 'Stars are so far apart that direct collisions will be extremely rare', 'Both galaxies will instantly turn into black holes'], answer: 1, explanation: 'Even in a galaxy merger, distances between stars are vast compared to stellar diameters, so orbits reshape without star-on-star crashes.' }]
  }),
  makeDeepProfile({
    id: 'deep:TRAPPIST-1e',
    title: 'TRAPPIST-1e',
    kind: 'Exoplanet',
    kicker: 'ROCKY EXOPLANET · HABITABLE ZONE',
    summary: 'An Earth-sized rocky planet orbiting an ultra-cool red dwarf ~40 light-years away, inside the system’s conservative habitable zone.',
    gradient: 'radial-gradient(circle at 35% 35%, #ffab8c, #99413b 58%, #15090d 100%)',
    authenticity: 'NASA EXOPLANET ARCHIVE · ARTIST CONCEPT',
    layers: [
      { name: 'Iron-Rich Core & Rocky Mantle', depth: '~0.92 R⊕', color: '#d87a5e', description: 'Density measurements indicate an Earth-like rocky interior.' },
      { name: 'Candidate Atmosphere', depth: 'Under JWST study', color: '#78b4e6', description: 'Webb transmission spectroscopy tests whether TRAPPIST-1e retains a secondary atmosphere against red-dwarf flares.' }
    ],
    metrics: [['DISTANCE', '~40 light-years'], ['ORBITAL PERIOD', '~6.1 Earth days'], ['RADIUS', '~0.92 Earth radii'], ['HOST STAR', 'M8V Red Dwarf']],
    explanation: 'Because red dwarfs are dim and cool, their habitable zone sits very close to the star—likely tidally locking TRAPPIST-1e.',
    sourceLabel: 'NASA Exoplanet Catalog',
    sourceUrl: 'https://science.nasa.gov/exoplanet-catalog/trappist-1-e/',
    refTitle: 'Earth',
    compareRows: [['Radius', '0.92 R⊕', '1.00 R⊕', 0.92], ['Year Length', '6.1 days', '365.25 days', 0.02]],
    highlights: ['Part of a resonant chain of seven Earth-sized planets.', 'Neighboring planets would appear larger than our full Moon in TRAPPIST-1e’s sky.'],
    fieldNote: 'Detecting an atmosphere on a rocky habitable-zone exoplanet is one of JWST’s premier goals.',
    quiz: [{ q: 'Why is TRAPPIST-1e’s year only ~6.1 Earth days long?', options: ['Its red-dwarf star is cool, so the habitable zone is very close to the star', 'It moves faster than light', 'It has zero mass'], answer: 0, explanation: 'By Kepler’s third law, a tight orbit around a low-mass, cool star produces a short orbital period while receiving Earth-like starlight.' }]
  }),
  makeDeepProfile({
    id: 'deep:Pillars of Creation',
    title: 'Pillars of Creation (M16)',
    kind: 'Nebula',
    kicker: 'STAR-FORMING REGION · EAGLE NEBULA',
    summary: 'Towering columns of cool molecular hydrogen and cosmic dust sculpted by ultraviolet radiation from newborn massive stars.',
    gradient: 'radial-gradient(circle at 40% 35%, #ffd29d, #6894a8 52%, #0c1422 100%)',
    authenticity: 'NASA / ESA / CSA HUBBLE & WEBB IMAGERY',
    layers: [
      { name: 'Dense Molecular Knots', depth: 'Embedded protostars', color: '#ffae5e', description: 'Self-gravity collapses dense gas pockets inside the pillar tips into newborn stars.' },
      { name: 'Photoevaporating Dust Columns', depth: '~4–5 light-years tall', color: '#6ba4bd', description: 'Ultraviolet light from nearby O/B stars erodes the outer gas while illuminating pillar edges.' }
    ],
    metrics: [['DISTANCE', '~6,500 light-years'], ['SCALE', '~4–5 light-years'], ['CONSTELLATION', 'Serpens'], ['PROCESS', 'Star formation']],
    explanation: 'Infrared views from JWST pierce the opaque dust to reveal bright red protostellar outflows hidden inside the pillars.',
    sourceLabel: 'NASA Webb · Pillars of Creation',
    sourceUrl: 'https://science.nasa.gov/asset/webb/pillars-of-creation-nircam-and-miri-composite-image/',
    refTitle: 'Crab Nebula',
    compareRows: [['Role', 'Stellar Nursery', 'Supernova Remnant', 1], ['Distance', '~6,500 ly', '~6,500 ly', 1]],
    highlights: ['Demonstrates how massive stars both trigger and eventually disperse star-forming clouds.', 'Webb’s MIRI and NIRCam views reveal thousands of stars invisible in optical light.'],
    fieldNote: 'Nebulae are both the birthplaces of stars (M16) and the remnants of their deaths (M1).',
    quiz: [{ q: 'Why does JWST see more newborn stars inside the Pillars of Creation than optical telescopes?', options: ['Infrared light penetrates dense cosmic dust much better than visible light', 'Optical telescopes cannot point at Serpens', 'Dust emits gamma rays'], answer: 0, explanation: 'Longer infrared wavelengths scatter far less off micron-sized dust grains, revealing embedded protostars.' }]
  }),
  makeDeepProfile({
    id: 'deep:Crab Nebula',
    title: 'Crab Nebula (M1)',
    kind: 'Nebula',
    kicker: 'SUPERNOVA REMNANT · PULSAR WIND NEBULA',
    summary: 'The expanding debris of a core-collapse supernova observed by astronomers in 1054 CE, powered by a rapidly spinning neutron star at its heart.',
    gradient: 'radial-gradient(circle at 50% 50%, #b5ebff 10%, #5c84d6 45%, #121024 85%)',
    authenticity: 'NASA CHANDRA / HUBBLE / WEBB DATA',
    layers: [
      { name: 'Crab Pulsar', depth: 'Central neutron star', color: '#e6f7ff', description: 'A city-sized stellar remnant spinning ~30 times per second, sweeping beams of radiation.' },
      { name: 'Synchrotron Wind & Filaments', depth: '~11 light-years wide', color: '#7eb2ff', description: 'Relativistic electrons spiral in magnetic fields while heavy-element filaments expand at ~1,500 km/s.' }
    ],
    metrics: [['SUPERNOVA YEAR', '1054 CE'], ['DISTANCE', '~6,500 light-years'], ['PULSAR SPIN', '~30.2 Hz'], ['WIDTH', '~11 light-years']],
    explanation: 'Supernova explosions forge and disperse heavy elements—like oxygen, silicon, and iron—into space to seed future planets.',
    sourceLabel: 'NASA Messier 1',
    sourceUrl: 'https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-1/',
    refTitle: 'Pillars of Creation',
    compareRows: [['Origin', 'Core-Collapse Supernova', 'Molecular Cloud Collapse', 1], ['Central Engine', '30 Hz Pulsar', 'Young OB Cluster', 1]],
    highlights: ['Recorded in 1054 CE by Chinese and other skywatchers as a “guest star” visible in daylight.', 'Multi-wavelength observations (X-ray to radio) map different particle energies inside the remnant.'],
    fieldNote: 'Every iron atom in Earth’s core and our blood was forged in massive stars and supernovae like M1.',
    quiz: [{ q: 'What powers the glowing interior of the Crab Nebula today?', options: ['A rapidly spinning neutron star (pulsar) at its center', 'Reflected sunlight', 'A nearby planetary ring'], answer: 0, explanation: 'The Crab Pulsar converts rotational energy into relativistic winds and synchrotron radiation.' }]
  }),
  makeDeepProfile({
    id: 'deep:Black hole observatory',
    title: 'Supermassive Black Holes',
    kind: 'Black hole',
    kicker: 'RELATIVISTIC GRAVITY · EVENT HORIZON',
    summary: 'Regions of spacetime where gravity is so intense that not even light can escape beyond the event horizon.',
    gradient: 'radial-gradient(circle at 50% 50%, #020307 26%, #ffb35c 38%, #6e351c 56%, #050812 85%)',
    authenticity: 'EVENT HORIZON TELESCOPE + CONCEPTUAL MODEL',
    layers: [
      { name: 'Event Horizon', depth: 'Schwarzschild radius', color: '#05070d', description: 'The one-way spacetime boundary where escape velocity equals the speed of light.' },
      { name: 'Photon Ring & Accretion Disk', depth: 'Outside horizon', color: '#ffad52', description: 'Superheated infalling gas glows brightly; extreme gravity bends light into a lensed ring.' }
    ],
    metrics: [['SGR A* MASS', '~4.3 million M☉'], ['M87* MASS', '~6.5 billion M☉'], ['ESCAPE SPEED', 'c (at horizon)'], ['KEY OBSERVATION', 'EHT VLBI (1.3 mm)']],
    explanation: 'Newtonian gravity breaks down near black holes; Einstein’s general relativity predicts gravitational lensing, frame dragging, and time dilation.',
    sourceLabel: 'NASA Black Holes',
    sourceUrl: 'https://science.nasa.gov/universe/black-holes/',
    refTitle: 'Sun',
    compareRows: [['Sgr A* Mass', '4.3 million M☉', '1 M☉', 1], ['Gravity Regime', 'General Relativity', 'Weak-field / Newtonian', 1]],
    highlights: ['The Event Horizon Telescope imaged the shadow of M87* (2019) and Sagittarius A* (2022).', 'LIGO/Virgo detect gravitational waves from merging stellar-mass black holes.'],
    fieldNote: 'Explore the Black Hole controls in Deep Space, remembering simplified visuals do not compute full ray-traced GR.',
    quiz: [{ q: 'What does the Event Horizon Telescope actually image around a black hole?', options: ['Glowing magnetized plasma in the accretion flow and the dark shadow cast by the event horizon', 'Solid black rock at the center', 'Reflected starlight from Earth'], answer: 0, explanation: 'Light cannot leave the horizon itself; EHT resolves millimeter-wave emission from hot gas orbiting just outside it.' }]
  })
]);

const ALL_PROFILES = {
  ...BODY_PROFILES,
  ...MISSION_PROFILES,
  ...DEEP_PROFILES
};

export function getObjectProfile(id) {
  return ALL_PROFILES[id] || null;
}

export function listProfileIds() {
  return Object.keys(ALL_PROFILES);
}
