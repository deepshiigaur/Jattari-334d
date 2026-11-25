const localImageBySeed: [string, string][] = [
  ['jattari-334d-banner', '/images/gallery/jattari-fort.jpg'],
  ['jattari:334d- banner', '/images/gallery/jattari-fort.jpg'],
  ['explore-banner', '/images/gallery/old-quarter-lanes.jpg'],
  ['contact-banner', '/images/gallery/chaat-galli.jpg'],
  ['sitemap-banner', '/images/gallery/central-mall-atrium.jpg'],
  ['project-smart-road', '/assets/road-jattari.jpg'],
  ['project-solar', '/images/projects/rooftop-solar-india.jpg'],
  ['project-lake-revival', '/images/jattari-lake.jpg'],
  ['project-marigold-coop', '/images/marigold-garden.jpg'],
  ['project-heritage-walk', '/images/timeline/heritage-walk.jpg'],
  ['project-skill-centre', '/images/culture/crafts-1.jpg'],
  ['project-green-bus', '/images/projects/city-bus-india.jpg'],
  ['jattari-fort', '/images/gallery/jattari-fort.jpg'],
  ['balaji-mandir', '/images/gallery/balaji-mandir.jpg'],
  ['jattari-lake', '/images/gallery/wetland-sunrise.jpg'],
  ['chaat-galli', '/images/chaat-galli.jpg'],
  ['jamia-mosque', '/images/gallery/jamia-masjid-domes.jpg'],
  ['marigold-garden', '/images/gallery/marigold-fields.jpg'],
  ['heritage-walk', '/images/timeline/heritage-walk.jpg'],
  ['mela-ground', '/images/places/shivratri-mela.jpg'],
  ['shiv-temple-pond', '/images/places/shiv-temple-pond.jpg'],
  ['weavers-colony', '/images/culture/crafts-1.jpg'],
  ['organic-farms', '/images/places/organic-mustard-farms.jpg'],
  ['ghanta-ghar', '/images/places/ghanta-ghar-market.jpg'],
  ['jattari-banner', '/images/jattari-fort.jpg'],
];

function localImage(seed: string): string {
  const image = localImageBySeed.find(([prefix]) => seed.startsWith(prefix))?.[1];
  if (!image) {
    throw new Error(`No local image configured for seed "${seed}"`);
  }
  return image;
}

function avatarDataUri(seed: string, width: number, height: number): string {
  const initials = seed
    .replace(/^(avatar|team)-/, '')
    .split('-')
    .map((part) => part.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'J';
  const size = Math.min(width, height);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="#0B1F4B"/><circle cx="${width / 2}" cy="${height / 2}" r="${size * 0.4}" fill="#D4AF37"/><text x="50%" y="50%" dy=".35em" text-anchor="middle" font-family="sans-serif" font-size="${size * 0.3}" font-weight="700" fill="#0B1F4B">${initials}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export const img = (seed: string, width = 1200, height = 800): string => {
  void width;
  void height;
  return localImage(seed);
};

export const imgSquare = (seed: string, size = 600): string =>
  avatarDataUri(seed, size, size);

export const portrait = (seed: string, width = 800, height = 1000): string =>
  avatarDataUri(seed, width, height);
