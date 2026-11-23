export type GalleryCategory =
  | 'Heritage'
  | 'Food'
  | 'Nature'
  | 'Religious'
  | 'Markets'
  | 'Culture';

export type GallerySize = 'hero' | 'tall' | 'wide' | 'square';

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  title: string;
  caption: string;
  image: string;
  alt: string;
  size: GallerySize;
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'jattari-fort-ruins',
    category: 'Heritage',
    title: 'Jattari Fort Ruins',
    caption: 'Weathered stone walls preserve the silhouette of a medieval stronghold.',
    image: '/images/gallery/jattari-fort.jpg',
    alt: 'Weathered stone walls and archways among the Jattari fort ruins.',
    size: 'wide',
  },
  {
    id: 'marigold-fields',
    category: 'Culture',
    title: 'Marigold Fields',
    caption: 'Orange blooms gather color for the season’s ceremonies and celebrations.',
    image: '/images/gallery/marigold-fields.jpg',
    alt: 'Rows of orange marigolds blooming among rural homes and gardens.',
    size: 'wide',
  },
  {
    id: 'chaat-galli',
    category: 'Food',
    title: 'Chaat Galli',
    caption: 'A street-side favorite comes together with crisp toppings and tangy chutneys.',
    image: '/images/gallery/chaat-galli.jpg',
    alt: 'A vendor assembling Indian chaat with fresh toppings and chutneys.',
    size: 'tall',
  },
  {
    id: 'sunday-bazaar',
    category: 'Markets',
    title: 'Sunday Bazaar',
    caption: 'Vendors and shoppers gather around fresh produce under shaded market awnings.',
    image: '/images/gallery/sunday-bazaar-stalls.jpg',
    alt: 'Vendors and shoppers at a shaded Indian vegetable bazaar.',
    size: 'tall',
  },
  {
    id: 'old-quarter-lanes',
    category: 'Heritage',
    title: 'Old Quarter Lanes',
    caption: 'Carved sandstone facades frame the intimate lanes of a historic north Indian quarter.',
    image: '/images/gallery/old-quarter-lanes.jpg',
    alt: 'A narrow sandstone lane lined with carved historic buildings in Jaisalmer.',
    size: 'square',
  },
  {
    id: 'balaji-mandir',
    category: 'Religious',
    title: 'Balaji Mandir',
    caption: 'A stone shrine and open courtyard welcome visitors for daily prayer.',
    image: '/images/gallery/balaji-mandir.jpg',
    alt: 'Visitors at a stone Hanuman shrine and its open temple courtyard.',
    size: 'wide',
  },
  {
    id: 'wetland-sunrise',
    category: 'Nature',
    title: 'Wetland at Sunrise',
    caption: 'Birdlife gathers over the water as the first light reaches the marsh.',
    image: '/images/gallery/wetland-sunrise.jpg',
    alt: 'Migratory birds wading and flying over a wetland in warm sunrise light.',
    size: 'square',
  },
  {
    id: 'jamia-masjid-domes',
    category: 'Religious',
    title: 'Jamia Masjid Domes',
    caption: 'Red sandstone arches and pale domes shape the mosque courtyard.',
    image: '/images/gallery/jamia-masjid-domes.jpg',
    alt: 'Red sandstone mosque courtyard with pale domes and minarets.',
    size: 'square',
  },
  {
    id: 'textile-storefront',
    category: 'Markets',
    title: 'Textile Storefront',
    caption: 'Clothing and everyday essentials line a neighborhood shop.',
    image: '/images/gallery/textile-storefront.jpg',
    alt: 'Clothes and bags displayed on racks inside a neighborhood apparel shop.',
    size: 'tall',
  },
  {
    id: 'provisions-market',
    category: 'Markets',
    title: 'Provisions Market',
    caption: 'Long aisles bring pantry staples and household goods together.',
    image: '/images/gallery/provisions-market.jpg',
    alt: 'Grocery shelves and wide aisles inside a provisions market.',
    size: 'tall',
  },
  {
    id: 'central-mall-atrium',
    category: 'Markets',
    title: 'Central Mall Atrium',
    caption: 'A bright multi-level atrium brings modern shopping under one roof.',
    image: '/images/gallery/central-mall-atrium.jpg',
    alt: 'Shoppers and storefronts across a bright multi-level mall atrium.',
    size: 'tall',
  },
  {
    id: 'bazaar-goldwork',
    category: 'Culture',
    title: 'Bazaar Goldwork',
    caption: 'Finely worked gold-tone jewelry catches the light in a shop display.',
    image: '/images/gallery/bazaar-goldwork.jpg',
    alt: 'Gold-tone hoop earrings arranged on pale stone in a jewelry display.',
    size: 'square',
  },
];
