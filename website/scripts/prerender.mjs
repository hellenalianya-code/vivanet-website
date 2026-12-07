// After `vite build` (browser bundle in dist/) and `vite build --ssr` (server bundle in dist-ssr/),
// write one fully rendered HTML file per route, e.g. dist/cctv-surveillance/index.html.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const template = readFileSync(join(dist, 'index.html'), 'utf8');
const { render, ROUTES, COMPANY, SERVICES, serviceBySlug } = await import(pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const SITE_URL = 'https://vivanetsolutions.co.ke';

// Structured data (schema.org JSON-LD) so Google can read the business details:
// the business on every page, plus the service and a breadcrumb on service pages.
const BUSINESS_ID = SITE_URL + '/#business';
const business = {
  '@type': 'LocalBusiness',
  '@id': BUSINESS_ID,
  name: COMPANY.name,
  legalName: 'Vivanet Solutions Ltd',
  url: SITE_URL + '/',
  logo: SITE_URL + '/icon-512.png',
  image: SITE_URL + '/og-image.jpg',
  description:
    'Audiovisual and video conferencing, unified communications, CCTV, event AV rental and custom software for organisations across Kenya.',
  telephone: '+254769404537',
  email: COMPANY.email,
  foundingDate: String(COMPANY.since),
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Madonna House, 3rd Floor, Westlands Road',
    addressLocality: 'Nairobi',
    addressRegion: 'Nairobi',
    addressCountry: 'KE',
  },
  hasMap: COMPANY.map.open,
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '17:00' },
  ],
  areaServed: [{ '@type': 'Country', name: 'Kenya' }, { '@type': 'Place', name: 'East Africa' }],
  sameAs: [COMPANY.instagram],
  makesOffer: SERVICES.map((s) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name: s.name, url: `${SITE_URL}/${s.slug}/` },
  })),
};

const jsonLd = (path, url, meta) => {
  const graph = [business];
  const service = path.startsWith('/__') ? null : serviceBySlug(path.slice(1));
  if (service) {
    graph.push({
      '@type': 'Service',
      '@id': url + '#service',
      name: service.name,
      serviceType: service.name,
      description: meta.description,
      url,
      provider: { '@id': BUSINESS_ID },
      areaServed: { '@type': 'Country', name: 'Kenya' },
    });
  }
  if (path !== '/' && !path.startsWith('/__')) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL + '/' },
        { '@type': 'ListItem', position: 2, name: service ? service.name : 'Contact', item: url },
      ],
    });
  }
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">${json}</script>\n</head>`;
};

const page = (path) => {
  const { html, meta } = render(path);
  const url = SITE_URL + (path === '/' || path.startsWith('/__') ? '/' : path + '/');
  return template
    .replace('</head>', path.startsWith('/__') ? '</head>' : jsonLd(path, url, meta))
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${url}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${url}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(meta.title)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(meta.description)}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(meta.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(meta.description)}">`)
    .replace('<!--app-->', html);
};

for (const path of ROUTES) {
  const file = path === '/' ? join(dist, 'index.html') : join(dist, path.slice(1), 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page(path));
  console.log('pre-rendered', path);
}
writeFileSync(join(dist, '404.html'), page('/__not-found__'));

// sitemap for search engines
const SITE = 'https://vivanetsolutions.co.ke';
const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map((p) => `  <url><loc>${SITE}${p === '/' ? '/' : p + '/'}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`);
console.log('wrote sitemap.xml');
console.log('pre-rendered 404.html');
rmSync(join(root, 'dist-ssr'), { recursive: true, force: true });
