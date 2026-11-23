export interface Stat {
  label: string;
  value: number;
  suffix?: string;
  icon: string; // lucide icon name
}

export const stats: Stat[] = [
  { label: 'Population', value: 42000, suffix: '+', icon: 'Users' },
  { label: 'Active Markets', value: 24, icon: 'Store' },
  { label: 'Heritage Landmarks', value: 18, icon: 'Landmark' },
  { label: 'Featured Projects', value: 7, icon: 'Building2' },
  { label: 'Years of Heritage', value: 700, suffix: '+', icon: 'Scroll' },
];

export const whyJattari: { icon: string; title: string; text: string }[] = [
  {
    icon: 'Landmark',
    title: 'Living Heritage',
    text: 'From 14th-century fort ruins to a signed heritage trail, Jattari\'s past is woven into daily life.',
  },
  {
    icon: 'Store',
    title: 'Thriving Markets',
    text: 'A historic bazaar, modern malls and a Sunday farmers market — commerce for every kind of visit.',
  },
  {
    icon: 'Leaf',
    title: 'Green Revival',
    text: 'A revived wetland, organic farms and a rooftop-solar push are making Jattari cleaner and greener.',
  },
  {
    icon: 'Utensils',
    title: 'Food Capital',
    text: 'Chaat Galli\'s evening feast of golgappa, samosa, kebab and jalebi rivals any town in the region.',
  },
  {
    icon: 'HeartHandshake',
    title: 'Community First',
    text: 'Cooperatives, skill programmes and a volunteer heritage society keep the community at the centre.',
  },
  {
    icon: 'Route',
    title: 'Well Connected',
    text: 'On the Khair–Tappal road, 38 km from Aligarh and 110 km from Delhi — easy by road and rail.',
  },
];
