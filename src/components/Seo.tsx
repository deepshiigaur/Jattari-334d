import { Helmet } from 'react-helmet-async';

interface SeoProps {
  title: string;
  description?: string;
  path?: string;
  image?: string;
}

const SITE = 'Jattari';
const BASE = 'https://jattari.in';

export function Seo({ title, description, path = '/', image }: SeoProps) {
  const fullTitle = `${title} · ${SITE}`;
  const desc =
    description ||
    'Discover the heart of Jattari, a vibrant town in Uttar Pradesh: heritage, markets, projects and community.';
  const url = `${BASE}${path}`;
  const img = image || `${BASE}/images/jattari-fort.jpg`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={img} />
    </Helmet>
  );
}
