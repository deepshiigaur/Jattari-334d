export interface CulturePhoto {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
}

export interface CultureStory {
  id: string;
  title: string;
  number: string;
  text: string;
  chips: string[];
  photos: [CulturePhoto, CulturePhoto, CulturePhoto];
}

export const cultureStories: CultureStory[] = [
  {
    id: 'festivals',
    title: 'Festivals',
    number: '01',
    text: 'Shivratri Mela, Eid fairs, Holi and Diwali bring the whole town together in the mela ground and markets.',
    chips: ['Marigold garlands', 'Community fairs', 'Seasonal lights'],
    photos: [
      {
        id: 'marigold-garlands',
        title: 'Marigold garlands',
        caption: 'Fresh marigold garlands for festival gatherings.',
        image: '/images/culture/festivals-1.jpg',
        alt: 'Marigold garlands for a festival',
      },
      {
        id: 'festival-diyas',
        title: 'Festival diyas',
        caption: 'Diyas cast a warm light across seasonal celebrations.',
        image: '/images/culture/festivals-2.jpg',
        alt: 'Lit clay diyas glowing during a festival',
      },
      {
        id: 'holi-celebration',
        title: 'Holi celebration',
        caption: 'A street celebration fills the day with color.',
        image: '/images/culture/festivals-3.jpg',
        alt: 'People celebrating Holi with color in the street',
      },
    ],
  },
  {
    id: 'cuisine',
    title: 'Cuisine',
    number: '02',
    text: 'Chaat galli evenings, jalebi at dawn, and wedding-season kebabs define Jattari\'s food culture.',
    chips: ['Chaat galli', 'Morning jalebi', 'Wedding kebabs'],
    photos: [
      {
        id: 'jalebi-kadhai',
        title: 'Jalebi at dawn',
        caption: 'Fresh jalebi coils cook in a wide kadhai.',
        image: '/images/culture/cuisine-1.jpg',
        alt: 'Jalebi being fried in a large pan',
      },
      {
        id: 'chaat-stall',
        title: 'Chaat stall',
        caption: 'A street-food plate comes together with chutneys and toppings.',
        image: '/images/culture/cuisine-2.jpg',
        alt: 'A vendor preparing Indian chaat with fresh toppings',
      },
      {
        id: 'kebab-grill',
        title: 'Wedding kebabs',
        caption: 'Skewers cook over the charcoal grill.',
        image: '/images/culture/cuisine-3.jpg',
        alt: 'Kebab skewers grilling over charcoal',
      },
    ],
  },
  {
    id: 'crafts',
    title: 'Crafts',
    number: '03',
    text: 'Handloom weavers and terracotta artisans keep centuries-old techniques alive in family workshops.',
    chips: ['Handloom weaving', 'Terracotta', 'Family workshops'],
    photos: [
      {
        id: 'handloom-weaving',
        title: 'Handloom weaving',
        caption: 'Hands guide bright threads through a handloom.',
        image: '/images/culture/crafts-1.jpg',
        alt: 'Hands guiding red thread through a handloom',
      },
      {
        id: 'terracotta-pots',
        title: 'Terracotta',
        caption: 'Handmade clay forms are arranged after firing.',
        image: '/images/culture/crafts-2.jpg',
        alt: 'Terracotta pots and handmade pottery on display',
      },
      {
        id: 'pottery-workshop',
        title: 'Family workshops',
        caption: 'An artisan shapes clay by hand in a pottery workshop.',
        image: '/images/culture/crafts-3.jpg',
        alt: 'An artisan shaping a clay pot in a workshop',
      },
    ],
  },
];
