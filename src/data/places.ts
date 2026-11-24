import { img } from './images';

export type PlaceCategory =
  | 'Heritage'
  | 'Nature'
  | 'Food'
  | 'Religious'
  | 'Culture'
  | 'Shopping';

export interface Place {
  slug: string;
  name: string;
  category: PlaceCategory;
  short: string;
  description: string;
  rating?: number;
  image: string;
  imageAlt?: string;
  gallery: string[];
  bestTime: string;
  timings: string;
  howToReach: string;
  nearby: string[];
  location: string;
  phone?: string;
  mapsUrl?: string;
  storeUrl?: string;
}

export const places: Place[] = [
  {
    slug: 'jattari-fort-ruins',
    name: 'Jattari Fort Ruins',
    category: 'Heritage',
    short: 'Centuries-old stone remnants echoing the town\'s royal past.',
    description:
      'The Jattari Fort Ruins are among the oldest surviving structures in the region, believed to date back to the late medieval period when local chieftains governed the doab plains. Weathered sandstone walls, arched gateways and scattered bastions now stand draped in ivy, offering a hauntingly beautiful window into the town\'s martial heritage. Historians from Aligarh Muslim University have conducted seasonal surveys here, mapping the original fort plan and recovering pottery shards that suggest continuous habitation from the 14th century onward. Sunrise visits are especially rewarding, when golden light rakes across the stonework and the surrounding mustard fields glow in the distance.',
    rating: 4.6,
    image: '/images/jattari-fort.jpg',
    gallery: [img('jattari-fort-1', 1200, 800), img('jattari-fort-2', 1000, 800), img('jattari-fort-3', 900, 900)],
    bestTime: 'October – March (cool mornings)',
    timings: 'Open all day · best 6:00 AM – 9:00 AM',
    howToReach:
      '2 km west of Jattari bus stand. Auto-rickshaws and e-rickshaws available for ₹40–60.',
    nearby: ['Jattari Old Bazaar', 'Shiv Temple Pond', 'Heritage Walk Trail'],
    location: 'Jattari, Aligarh, UP',
  },
  {
    slug: 'shri-balaji-mandir',
    name: 'Shri Balaji Mandir',
    category: 'Religious',
    short: 'A revered temple drawing devotees across western UP.',
    description:
      'Shri Balaji Mandir is the spiritual heart of Jattari, dedicated to Lord Hanuman in his Balaji form. The temple\'s white marble shikhara rises above the marketplace, visible from the highway. Daily aarti at dawn and dusk fills the air with bells and devotional song, while Saturdays see the largest gatherings when families travel from neighbouring villages to offer marigold garlands and sweet chana. The temple trust runs a free langar on festival days and a small library of Hindi scriptures for visitors.',
    rating: 4.8,
    image: '/images/balaji-mandir.jpg',
    gallery: [img('balaji-mandir-1', 1200, 800), img('balaji-mandir-2', 1000, 800), img('balaji-mandir-3', 900, 900)],
    bestTime: 'Saturdays & during Hanuman Jayanti',
    timings: '5:00 AM – 12:00 PM · 4:00 PM – 9:00 PM',
    howToReach:
      'Adjacent to Main Market Road, walkable from the bus stand in 5 minutes.',
    nearby: ['Jattari Old Bazaar', 'Ghanta Ghar Chowk', 'Marigold Garden'],
    location: 'Temple Road, Jattari',
  },
  {
    slug: 'jattari-lake',
    name: 'Jattari Lake & Wetland',
    category: 'Nature',
    short: 'A serene wetland hosting migratory birds each winter.',
    description:
      'On the eastern edge of town lies Jattari Lake, a seasonal wetland that swells during the monsoon and becomes a haven for migratory birds from November to February. Painted storks, spoonbills and northern pintails are commonly spotted by the small bird-watching tower built by the forest department. Locals gather here for morning walks along the newly laid promenade, and paddleboat operators run a modest service on weekends. The lake also recharges groundwater for surrounding farmland, making it both a scenic and ecological treasure.',
    rating: 4.4,
    image: '/images/jattari-lake.jpg',
    gallery: [img('jattari-lake-1', 1200, 800), img('jattari-lake-2', 1000, 800), img('jattari-lake-3', 900, 900)],
    bestTime: 'November – February for birdwatching',
    timings: '6:00 AM – 6:00 PM',
    howToReach:
      '3 km east on the Khair road; shared autos run every 20 minutes.',
    nearby: ['Bird Watch Tower', 'Sunset Point', 'Organic Farms'],
    location: 'Khair Road, Jattari',
  },
  {
    slug: 'chaat-galli',
    name: 'Chaat Galli Food Street',
    category: 'Food',
    short: 'Aromatic lane of chaat, samosa, jalebi and kebab stalls.',
    description:
      'Chaat Galli is where Jattari\'s evening pulse beats loudest. From 5 PM onward, the narrow lane off Ghanta Ghar Chowk fills with the smoke and scent of tawa-fried golgappa, dahi bhalla, crispy samosa and hot jalebi dripping in syrup. Family-run stalls — some over 40 years old — compete for loyal regulars, and a new wave of vendors sells Lucknowi kebabs and biryani on weekends. Hygiene has improved markedly since the municipal board installed hand-wash stations and uniform food carts in 2022.',
    rating: 4.7,
    image: '/images/chaat-galli.jpg',
    gallery: [img('chaat-galli-1', 1200, 800), img('chaat-galli-2', 1000, 800), img('chaat-galli-3', 900, 900)],
    bestTime: 'Evenings, year-round',
    timings: '5:00 PM – 11:00 PM',
    howToReach: 'Off Ghanta Ghar Chowk; pedestrian-only after 5 PM.',
    nearby: ['Ghanta Ghar Chowk', 'Jattari Old Bazaar', 'Balaji Mandir'],
    location: 'Ghanta Ghar, Jattari',
  },
  {
    slug: 'jamia-mosque',
    name: 'Jamia Mosque Jattari',
    category: 'Religious',
    short: 'Grand mosque with elegant domes and calligraphic frescoes.',
    description:
      'The Jamia Mosque stands as a centrepiece of Jattari\'s plural heritage, its three domes and twin minarets visible from the main highway. Built in the early 20th century and expanded in 1998, the mosque features hand-painted calligraphic frescoes around the mihrab and a spacious courtyard that accommodates thousands during Eid prayers. The adjoining madrasa teaches Quranic studies and Urdu to local children, and the mosque committee organises community iftar dinners during Ramadan that are open to all faiths.',
    rating: 4.7,
    image: '/images/jamia-masjid.jpg',
    gallery: [img('jamia-mosque-1', 1200, 800), img('jamia-mosque-2', 1000, 800), img('jamia-mosque-3', 900, 900)],
    bestTime: 'Ramadan & Eid for cultural vibrancy',
    timings: '5:00 AM – 9:00 PM (prayer times observed)',
    howToReach: 'Central Jattari, near the post office, 600 m from bus stand.',
    nearby: ['Chaat Galli', 'Jattari Old Bazaar', 'Post Office'],
    location: 'Mosque Road, Jattari',
  },
  {
    slug: 'marigold-garden',
    name: 'Marigold Garden',
    category: 'Nature',
    short: 'Rows of vivid marigolds supplying festivals across the region.',
    description:
      'Marigold Garden is a community-run flower farm on the southern outskirts where acres of genda (marigold) bloom in waves of orange and yellow through the cooler months. The cooperative of about 30 farming families supplies garlands for temples, weddings and festivals across Aligarh and Mathura districts. Visitors can walk the flower rows, buy fresh garlands directly from growers, and during the annual Phool Mela in January, watch garland-weaving competitions and folk performances.',
    rating: 4.3,
    image: '/images/marigold-garden.jpg',
    gallery: [img('marigold-garden-1', 1200, 800), img('marigold-garden-2', 1000, 800), img('marigold-garden-3', 900, 900)],
    bestTime: 'October – February (peak bloom)',
    timings: '7:00 AM – 6:00 PM',
    howToReach: '4 km south of Jattari on the Sikandra Rao road.',
    nearby: ['Jattari Lake', 'Organic Farms', 'Heritage Walk Trail'],
    location: 'Sikandra Rao Road, Jattari',
  },
  {
    slug: 'heritage-walk-trail',
    name: 'Heritage Walk Trail',
    category: 'Culture',
    short: 'A guided 2 km loop through old quarters and hidden havelis.',
    description:
      'The Heritage Walk Trail, launched by the Jattari Heritage Society in 2021, threads through the town\'s oldest quarters — past carved wooden doorways, fading haveli murals, traditional chabutras (pigeon towers) and the homes of freedom-movement veterans. Guided walks run on weekends and include a tea stop at a 90-year-old shop where the owner recounts stories of the 1942 Quit India gatherings held in the lane. The trail is self-guidable with QR-coded markers in Hindi and English.',
    rating: 4.5,
    image: '/images/timeline/heritage-walk.jpg',
    gallery: [img('heritage-walk-1', 1200, 800), img('heritage-walk-2', 1000, 800), img('heritage-walk-3', 900, 900)],
    bestTime: 'November – February (cool weather)',
    timings: 'Guided walks Sat–Sun 7:00 AM & 4:00 PM',
    howToReach: 'Starts at Ghanta Ghar Chowk, central Jattari.',
    nearby: ['Jattari Fort Ruins', 'Chaat Galli', 'Jattari Old Bazaar'],
    location: 'Ghanta Ghar, Jattari',
  },
  {
    slug: 'shivratri-mela-ground',
    name: 'Shivratri Mela Ground',
    category: 'Culture',
    short: 'Annual fairground hosting the town\'s biggest cultural festival.',
    description:
      'Each February, the open ground beside the Shiv Temple transforms into the Shivratri Mela — Jattari\'s largest cultural gathering. Giant wheels, merry-go-rounds and stalls selling terracotta toys, bangles and regional sweets stretch for nearly a kilometre. Folk theatre (nautanki), wrestling dangals and qawwali evenings draw crowds from dozens of surrounding villages. Outside the fair season the ground hosts weekly farmer markets and cricket tournaments.',
    rating: 4.4,
    image: '/images/places/shivratri-mela.jpg',
    gallery: [img('mela-ground-1', 1200, 800), img('mela-ground-2', 1000, 800), img('mela-ground-3', 900, 900)],
    bestTime: 'February during Shivratri Mela',
    timings: 'Ground open daily; fair 10:00 AM – 11:00 PM',
    howToReach: '1 km from bus stand on the Tappal road.',
    nearby: ['Shiv Temple Pond', 'Jattari Fort Ruins', 'Marigold Garden'],
    location: 'Tappal Road, Jattari',
  },
  {
    slug: 'shiv-temple-pond',
    name: 'Shiv Temple & Holy Pond',
    category: 'Religious',
    short: 'Ancient Shiva shrine beside a sacred bathing pond.',
    description:
      'The Shiv Temple and its adjoining stone-lined pond form one of Jattari\'s oldest sacred sites. Devotees believe the natural spring feeding the pond never dries, even in the harshest summer. On Mahashivratri, thousands perform ritual abhishekam and take a holy dip before dawn. The temple\'s lingam is housed in a subterranean garbhagriha, and the pond\'s steps (ghats) were renovated in 2019 with heritage-style sandstone. A small Turtle Conservation Group protects the pond\'s resident population of soft-shell turtles.',
    rating: 4.6,
    image: '/images/places/shiv-temple-pond.jpg',
    gallery: [img('shiv-temple-pond-1', 1200, 800), img('shiv-temple-pond-2', 1000, 800), img('shiv-temple-pond-3', 900, 900)],
    bestTime: 'Mahashivratri (Feb–Mar)',
    timings: '5:00 AM – 8:00 PM',
    howToReach: '1.5 km from bus stand; signposted from Tappal Road.',
    nearby: ['Shivratri Mela Ground', 'Jattari Fort Ruins', 'Heritage Walk Trail'],
    location: 'Tappal Road, Jattari',
  },
  {
    slug: 'pashmina-weavers-colony',
    name: 'Pashmina Weavers Colony',
    category: 'Culture',
    short: 'Handloom workshops preserving centuries-old weaving craft.',
    description:
      'Pashmina Weavers Colony is a cluster of family handloom workshops where artisans practise a regional weaving tradition said to have migrated here with Kashmiri settlers generations ago. Today about 18 families weave shawls, stoles and yardage on wooden pit looms, using a fine wool-cotton blend dyed in small batches. Visitors can watch the full process — spinning, dyeing, weaving and intricate aari embroidery — and buy pieces directly from the artisans, supporting fair wages and craft continuity.',
    rating: 4.5,
    image: '/images/culture/crafts-1.jpg',
    gallery: [img('weavers-colony-1', 1200, 800), img('weavers-colony-2', 1000, 800), img('weavers-colony-3', 900, 900)],
    bestTime: 'October – March (peak weaving season)',
    timings: '9:00 AM – 6:00 PM (closed Sundays)',
    howToReach: 'Behind the post office, central Jattari.',
    nearby: ['Jattari Old Bazaar', 'Heritage Walk Trail', 'Jamia Mosque'],
    location: 'Post Office Lane, Jattari',
  },
  {
    slug: 'organic-farms',
    name: 'Organic Mustard Farms',
    category: 'Nature',
    short: 'Golden mustard fields offering farm-stays and rural tours.',
    description:
      'On Jattari\'s western fringe, a collective of farmers converted to certified organic practices in 2018 and now runs small-scale agritourism. From late December the fields turn a luminous yellow with mustard bloom, and visitors can book half-day tours that include bullock-cart rides, a traditional farm lunch cooked on chulha, and hands-on sessions in jaggery-making and pottery. The collective also sells cold-pressed mustard oil and organic gur directly to visitors.',
    rating: 4.2,
    image: '/images/places/organic-mustard-farms.jpg',
    gallery: [img('organic-farms-1', 1200, 800), img('organic-farms-2', 1000, 800), img('organic-farms-3', 900, 900)],
    bestTime: 'Late December – February (mustard bloom)',
    timings: 'Tours by appointment, 8:00 AM – 5:00 PM',
    howToReach: '5 km west of Jattari; taxi or own vehicle recommended.',
    nearby: ['Jattari Lake', 'Marigold Garden', 'Jattari Fort Ruins'],
    location: 'Western Jattari outskirts',
  },
  {
    slug: 'ghanta-ghar-chowk',
    name: 'Ghanta Ghar Chowk',
    category: 'Heritage',
    short: 'Historic clock-tower square at the town\'s civic centre.',
    description:
      'Ghanta Ghar Chowk, named for the colonial-era clock tower that still chimes on the hour, is Jattari\'s civic and commercial crossroads. The square is bordered by the old municipality office, a heritage post box, and rows of pre-Independence shopfronts with carved wooden brackets. It serves as the starting point for the Heritage Walk and the gateway to Chaat Galli. The clock mechanism was restored in 2020 by a volunteer team of local engineers, and the tower is lit in tricolour on national holidays.',
    rating: 4.3,
    image: '/images/places/ghanta-ghar-market.jpg',
    gallery: [img('ghanta-ghar-1', 1200, 800), img('ghanta-ghar-2', 1000, 800), img('ghanta-ghar-3', 900, 900)],
    bestTime: 'Year-round; evenings most lively',
    timings: 'Public square, open 24 hours',
    howToReach: 'Central Jattari; walking distance from bus stand.',
    nearby: ['Chaat Galli', 'Heritage Walk Trail', 'Jattari Old Bazaar'],
    location: 'Central Jattari',
  },
  {
    slug: 'patanjali-arogya-kendra',
    name: 'Patanjali Arogya Kendra',
    category: 'Shopping',
    short: "Jattari's Patanjali outlet for Ayurvedic, health, personal-care and food products.",
    description:
      'The Patanjali store locator lists this grocery outlet at Ground Floor, Usarah Road, Jattari. Its listed categories include natural personal care, Ayurvedic medicine, natural healthcare and natural food products. Call ahead or check the official listing for current stock and hours. The supplied storefront image is illustrative and is not a verified photo of this outlet.',
    image: '/images/places/patanjali-hub-storefront.png',
    imageAlt: 'Illustrative Patanjali Hub storefront; not a verified photo of the Jattari outlet.',
    gallery: [],
    bestTime: 'Check the official store listing for current hours and product availability.',
    timings: 'Tuesday-Sunday, 9:00 AM-9:00 PM (as listed; confirm before visiting).',
    howToReach: 'Ground Floor, Usarah Road, Jattari, Aligarh, Uttar Pradesh 202137.',
    nearby: [],
    location: 'Usarah Road, Jattari',
    phone: '+91 97614 27569',
    mapsUrl: 'https://maps.google.com/maps?cid=2524087129895421300',
    storeUrl:
      'https://patanjalistores.patanjaliayurved.org/patanjali-arogya-kendra-grocery-stores-jattari-aligarh-268499/Home?utm_source=locator&utm_medium=googleplaces',
  },
];

export const placeCategories: (PlaceCategory | 'All')[] = [
  'All',
  'Heritage',
  'Nature',
  'Food',
  'Religious',
  'Culture',
  'Shopping',
];

export const getPlace = (slug: string) => places.find((p) => p.slug === slug);

export interface JewarCorridorPlace {
  slug: string;
  name: string;
  type: 'Airport' | 'Film City';
  description: string;
  distanceKm: number;
  distanceApprox: boolean;
  distanceFromAirportKm?: number;
  hours: string;
  status: 'open' | 'upcoming';
  lastChecked: string;
  tags: string[];
  address: string;
  mapsQuery: string;
  image: string;
  imageAlt: string;
  phone?: string;
  officialWebsite?: string;
  note: string;
}

export const jewarCorridorPlaces: JewarCorridorPlace[] = [
  {
    slug: 'noida-international-airport-jewar',
    name: 'Noida International Airport, Jewar',
    type: 'Airport',
    description:
      "Delhi NCR's second international airport, opened at Jewar in 2026. The first phase has one runway and a terminal for about 12 million passengers a year, reachable by the Yamuna Expressway.",
    distanceKm: 65,
    distanceApprox: true,
    hours: 'Check airline schedules',
    status: 'open',
    lastChecked: '2026-11-23',
    tags: ['Airport', 'Flights', 'Cargo'],
    address: 'Noida International Airport, Jewar',
    mapsQuery: 'Noida International Airport, Jewar, Uttar Pradesh',
    image: '/images/places/noida-airport-jewar.jpg',
    imageAlt: 'Airliners at an airport terminal at sunset; illustrative stock photo, not Noida International Airport.',
    phone: '18008897000',
    officialWebsite: 'https://www.niairport.in/',
    note: 'Check flight availability before you travel.',
  },
  {
    slug: 'international-film-city',
    name: 'International Film City, Sector 21',
    type: 'Film City',
    description:
      'A planned film city on the Yamuna Expressway (YEIDA Sector 21), about 4 km from Noida International Airport. Being developed by Bayview Bhutani Film City; the first phase covers about 230 acres.',
    distanceKm: 65,
    distanceApprox: true,
    distanceFromAirportKm: 4,
    hours: 'Not open to visitors yet',
    status: 'upcoming',
    lastChecked: '2026-11-23',
    tags: ['Studios', 'Film production', 'Upcoming'],
    address: 'YEIDA Sector 21, Yamuna Expressway',
    mapsQuery: 'International Film City, YEIDA Sector 21, Uttar Pradesh',
    image: '/images/places/film-city.jpg',
    imageAlt: 'Film crew and lighting on an indoor studio set; illustrative stock photo, not the YEIDA Film City.',
    note: 'Under development; check the latest status before planning a visit.',
  },
];
