// Genera, despues de `vite build`, un HTML estatico por pagina (con su SEO), mas sitemap.xml,
// robots.txt y 404.html. Se ejecuta con `npm run build`; no hace falta correrlo a mano.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, '.ssr');

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const { pages, contentPages, SITE, UPDATED } = await import(pathToFileURL(path.join(root, 'src/seo/pages.js')).href);
const { phones, email } = await import(pathToFileURL(path.join(root, 'src/contactInfo.js')).href);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;
const url = (p) => SITE + p;
const OG_IMAGE = url('/og-image.png');

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': SITE + '/#organization',
  name: 'Multiwork',
  url: SITE + '/',
  logo: url('/mw-logo.png'),
  email,
  telephone: phones[0].href.replace('tel:', ''),
  areaServed: { '@type': 'Country', name: 'Honduras' },
  // Multiwork es un producto de la agencia: ayuda a Google a relacionar ambos sitios como la misma entidad.
  parentOrganization: { '@type': 'Organization', name: 'Evolution Code & Design', url: 'https://agenciaecode.com/' },
  contactPoint: phones.map((p) => ({ '@type': 'ContactPoint', telephone: p.href.replace('tel:', ''), contactType: 'sales', areaServed: 'HN', availableLanguage: 'es' })),
};
const website = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: 'Multiwork', inLanguage: 'es-HN', publisher: { '@id': SITE + '/#organization' } };

function structured(page) {
  const out = [organization, website];
  if (page.key === 'home') {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'Multiwork',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description: page.description,
      url: SITE + '/',
      inLanguage: 'es-HN',
      areaServed: { '@type': 'Country', name: 'Honduras' },
      publisher: { '@id': SITE + '/#organization' },
    });
  } else if (page.key !== 'notfound') {
    out.push({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': url(page.path) + '#webpage',
      url: url(page.path),
      name: page.title,
      description: page.description,
      inLanguage: 'es-HN',
      dateModified: UPDATED,
      isPartOf: { '@id': SITE + '/#website' },
      about: { '@type': 'SoftwareApplication', name: 'Multiwork', applicationCategory: 'BusinessApplication', operatingSystem: 'Web' },
    });
    out.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE + '/' },
        { '@type': 'ListItem', position: 2, name: page.breadcrumb, item: url(page.path) },
      ],
    });
    if (page.faq?.length) {
      out.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: page.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      });
    }
  }
  return out.map(ld).join('\n    ');
}

function headFor(page) {
  const canonical = url(page.path === '/404.html' ? '/' : page.path);
  const lines = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    page.noindex ? '<meta name="robots" content="noindex, follow" />' : '<meta name="robots" content="index, follow, max-image-preview:large" />',
    '<meta name="theme-color" content="#141a30" />',
  ];
  if (!page.noindex) {
    lines.push(
      `<link rel="canonical" href="${canonical}" />`,
      '<meta property="og:site_name" content="Multiwork" />',
      '<meta property="og:locale" content="es_HN" />',
      `<meta property="og:type" content="website" />`,
      `<meta property="og:title" content="${esc(page.title)}" />`,
      `<meta property="og:description" content="${esc(page.description)}" />`,
      `<meta property="og:url" content="${canonical}" />`,
      `<meta property="og:image" content="${OG_IMAGE}" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      '<meta name="twitter:card" content="summary_large_image" />',
      `<meta name="twitter:title" content="${esc(page.title)}" />`,
      `<meta name="twitter:description" content="${esc(page.description)}" />`,
      `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    );
  }
  if (!page.noindex) lines.push(structured(page));
  return lines.join('\n    ');
}

function build(page) {
  let html = template;
  // Quita lo generico del index.html y lo reemplaza por el SEO propio de la pagina.
  html = html
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(/<meta\s+name="description"[^>]*>\s*/i, '')
    .replace(/<meta\s+property="og:[^>]*>\s*/gi, '');
  html = html.replace('</head>', `    ${headFor(page)}\n  </head>`);
  const body = render(page.key);
  html = html.replace('<div id="root"></div>', `<div id="root" data-page="${page.key}">${body}</div>`);
  if (!html.includes(`data-page="${page.key}"`)) throw new Error('No se pudo inyectar el contenido de ' + page.key);
  return html;
}

function write(rel, content) {
  const file = path.join(dist, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

for (const page of pages) {
  const rel = page.path === '/' ? 'index.html' : page.path === '/404.html' ? '404.html' : path.join(page.path, 'index.html');
  write(rel, build(page));
  console.log('  prerender', page.path);
}

// sitemap.xml
const entries = pages.filter((p) => p.sitemap !== false && !p.noindex);
const priority = (p) => (p.path === '/' ? '1.0' : ['facturacion-electronica', 'facturacion-inventario-contabilidad'].includes(p.key) ? '0.9' : '0.7');
const sitemap =
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  entries
    .map((p) => `  <url>\n    <loc>${url(p.path)}</loc>\n    <lastmod>${UPDATED}</lastmod>\n    <changefreq>${p.path === '/' ? 'weekly' : 'monthly'}</changefreq>\n    <priority>${priority(p)}</priority>\n  </url>`)
    .join('\n') +
  '\n</urlset>\n';
write('sitemap.xml', sitemap);

// robots.txt
write(
  'robots.txt',
  ['User-agent: *', 'Allow: /', 'Disallow: /contact.php', 'Disallow: /leads/', '', `Sitemap: ${SITE}/sitemap.xml`, ''].join('\n'),
);

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`  sitemap.xml con ${entries.length} paginas, robots.txt y 404.html generados`);
if (contentPages.length + 2 !== pages.length) throw new Error('Inconsistencia en la lista de paginas');
