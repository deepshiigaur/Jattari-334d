import { img } from './images';

export type ProjectStatus = 'Ongoing' | 'Completed' | 'Upcoming';

export interface Project {
  slug: string;
  title: string;
  status: ProjectStatus;
  image: string;
  gallery: string[];
  category: string;
  budget: string;
  startDate: string;
  endDate: string;
  progress: number;
  short: string;
  overview: string;
  highlights: { label: string; value: string }[];
  timeline: { date: string; event: string }[];
  related: string[];
}

export const projects: Project[] = [
  {
    slug: 'smart-road-jattari',
    title: 'Smart Road & Drainage Project',
    status: 'Ongoing',
    image: img('project-smart-road', 1200, 800),
    gallery: [img('project-smart-road-1', 1200, 800), img('project-smart-road-2', 1000, 800), img('project-smart-road-3', 900, 900)],
    category: 'Infrastructure',
    budget: '₹18.6 Crore',
    startDate: 'Jan 2025',
    endDate: 'Dec 2026',
    progress: 62,
    short:
      'Widening and resurfacing 6.4 km of main roads with covered storm drains, LED street lighting and smart traffic signals.',
    overview:
      'The Smart Road & Drainage Project is the largest municipal investment in Jattari\'s history, transforming the Main Market Road and three feeder roads into all-weather corridors. Works include cement-concrete widening, covered RCC drains, underground utility ducting to end repeated digging, 280 LED street lights with motion-dim sensors, and four AI-enabled traffic signals at major chowks. A parallel pedestrian safety audit introduced raised table-top crossings near schools and the Balaji Mandir.',
    highlights: [
      { label: 'Road length', value: '6.4 km' },
      { label: 'LED fixtures', value: '280' },
      { label: 'Smart signals', value: '4 junctions' },
      { label: 'Drain capacity', value: '1.2 m³/s' },
    ],
    timeline: [
      { date: 'Jan 2025', event: 'Foundation stone laid by District Magistrate' },
      { date: 'Mar 2025', event: 'Utility ducting completed on Main Market Road' },
      { date: 'Aug 2025', event: 'Drain construction reached 60% milestone' },
      { date: 'Dec 2025', event: 'LED street lighting pilot switched on' },
      { date: 'Jun 2026', event: 'Final surfacing and signal commissioning' },
    ],
    related: ['jattari-solar-initiative', 'green-bus-stand'],
  },
  {
    slug: 'jattari-solar-initiative',
    title: 'Rooftop Solar Initiative',
    status: 'Ongoing',
    image: img('project-solar', 1200, 800),
    gallery: [img('project-solar-1', 1200, 800), img('project-solar-2', 1000, 800), img('project-solar-3', 900, 900)],
    category: 'Sustainability',
    budget: '₹4.2 Crore',
    startDate: 'Aug 2024',
    endDate: 'Jul 2026',
    progress: 45,
    short:
      'Subsidised rooftop solar for 1,200 homes and 40 commercial buildings, aiming to cut daytime grid demand by 30%.',
    overview:
      'Under the PM Surya Ghar framework, the Jattari Municipal Board is facilitating rooftop solar installations with net-metering across residential and commercial rooftops. A local vendor empanelment ensures quality and after-sales support, and a community awareness drive runs in schools and markets. The initiative targets 3.5 MW of distributed solar capacity, with surplus daytime generation fed back into the grid to offset evening loads.',
    highlights: [
      { label: 'Target homes', value: '1,200' },
      { label: 'Capacity', value: '3.5 MW' },
      { label: 'CO₂ saved / yr', value: '4,900 t' },
      { label: 'Subsidy', value: 'Up to 60%' },
    ],
    timeline: [
      { date: 'Aug 2024', event: 'Empanelment of 6 solar vendors' },
      { date: 'Nov 2024', event: 'First 200 homes commissioned' },
      { date: 'May 2025', event: 'Net-metering approvals streamlined' },
      { date: 'Jul 2026', event: 'Target completion' },
    ],
    related: ['smart-road-jattari', 'lake-revival'],
  },
  {
    slug: 'lake-revival',
    title: 'Jattari Lake Revival Programme',
    status: 'Completed',
    image: img('project-lake-revival', 1200, 800),
    gallery: [img('project-lake-revival-1', 1200, 800), img('project-lake-revival-2', 1000, 800), img('project-lake-revival-3', 900, 900)],
    category: 'Environment',
    budget: '₹2.1 Crore',
    startDate: 'Feb 2023',
    endDate: 'Nov 2024',
    progress: 100,
    short:
      'Desilting, wetland planting and a 2.1 km promenade that restored the town\'s ecological and recreational heart.',
    overview:
      'The Lake Revival Programme reversed years of encroachment and siltation at Jattari Lake. Works included mechanical desilting, treatment of three inlet drains with bio-remediation beds, planting 8,000 native wetland species, and constructing a 2.1 km stone-paved promenade with a bird-watching tower. The revived wetland now hosts over 40 migratory bird species each winter and recharges groundwater for 200 hectares of farmland.',
    highlights: [
      { label: 'Desilted volume', value: '42,000 m³' },
      { label: 'Promenade', value: '2.1 km' },
      { label: 'Bird species', value: '40+' },
      { label: 'Trees planted', value: '8,000' },
    ],
    timeline: [
      { date: 'Feb 2023', event: 'Encroachment removal and survey' },
      { date: 'Sep 2023', event: 'Desilting completed' },
      { date: 'Apr 2024', event: 'Wetland planting drive' },
      { date: 'Nov 2024', event: 'Promenade inaugurated' },
    ],
    related: ['marigold-cooperative', 'green-bus-stand'],
  },
  {
    slug: 'marigold-cooperative',
    title: 'Marigold Growers Cooperative',
    status: 'Completed',
    image: img('project-marigold-coop', 1200, 800),
    gallery: [img('project-marigold-coop-1', 1200, 800), img('project-marigold-coop-2', 1000, 800), img('project-marigold-coop-3', 900, 900)],
    category: 'Livelihoods',
    budget: '₹0.8 Crore',
    startDate: 'Jun 2022',
    endDate: 'Mar 2024',
    progress: 100,
    short:
      'A farmer-owned cooperative that tripled incomes by cutting out middlemen and supplying garlands region-wide.',
    overview:
      'The Marigold Growers Cooperative brought 30 flower-farming families under a single brand with shared cold-storage, a collective auction system and direct supply contracts with temples in Aligarh and Mathura. By eliminating layers of intermediaries, member incomes rose by an average of 180%. The cooperative now runs an annual Phool Mela and trains neighbouring villages in marigold cultivation.',
    highlights: [
      { label: 'Member families', value: '30' },
      { label: 'Income rise', value: '+180%' },
      { label: 'Supply contracts', value: '14 temples' },
      { label: 'Annual revenue', value: '₹1.4 Cr' },
    ],
    timeline: [
      { date: 'Jun 2022', event: 'Cooperative registered' },
      { date: 'Jan 2023', event: 'First collective auction held' },
      { date: 'Sep 2023', event: 'Cold storage commissioned' },
      { date: 'Mar 2024', event: 'Phool Mela launched' },
    ],
    related: ['lake-revival', 'heritage-walk-project'],
  },
  {
    slug: 'heritage-walk-project',
    title: 'Heritage Walk & Signage Project',
    status: 'Completed',
    image: img('project-heritage-walk', 1200, 800),
    gallery: [img('project-heritage-walk-1', 1200, 800), img('project-heritage-walk-2', 1000, 800), img('project-heritage-walk-3', 900, 900)],
    category: 'Tourism',
    budget: '₹0.6 Crore',
    startDate: 'Oct 2020',
    endDate: 'Dec 2021',
    progress: 100,
    short:
      'A signed 2 km heritage trail and weekend guided walks that put Jattari\'s old quarters on the cultural map.',
    overview:
      'This project mapped and marked 18 heritage points along a 2 km loop through Jattari\'s oldest quarters. Bilingual QR-coded plaques tell each site\'s story, while trained local youth lead weekend guided walks. A companion mobile guide and printed map are distributed free at the bus stand and Balaji Mandir. The initiative has boosted footfall for nearby shopkeepers and spawned a small homestay network.',
    highlights: [
      { label: 'Heritage points', value: '18' },
      { label: 'Trail length', value: '2 km' },
      { label: 'Trained guides', value: '12' },
      { label: 'Walks / year', value: '200+' },
    ],
    timeline: [
      { date: 'Oct 2020', event: 'Heritage survey completed' },
      { date: 'Mar 2021', event: 'Signage fabricated and installed' },
      { date: 'Aug 2021', event: 'First guided walk launched' },
      { date: 'Dec 2021', event: 'Mobile guide published' },
    ],
    related: ['marigold-cooperative', 'skill-centre'],
  },
  {
    slug: 'skill-centre',
    title: 'Community Skill Development Centre',
    status: 'Upcoming',
    image: img('project-skill-centre', 1200, 800),
    gallery: [img('project-skill-centre-1', 1200, 800), img('project-skill-centre-2', 1000, 800), img('project-skill-centre-3', 900, 900)],
    category: 'Education',
    budget: '₹3.5 Crore',
    startDate: 'Apr 2026',
    endDate: 'Mar 2028',
    progress: 8,
    short:
      'A 300-seat centre offering certified vocational courses in IT, tailoring, electrician trades and hospitality.',
    overview:
      'Planned on municipal land near the Mela Ground, the Skill Development Centre will offer NSDC-aligned courses to 300 students per batch. Disciplines include IT-ITeS, industrial tailoring, electrician trades, retail and hospitality, with placement tie-ups with employers in NCR and Aligarh. The centre will also host an incubation cell for local craft and agri startups, and a creche so women trainees can attend uninterrupted.',
    highlights: [
      { label: 'Seats / batch', value: '300' },
      { label: 'Courses', value: '6 trades' },
      { label: 'Placement tie-ups', value: '22' },
      { label: 'Incubation cells', value: '4' },
    ],
    timeline: [
      { date: 'Oct 2025', event: 'Architectural design approved' },
      { date: 'Apr 2026', event: 'Construction tender floated' },
      { date: 'Dec 2027', event: 'Building handover expected' },
      { date: 'Mar 2028', event: 'First batch begins' },
    ],
    related: ['green-bus-stand', 'smart-road-jattari'],
  },
  {
    slug: 'green-bus-stand',
    title: 'Green Bus Stand & EV Charging Hub',
    status: 'Upcoming',
    image: img('project-green-bus', 1200, 800),
    gallery: [img('project-green-bus-1', 1200, 800), img('project-green-bus-2', 1000, 800), img('project-green-bus-3', 900, 900)],
    category: 'Transport',
    budget: '₹5.4 Crore',
    startDate: 'Jan 2026',
    endDate: 'Dec 2027',
    progress: 12,
    short:
      'Replacing the aging bus stand with a solar-roofed terminal, e-bus charging bays and a public plaza.',
    overview:
      'The Green Bus Stand will rebuild Jattari\'s 40-year-old bus terminal into a modern, solar-powered hub with 14 bays, six of them reserved for future electric buses. A 120 kW rooftop solar array, rainwater harvesting, digital passenger information displays, clean toilets and a shaded public plaza with street-food kiosks are part of the design. The project ties into the regional EV bus rollout planned for 2027.',
    highlights: [
      { label: 'Bays', value: '14' },
      { label: 'EV bays', value: '6' },
      { label: 'Solar rooftop', value: '120 kW' },
      { label: 'Daily riders', value: '9,000' },
    ],
    timeline: [
      { date: 'Jan 2026', event: 'Site handover and demolition' },
      { date: 'Sep 2026', event: 'Civil works 50% complete' },
      { date: 'Jun 2027', event: 'Solar and EV chargers installed' },
      { date: 'Dec 2027', event: 'Terminal operational' },
    ],
    related: ['smart-road-jattari', 'skill-centre'],
  },
];

export const projectStatuses: (ProjectStatus | 'All')[] = [
  'All',
  'Ongoing',
  'Completed',
  'Upcoming',
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
