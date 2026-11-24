import { jewarCorridorPlaces } from './places';

export type MarketType = 'Market' | 'Mall' | 'Supermarket' | 'Airport' | 'Film City';
export type MarketTab = 'All' | 'Market' | 'Mall' | 'Supermarket' | 'Jewar corridor';

export interface Market {
  slug: string;
  name: string;
  type: MarketType;
  image: string;
  gallery: string[];
  distanceKm?: number;
  rating?: number;
  address: string;
  hours: string;
  status?: 'open' | 'upcoming';
  distanceApprox?: boolean;
  distanceFromAirportKm?: number;
  lastChecked?: string;
  note?: string;
  officialWebsite?: string;
  imageAlt?: string;
  isJewarCorridor?: boolean;
  openDays?: string[];
  tags: string[];
  phone?: string;
  description: string;
  facilities: string[];
  mapsQuery: string;
}

const existingMarkets: Market[] = [
  {
    slug: 'jattari-old-bazaar',
    name: 'Jattari Old Bazaar',
    type: 'Market',
    image: '/images/places/jattari-old-bazaar.jpg',
    imageAlt: 'Indian bazaar lane with colorful textiles, shopkeepers and market goods.',
    gallery: [],
    distanceKm: 0.5,
    rating: 4.5,
    address: 'Main Market Road, Jattari, Aligarh 202137',
    hours: '8:00 AM – 9:00 PM',
    tags: ['Vegetables', 'Textiles', 'Utensils', 'Spices'],
    phone: '+91 98765 11234',
    description:
      'The oldest trading hub of Jattari, a maze of narrow lanes where generations of merchants sell fresh produce, brass utensils, handloom textiles and bulk spices. Morning vegetable auctions begin at 6 AM, while the textile quarter bustles through the evening. Bargaining is expected and part of the charm.',
    facilities: ['Street parking', 'Public toilets', 'ATM', 'Hand-wash stations'],
    mapsQuery: 'Jattari Old Bazaar, Aligarh',
  },
  {
    slug: 'ghanta-ghar-market',
    name: 'Ghanta Ghar Market',
    type: 'Market',
    image: '/images/places/ghanta-ghar-market.jpg',
    imageAlt: 'A historic Indian clock tower above the surrounding market.',
    gallery: [],
    distanceKm: 0.8,
    rating: 4.3,
    address: 'Ghanta Ghar Chowk, Jattari, Aligarh 202137',
    hours: '9:00 AM – 10:00 PM',
    tags: ['Electronics', 'Mobile', 'Footwear', 'Sweets'],
    phone: '+91 98765 22345',
    description:
      'Clustered around the heritage clock tower, this market specialises in mobile accessories, electronics repair, branded footwear and renowned local sweet shops. The evening sweet-stall circuit — peda, gulab jamun and gajak — is a local ritual.',
    facilities: ['Two-wheeler parking', 'Free Wi-Fi zone', 'First-aid post'],
    mapsQuery: 'Ghanta Ghar Chowk, Jattari',
  },
  {
    slug: 'patanjali-arogya-kendra',
    name: 'Patanjali Arogya Kendra',
    type: 'Supermarket',
    image: '/images/places/patanjali-hub-storefront.png',
    imageAlt: 'Illustrative Patanjali Hub storefront; not a verified photo of the Jattari outlet.',
    gallery: [],
    openDays: ['Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    address: 'Ground Floor, Usarah Road, Jattari, Aligarh 202137',
    hours: 'Tuesday-Sunday, 9:00 AM-9:00 PM (confirm current hours).',
    tags: ['Ayurvedic medicine', 'Personal care', 'Natural healthcare', 'Natural food'],
    phone: '+91 97614 27569',
    description:
      'The official Patanjali store locator lists this grocery outlet on Usarah Road, with natural personal care, Ayurvedic medicine, healthcare and food products. Call ahead or check the listing for current hours and product availability. The supplied storefront image is illustrative, not a verified photo of this outlet.',
    facilities: [],
    mapsQuery: 'Patanjali Arogya Kendra, Ground Floor, Usarah Road, Jattari, Aligarh 202137',
    officialWebsite:
      'https://patanjalistores.patanjaliayurved.org/patanjali-arogya-kendra-grocery-stores-jattari-aligarh-268499/Home?utm_source=locator&utm_medium=googleplaces',
  },
  {
    slug: 'tappal-road-vegetable-mandi',
    name: 'Tappal Road Vegetable Mandi',
    type: 'Market',
    image: '/images/places/tappal-road-mandi.jpg',
    imageAlt: 'Vegetable sacks and produce being sorted at a wholesale market stall.',
    gallery: [],
    distanceKm: 1.6,
    rating: 4.1,
    address: 'Tappal Road, Jattari, Aligarh 202137',
    hours: '4:00 AM – 11:00 AM (wholesale), 4 PM – 8 PM (retail)',
    tags: ['Wholesale', 'Vegetables', 'Fruits', 'Grains'],
    phone: '+91 98765 33456',
    description:
      'The wholesale mandi supplies produce to dozens of villages. Farmers arrive before dawn with tractor-trolleys; by 8 AM auctions wind down and retail shoppers fill in for fresh picks at mandi rates. Best for bulk buyers and restaurateurs.',
    facilities: ['Truck parking', 'Cold storage', 'Weighbridge', 'Canteen'],
    mapsQuery: 'Tappal Road Mandi, Jattari',
  },
  {
    slug: 'jattari-central-mall',
    name: 'Jattari Central Mall',
    type: 'Mall',
    image: '/images/places/jattari-central-mall.jpg',
    imageAlt: 'A modern shopping mall atrium with escalators and a glass ceiling.',
    gallery: [],
    distanceKm: 1.2,
    rating: 4.4,
    address: 'Khair Road, Jattari, Aligarh 202137',
    hours: '10:00 AM – 10:00 PM',
    tags: ['Fashion', 'Multiplex', 'Food Court', 'Brands'],
    phone: '+91 98765 44567',
    description:
      'Jattari\'s first modern mall — three floors of national-brand fashion, a four-screen multiplex, a food court spanning North Indian to Continental cuisine, and a rooftop children\'s play zone. Fully air-conditioned with escalators and basement parking for 300 cars.',
    facilities: ['Basement parking (300 cars)', 'Escalators', 'Multiplex', 'Food court', 'ATMs', 'Wheelchair access'],
    mapsQuery: 'Jattari Central Mall, Khair Road',
  },
  {
    slug: 'royal-square-mall',
    name: 'Royal Square Mall',
    type: 'Mall',
    image: '/images/places/royal-square-mall.jpg',
    imageAlt: 'A mall food court with restaurant counters and dining tables.',
    gallery: [],
    distanceKm: 2.4,
    rating: 4.2,
    address: 'Sikandra Rao Road, Jattari, Aligarh 202137',
    hours: '10:30 AM – 9:30 PM',
    tags: ['Shopping', 'Hypermarket', 'Gaming', 'Cafés'],
    phone: '+91 98765 55678',
    description:
      'A newer mixed-use mall with a large hypermarket anchor, an indoor gaming arcade, a trampoline park and a row of boutique cafés. Popular with families on weekends; the food terrace overlooks a landscaped courtyard with live music on Saturdays.',
    facilities: ['Open parking', 'Gaming arcade', 'Trampoline park', 'Baby care room', 'EV charging'],
    mapsQuery: 'Royal Square Mall, Jattari',
  },
  {
    slug: 'khair-gold-mall',
    name: 'Khair Gold Mall',
    type: 'Mall',
    image: '/images/places/khair-gold-mall.jpg',
    imageAlt: 'Ornate gold bridal necklaces displayed on a velvet bust.',
    gallery: [],
    distanceKm: 5.1,
    rating: 4.0,
    address: 'Khair, Aligarh 202138',
    hours: '10:00 AM – 9:00 PM',
    tags: ['Jewellery', 'Wedding', 'Apparel', 'Beauty'],
    phone: '+91 98765 66789',
    description:
      'A short drive to neighbouring Khair, this mall is the region\'s destination for bridal jewellery and wedding apparel. Anchored by a heritage jeweller, it also houses boutiques, a beauty lounge and a mehndi-art studio catering to wedding parties.',
    facilities: ['Valet parking', 'Jewellery vault', 'Bridal lounge', 'Café'],
    mapsQuery: 'Khair Gold Mall, Aligarh',
  },
  {
    slug: 'big-bazar-supermarket',
    name: 'Jattari Big Bazaar Supermarket',
    type: 'Supermarket',
    image: '/images/places/jattari-big-bazaar.jpg',
    imageAlt: 'A supermarket aisle with a shopping trolley and grocery shelves.',
    gallery: [],
    distanceKm: 1.0,
    rating: 4.3,
    address: 'Main Market Road, Jattari, Aligarh 202137',
    hours: '8:00 AM – 10:00 PM',
    tags: ['Groceries', 'Household', 'Dairy', 'Bakery'],
    phone: '+91 98765 77890',
    description:
      'A full-service supermarket with wide aisles, trolleys and a fresh bakery. Stocks packaged groceries, dairy, frozen foods, household cleaning supplies and a small organic section. Home delivery within Jattari is free for orders above ₹500.',
    facilities: ['Trolleys', 'Home delivery', 'Loyalty card', 'Card payment', 'Cold storage'],
    mapsQuery: 'Big Bazaar Supermarket, Jattari',
  },
  {
    slug: 'freshmart-supermarket',
    name: 'FreshMart Supermarket',
    type: 'Supermarket',
    image: '/images/places/freshmart-supermarket.jpg',
    imageAlt: 'A supermarket aisle lined with shelves of packaged groceries.',
    gallery: [],
    distanceKm: 1.9,
    rating: 4.1,
    address: 'Tappal Road, Jattari, Aligarh 202137',
    hours: '7:30 AM – 10:30 PM',
    tags: ['Groceries', 'Fresh Produce', 'Butcher', 'Pharmacy'],
    phone: '+91 98765 88901',
    description:
      'Known for its fresh produce section sourced directly from the Tappal Road mandi each morning, plus an in-store pharmacy and a halal butcher counter. Popular for weekly household stocking and quick pharmacy refills.',
    facilities: ['In-store pharmacy', 'Butcher counter', 'Free parking', 'WhatsApp delivery'],
    mapsQuery: 'FreshMart Supermarket, Jattari',
  },
  {
    slug: 'vijay-laxmi-supermarket',
    name: 'Vijay Laxmi Supermarket',
    type: 'Supermarket',
    image: '/images/places/vijay-laxmi-supermarket.jpg',
    imageAlt: 'An Indian grocery shop with shelves of colorful packaged goods.',
    gallery: [],
    distanceKm: 0.7,
    rating: 4.0,
    address: 'Ghanta Ghar, Jattari, Aligarh 202137',
    hours: '8:00 AM – 9:30 PM',
    tags: ['Groceries', 'Stationery', 'Festival Supplies', 'Puja Items'],
    phone: '+91 98765 99012',
    description:
      'A long-standing family supermarket near Ghanta Ghar known for its exhaustive puja and festival supplies section — from diyas and rangoli to bulk dry fruits for Diwali. Also stocks stationery and school supplies, making it a one-stop for families.',
    facilities: ['Two-wheeler parking', 'Card payment', 'Festival bulk orders', 'Home delivery'],
    mapsQuery: 'Vijay Laxmi Supermarket, Jattari',
  },
  {
    slug: 'sunday-farmers-market',
    name: 'Sunday Farmers Market',
    type: 'Market',
    image: '/images/places/sunday-farmers-market.jpg',
    imageAlt: 'Open-air farmers market stalls beneath large shade trees.',
    gallery: [],
    distanceKm: 1.4,
    rating: 4.6,
    address: 'Mela Ground, Tappal Road, Jattari',
    hours: 'Sundays only · 6:00 AM – 12:00 PM',
    tags: ['Organic', 'Farm-fresh', 'Handicrafts', 'Live music'],
    phone: '+91 98765 10123',
    description:
      'A weekly open-air market where organic farmers, beekeepers and handicraft artisans from 20+ villages gather. Expect farm-fresh vegetables, raw honey, hand-pressed oils, terracotta and live folk music. A morning chai stall under the banyan tree is the social anchor.',
    facilities: ['Open air', 'Cycle parking', 'Compost drop-off', 'Live music'],
    mapsQuery: 'Sunday Farmers Market, Jattari Mela Ground',
  },
];

export const markets: Market[] = [
  ...existingMarkets,
  ...jewarCorridorPlaces.map((place): Market => ({
    slug: place.slug,
    name: place.name,
    type: place.type,
    image: place.image,
    imageAlt: place.imageAlt,
    gallery: [],
    distanceKm: place.distanceKm,
    distanceApprox: place.distanceApprox,
    distanceFromAirportKm: place.distanceFromAirportKm,
    status: place.status,
    lastChecked: place.lastChecked,
    address: place.address,
    hours: place.hours,
    tags: place.tags,
    phone: place.phone,
    description: place.description,
    note: place.note,
    officialWebsite: place.officialWebsite,
    facilities: [],
    mapsQuery: place.mapsQuery,
    isJewarCorridor: true,
  })),
];

export const marketTabs: MarketTab[] = ['All', 'Market', 'Mall', 'Supermarket', 'Jewar corridor'];

export const getMarket = (slug: string) => markets.find((m) => m.slug === slug);

export type MarketAvailabilityKind = 'open' | 'closed' | 'sundays' | 'upcoming';

export interface MarketAvailability {
  kind: MarketAvailabilityKind;
  label: string;
  isOpenNow: boolean;
}

function toMinutes(value: string) {
  const match = value.match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i);
  if (!match) return null;
  let hours = Number(match[1]) % 12;
  if (match[3].toUpperCase() === 'PM') hours += 12;
  return hours * 60 + Number(match[2] ?? 0);
}

export function getMarketAvailability(market: Market, now = new Date()): MarketAvailability {
  if (market.status === 'upcoming') {
    return { kind: 'upcoming', label: 'Upcoming', isOpenNow: false };
  }
  if (market.status === 'open') {
    return { kind: 'open', label: 'Open', isOpenNow: true };
  }

  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now);
  const weekday = parts.find((part) => part.type === 'weekday')?.value;
  const hour = Number(parts.find((part) => part.type === 'hour')?.value);
  const minute = Number(parts.find((part) => part.type === 'minute')?.value);
  if (market.openDays && !market.openDays.includes(weekday ?? '')) {
    return { kind: 'closed', label: 'Closed', isOpenNow: false };
  }
  const currentMinutes = hour * 60 + minute;
  const sundayOnly = /^Sundays only/i.test(market.hours);
  const intervals = [...market.hours.matchAll(/(\d{1,2}(?::\d{2})?\s*[AP]M)\s*[–-]\s*(\d{1,2}(?::\d{2})?\s*[AP]M)/gi)]
    .map((match) => ({ start: toMinutes(match[1]), end: toMinutes(match[2]) }))
    .filter((interval): interval is { start: number; end: number } =>
      interval.start !== null && interval.end !== null
    );
  const withinHours = intervals.some(({ start, end }) => currentMinutes >= start && currentMinutes < end);

  if (sundayOnly) {
    return {
      kind: 'sundays',
      label: 'Sundays only',
      isOpenNow: weekday === 'Sun' && withinHours,
    };
  }
  return withinHours
    ? { kind: 'open', label: 'Open now', isOpenNow: true }
    : { kind: 'closed', label: 'Closed', isOpenNow: false };
}
