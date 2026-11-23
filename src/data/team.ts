import { imgSquare } from './images';

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  social: { facebook?: string; twitter?: string; linkedin?: string };
}

export const team: TeamMember[] = [
  {
    name: 'Mahesh Chandra Sharma',
    role: 'Chairperson, Municipal Board',
    bio: 'A retired education officer leading Jattari\'s infrastructure and heritage initiatives since 2022.',
    avatar: imgSquare('team-mahesh', 400),
    social: { facebook: 'https://facebook.com', twitter: 'https://twitter.com' },
  },
  {
    name: 'Farah Anwar',
    role: 'Project Director, Smart Road',
    bio: 'Civil engineer overseeing the town\'s largest infrastructure programme with 18 years of NHAI experience.',
    avatar: imgSquare('team-farah', 400),
    social: { linkedin: 'https://linkedin.com', twitter: 'https://twitter.com' },
  },
  {
    name: 'Vikram Singh',
    role: 'Heritage Officer',
    bio: 'Architect-restorer who designed the Heritage Walk and leads conservation of the Fort Ruins.',
    avatar: imgSquare('team-vikram', 400),
    social: { linkedin: 'https://linkedin.com' },
  },
  {
    name: 'Anjali Gupta',
    role: 'Community Programs Lead',
    bio: 'Drives the marigold cooperative, skill centre outreach and women\'s livelihood programmes across Jattari.',
    avatar: imgSquare('team-anjali', 400),
    social: { facebook: 'https://facebook.com', linkedin: 'https://linkedin.com' },
  },
];

export interface TimelineEvent {
  year: string;
  title: string;
  text: string;
  image: string;
  alt: string;
  caption: string;
  place: string;
  tag: string;
  icon: 'landmark' | 'civic' | 'postal' | 'heritage' | 'faith' | 'environment';
  watermark: string;
}

export const historyTimeline: TimelineEvent[] = [
  {
    year: '14th C.',
    title: 'Founding settlement',
    text: 'Local tradition holds that Jattari was founded by Jat clans who settled the fertile doab plains, building the first fort around which the village grew.',
    image: '/images/timeline/fort.jpg',
    alt: 'Weathered stone walls and archways at Jattari Fort Ruins.',
    caption: 'The fort around which the settlement grew.',
    place: 'Fort ruins',
    tag: 'Settlement',
    icon: 'landmark',
    watermark: '14',
  },
  {
    year: '1803',
    title: 'Comes under British influence',
    text: 'Following the Treaty of Delhi, the Aligarh region — including Jattari — came under the East India Company\'s administration, bringing new revenue settlements.',
    image: '/images/timeline/civic.jpg',
    alt: 'The Municipal Corporation building in Mumbai, a representative civic building in India.',
    caption: 'A representative civic building illustrating changing administration.',
    place: 'Civic building',
    tag: 'Civic',
    icon: 'landmark',
    watermark: '1803',
  },
  {
    year: '1857',
    title: 'Role in the First War of Independence',
    text: 'Villagers from Jattari joined the uprising; several freedom-movement veterans are honoured on the Heritage Walk trail.',
    image: '/images/timeline/heritage-walk.jpg',
    alt: 'A narrow sandstone lane in Jaisalmer, Rajasthan, shown as a representative historic streetscape.',
    caption: 'A representative historic streetscape, not a photograph of the Jattari uprising.',
    place: 'Historic lane',
    tag: 'Heritage',
    icon: 'heritage',
    watermark: '1857',
  },
  {
    year: '1947',
    title: 'Independence and civic consolidation',
    text: 'Jattari was integrated into independent India\'s Aligarh district, and the municipal board was formally constituted.',
    image: '/images/culture/festivals-3.jpg',
    alt: 'People celebrating Holi in the street, shown as a contemporary illustration of community life in independent India.',
    caption: 'A contemporary Holi gathering, illustrating community life after Independence.',
    place: 'Community life',
    tag: 'Civic',
    icon: 'civic',
    watermark: '1947',
  },
  {
    year: '1971',
    title: 'Postal designation "334"',
    text: 'Jattari received its distinct postal sub-office code 334 under the Aligarh division, a number that became a local identity marker.',
    image: '/images/timeline/postal.jpg',
    alt: 'The India Post headquarters in Mehsana, Gujarat, with its post office signage.',
    caption: 'A working India Post branch in Mehsana, Gujarat.',
    place: 'Post office',
    tag: 'Postal',
    icon: 'postal',
    watermark: '1971',
  },
  {
    year: '1998',
    title: 'Jamia Mosque expansion',
    text: 'The grand mosque was expanded with its present three-dome profile, marking Jattari\'s growing civic stature.',
    image: '/images/timeline/mosque.jpg',
    alt: 'The red sandstone courtyard of Jama Masjid in Delhi, shown as a representative mosque.',
    caption: 'A representative mosque; the event concerns Jattari Jamia Mosque.',
    place: 'Jamia Mosque',
    tag: 'Faith',
    icon: 'faith',
    watermark: '1998',
  },
  {
    year: '2021',
    title: 'Heritage Walk launched',
    text: 'The Heritage Society inaugurated the signed 2 km trail, putting Jattari on regional cultural-tourism maps.',
    image: '/images/places/jattari-old-bazaar.jpg',
    alt: 'An Indian bazaar lane with shoppers and colorful fabric stalls, used as an illustrative heritage-route streetscape.',
    caption: 'A representative bazaar streetscape along a cultural route.',
    place: 'Heritage trail',
    tag: 'Heritage',
    icon: 'heritage',
    watermark: '2021',
  },
  {
    year: '2024',
    title: 'Lake revival completed',
    text: 'The Jattari Lake Revival Programme finished, restoring 40+ migratory bird species and a new public promenade.',
    image: '/images/timeline/lake.jpg',
    alt: 'Migratory birds flying and wading over a wetland at sunrise.',
    caption: 'Wetland habitat restored for migratory birds.',
    place: 'Jattari Lake',
    tag: 'Environment',
    icon: 'environment',
    watermark: '2024',
  },
];
