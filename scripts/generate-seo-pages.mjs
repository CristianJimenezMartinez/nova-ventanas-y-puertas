import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import ts from 'typescript';

const DIST_DIR = path.resolve('dist/nova-ventanas-y-puertas/browser');
const INDEX_PATH = path.join(DIST_DIR, 'index.html');
const BASE_URL = 'https://novaventanasypuertas.com';
const BUSINESS_ID = `${BASE_URL}/#business`;

if (!fs.existsSync(INDEX_PATH)) {
  console.error('❌ No se encontró dist/nova-ventanas-y-puertas/browser/index.html');
  process.exit(1);
}

const rawIndexHtml = fs.readFileSync(INDEX_PATH, 'utf8');

const escapeHtml = str =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const WEBSITE_ID = `${BASE_URL}/#website`;
const AREA_SERVED_GRAPH = [
  { '@type': 'AdministrativeArea', name: 'Región de Murcia' },
  { '@type': 'AdministrativeArea', name: 'Alicante' },
  { '@type': 'AdministrativeArea', name: 'Almería' },
  { '@type': 'AdministrativeArea', name: 'Albacete' },
  { '@type': 'Country', name: 'España' }
];

// 1. Generar portal.html y 404.html (sin canonical hacia "/", sin JSON-LD de portada y con noindex estricto)
const stripJsonLd = html =>
  html.replace(/<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>\s*/g, '');

const portalHtml = stripJsonLd(rawIndexHtml)
  .replace(/<title>[\s\S]*?<\/title>/, '<title>NOVA Portal Profesional | Gestión Interna Grupo Soto</title>')
  .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="Acceso privado al Portal Profesional CRM de NOVA Ventanas &amp; Puertas (Grupo Soto).">')
  .replace(/<link rel="canonical"[^>]*>\s*/g, '')
  .replace(/<meta name="robots"[^>]*>/g, '<meta name="robots" content="noindex, nofollow, noarchive, nosnippet">')
  .replace(/<meta name="googlebot"[^>]*>/g, '<meta name="googlebot" content="noindex, nofollow, noarchive, nosnippet">')
  .replace(/<meta name="bingbot"[^>]*>/g, '<meta name="bingbot" content="noindex, nofollow, noarchive, nosnippet">');

fs.writeFileSync(path.join(DIST_DIR, 'portal.html'), portalHtml, 'utf8');
console.log('✅ Generado portal.html (noindex, nofollow, sin canonical ni JSON-LD)');

const notFoundHtml = portalHtml
  .replace(/<title>[\s\S]*?<\/title>/, '<title>Página no encontrada (404) | NOVA Ventanas y Puertas</title>')
  .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="La página solicitada no existe en NOVA Ventanas &amp; Puertas.">');
fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf8');
console.log('✅ Generado 404.html (HTTP 404 real sin Soft-404, sin canonical ni JSON-LD)');

// 2. Transpilar fuente única TypeScript (src/app/core/services/*)
const SERVICES_DIR = path.resolve('src/app/core/services');
const TMP_DIR = path.resolve('node_modules/.cache/seo-data');
fs.mkdirSync(TMP_DIR, { recursive: true });

const DATA_MODULES = [
  'seo-pages.data',
  'seo-catalog-pages.data',
  'seo-local-content.data',
  'nova-catalog-extended.data',
  'nova-catalog-specs.data',
  'nova-catalog.data'
];

for (const file of DATA_MODULES) {
  const source = fs.readFileSync(path.join(SERVICES_DIR, `${file}.ts`), 'utf8');
  const js = ts
    .transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 }
    })
    .outputText
    .replace(/from '\.\/seo-pages\.data'/g, "from './seo-pages.data.mjs'")
    .replace(/from '\.\/seo-catalog-pages\.data'/g, "from './seo-catalog-pages.data.mjs'")
    .replace(/from '\.\/nova-catalog-extended\.data'/g, "from './nova-catalog-extended.data.mjs'")
    .replace(/from '\.\/nova-catalog-specs\.data'/g, "from './nova-catalog-specs.data.mjs'");
  fs.writeFileSync(path.join(TMP_DIR, `${file}.mjs`), js, 'utf8');
}

const { getEnrichedLandingPages } = await import(
  pathToFileURL(path.join(TMP_DIR, 'seo-local-content.data.mjs')).href
);
const {
  NOVA_TECHNICAL_SERIES_DATA,
  NOVA_PVC_COMPARISON_DATA,
  NOVA_GLAZING_SPECS_DATA,
  NOVA_TECHNICAL_FAQS_DATA
} = await import(pathToFileURL(path.join(TMP_DIR, 'nova-catalog.data.mjs')).href);

const ALL_LANDINGS = getEnrichedLandingPages();

const navLinksHtml = [
  `<a href="${BASE_URL}/">Inicio</a>`,
  `<a href="${BASE_URL}/catalogo">Catálogo Completo NOVA (18 Sistemas)</a>`,
  `<a href="${BASE_URL}/profesionales-b2b">Empresas y Profesionales B2B</a>`,
  ...ALL_LANDINGS.filter(p => p.slug !== 'profesionales-b2b').map(
    p => `<a href="${BASE_URL}/${p.slug}">${escapeHtml(p.h1)}</a>`
  )
].join(' · ');

const wrapShell = innerHtml =>
  `<div style="background:#0D0D0D;color:#F4F0E9;font-family:Inter,sans-serif;max-width:1180px;margin:0 auto;padding:24px;">` +
  `<header><nav aria-label="Navegación NOVA">${navLinksHtml}</nav></header>` +
  `<main>${innerHtml}</main>` +
  `<footer><p>NOVA Ventanas &amp; Puertas · GRUPO SOTO EMPRESARIAL SL · Polígono Industrial La Serreta, 30500 Molina de Segura (Murcia) · Tel. +34 613 75 42 71 · nova@gruposoto.es</p></footer>` +
  `</div>`;

const applyHeadMeta = (html, { title, description, canonicalUrl, imageUrl, jsonLd }) => {
  let out = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${escapeHtml(description)}">`)
    .replace(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${canonicalUrl}">`)
    .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${escapeHtml(title)}">`)
    .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${escapeHtml(description)}">`)
    .replace(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${canonicalUrl}">`)
    .replace(/<meta property="og:image"[^>]*>/, `<meta property="og:image" content="${imageUrl}">`)
    .replace(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${escapeHtml(title)}">`)
    .replace(/<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${escapeHtml(description)}">`)
    .replace(/<meta name="twitter:image"[^>]*>/, `<meta name="twitter:image" content="${imageUrl}">`);

  if (jsonLd) {
    // Strip Home FAQPage JSON-LD from inner pages so each route owns a single clean FAQPage
    out = out.replace(/<script type="application\/ld\+json" id="home-faq-jsonld">[\s\S]*?<\/script>\s*/g, '');
    out = out.replace('</head>', `  <script type="application/ld+json" id="nova-prerender-jsonld">${JSON.stringify(jsonLd)}</script>\n</head>`);
  }
  return out;
};

// 3. Enriquecer portada index.html con contenido semántico first-byte (sin bloquear Angular CSR)
const homeFaqsHtml = NOVA_TECHNICAL_FAQS_DATA.map(
  f => `<details open><summary>${escapeHtml(f.question)}</summary><p>${escapeHtml(f.answer)}</p></details>`
).join('');
const homeSeriesHtml = NOVA_TECHNICAL_SERIES_DATA.map(
  s => `<li><strong>${escapeHtml(s.name)}</strong> (${escapeHtml(s.depthMm)} · ${escapeHtml(s.uwValue)}): ${escapeHtml(s.summary)}</li>`
).join('');
const enrichedIndexHtml = rawIndexHtml.replace(
  /<app-root>[\s\S]*?<\/app-root>/,
  `<app-root>${wrapShell(
    `<h1>NOVA Ventanas, Puertas y Cerramientos de Diseño Arquitectónico en Murcia, Alicante y España</h1>` +
      `<p>Fabricación, suministro B2B e instalación UNE 85219 de 18 sistemas propios: ventanas PVC Clase A (Revolution 82, Elite Plus 70, Lux 70, Protec 72), aluminio RPT hoja oculta, muros cortina CW 50, jardines de invierno, correderas elevables hasta 600 kg, plegables Invisifold, puertas pivotantes/acorazadas RC3, puertas HPL, Lampre y técnicas PVC, cortinas de cristal y mallorquinas Skuro.</p>` +
      `<section><h2>Catálogo de 18 Sistemas Técnicos NOVA</h2><ul>${homeSeriesHtml}</ul></section>` +
      `<section><h2>Preguntas Frecuentes Técnicas NOVA</h2>${homeFaqsHtml}</section>`
  )}</app-root>`
);
fs.writeFileSync(INDEX_PATH, enrichedIndexHtml, 'utf8');
console.log('✅ Enriquecido index.html con HTML semántico first-byte (18 sistemas + 7 FAQs visibles)');

// 4. Pre-renderizar /catalogo -> catalogo.html
const catalogTitle = 'Catálogo Técnico NOVA | 18 Sistemas PVC, Aluminio, Puertas y B2B';
const catalogDesc =
  'Explora los 18 sistemas NOVA: 4 series PVC (70–82 mm), aluminio RPT, muros cortina, elevables 600 kg, Invisifold, puertas RC3/HPL/técnicas y Skuro.';
const catalogCanonical = `${BASE_URL}/catalogo`;
const pvcTableHtml =
  `<table><thead><tr><th>Serie</th><th>Cámaras</th><th>Profundidad</th><th>Juntas</th><th>Triple Vidrio</th><th>Uf</th><th>Clase</th></tr></thead><tbody>` +
  NOVA_PVC_COMPARISON_DATA.map(
    r =>
      `<tr><td>${escapeHtml(r.model)}</td><td>${escapeHtml(r.chambers)}</td><td>${escapeHtml(r.depthMm)}</td><td>${escapeHtml(r.seals)}</td><td>${escapeHtml(r.glazingMm)}</td><td>${escapeHtml(r.ufValue)}</td><td>${escapeHtml(r.energyClass)}</td></tr>`
  ).join('') +
  `</tbody></table>`;
const glazingListHtml = NOVA_GLAZING_SPECS_DATA.map(
  g => `<li><strong>${escapeHtml(g.title)} (${escapeHtml(g.ugValue)})</strong>: ${escapeHtml(g.composition)} — ${escapeHtml(g.application)}</li>`
).join('');

const catalogJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'NOVA Ventanas y Puertas', item: `${BASE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Catálogo Técnico Completo', item: catalogCanonical }
      ]
    },
    {
      '@type': 'CollectionPage',
      '@id': `${catalogCanonical}#webpage`,
      url: catalogCanonical,
      name: catalogTitle,
      description: catalogDesc,
      inLanguage: 'es-ES',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': BUSINESS_ID },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.cat-hero__title', '.nova-direct-answer']
      },
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: NOVA_TECHNICAL_SERIES_DATA.length,
        itemListElement: NOVA_TECHNICAL_SERIES_DATA.map((s, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'Service',
            name: s.name,
            description: s.summary,
            url: s.landingSlug ? `${BASE_URL}${s.landingSlug}` : catalogCanonical,
            provider: { '@id': BUSINESS_ID }
          }
        }))
      }
    },
    {
      '@type': 'FAQPage',
      mainEntity: NOVA_TECHNICAL_FAQS_DATA.map(f => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer }
      }))
    }
  ]
};

const catalogHtml = applyHeadMeta(rawIndexHtml, {
  title: catalogTitle,
  description: catalogDesc,
  canonicalUrl: catalogCanonical,
  imageUrl: `${BASE_URL}/assets/images/hero-architecture.jpg`,
  jsonLd: catalogJsonLd
}).replace(
  /<app-root>[\s\S]*?<\/app-root>/,
  `<app-root>${wrapShell(
    `<h1 class="cat-hero__title">Catálogo Técnico Completo de Ventanas, Puertas, Portales y Cerramientos NOVA</h1>` +
      `<div class="nova-direct-answer"><p>${escapeHtml(catalogDesc)}</p></div>` +
      `<section><h2>Comparativa de Sistemas de Ventanas PVC NOVA</h2>${pvcTableHtml}</section>` +
      `<section><h2>Los 18 Sistemas Técnicos del Catálogo NOVA</h2><ul>${homeSeriesHtml}</ul></section>` +
      `<section><h2>Triple Acristalamiento con Gas Argón al 95%</h2><ul>${glazingListHtml}</ul></section>` +
      `<section><h2>Preguntas Frecuentes del Catálogo</h2>${homeFaqsHtml}</section>`
  )}</app-root>`
);
fs.writeFileSync(path.join(DIST_DIR, 'catalogo.html'), catalogHtml, 'utf8');
console.log('✅ Pre-renderizada página SEO estática: /catalogo -> catalogo.html');

// 5. Pre-renderizar las 13 landings técnicas, locales y B2B
for (const page of ALL_LANDINGS) {
  const canonicalUrl = `${BASE_URL}/${page.slug}`;
  const imageUrl = `${BASE_URL}/${page.heroImage.replace(/^\/+/, '')}`;

  const pageJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'NOVA Ventanas y Puertas', item: `${BASE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Catálogo Técnico', item: catalogCanonical },
          { '@type': 'ListItem', position: 3, name: page.h1, item: canonicalUrl }
        ]
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: page.metaTitle,
        description: page.metaDescription,
        inLanguage: 'es-ES',
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': BUSINESS_ID },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['.seo-hero__title', '.seo-direct-answer']
        }
      },
      {
        '@type': 'Service',
        '@id': `${canonicalUrl}#service`,
        name: page.h1,
        description: page.metaDescription,
        url: canonicalUrl,
        image: imageUrl,
        brand: { '@type': 'Brand', name: 'NOVA Ventanas & Puertas' },
        provider: {
          '@type': 'HomeAndConstructionBusiness',
          '@id': BUSINESS_ID,
          name: 'NOVA Ventanas y Puertas — Grupo Soto',
          telephone: '+34613754271',
          email: 'nova@gruposoto.es',
          url: `${BASE_URL}/`
        },
        areaServed: AREA_SERVED_GRAPH
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faqs.map(f => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer }
        }))
      }
    ]
  };

  const specsTableHtml =
    `<table><thead><tr><th>Parámetro Técnico</th><th>Especificación NOVA</th></tr></thead><tbody>` +
    page.specs.map(s => `<tr><td>${escapeHtml(s.label)}</td><td>${escapeHtml(s.value)}</td></tr>`).join('') +
    `</tbody></table>`;

  const benefitsHtml = page.keyBenefits
    .map(b => `<li><strong>${escapeHtml(b.title)}</strong>: ${escapeHtml(b.description)}</li>`)
    .join('');

  const localHtml = page.local
    ? `<section><h2>${escapeHtml(page.local.climateTitle)}</h2><p>${escapeHtml(page.local.climateText)}</p>` +
      `<h3>Zonas de servicio</h3><ul>${page.local.zones
        .map(z => `<li><strong>${escapeHtml(z.name)}</strong>: ${escapeHtml(z.detail)}</li>`)
        .join('')}</ul>` +
      `<h3>Proyectos realizados</h3><ul>${page.local.projects
        .map(pr => `<li><strong>${escapeHtml(pr.title)} (${escapeHtml(pr.location)}, ${escapeHtml(pr.year)})</strong>: ${escapeHtml(pr.systems)}</li>`)
        .join('')}</ul>` +
      `<h3>Proceso de instalación certificada UNE 85219</h3><ol>${page.local.process
        .map(st => `<li><strong>${escapeHtml(st.title)}</strong>: ${escapeHtml(st.text)}</li>`)
        .join('')}</ol></section>`
    : '';

  const faqsHtml = page.faqs
    .map(f => `<details open><summary>${escapeHtml(f.question)}</summary><p>${escapeHtml(f.answer)}</p></details>`)
    .join('');

  const pageHtml = applyHeadMeta(rawIndexHtml, {
    title: page.metaTitle,
    description: page.metaDescription,
    canonicalUrl,
    imageUrl,
    jsonLd: pageJsonLd
  }).replace(
    /<app-root>[\s\S]*?<\/app-root>/,
    `<app-root>${wrapShell(
      `<h1 class="seo-hero__title">${escapeHtml(page.h1)}</h1>` +
        `<p><strong>${escapeHtml(page.subtitle)}</strong></p>` +
        `<div class="nova-direct-answer seo-direct-answer"><p>${escapeHtml(page.metaDescription)}</p></div>` +
        `<p>${escapeHtml(page.introParagraphs.join(' '))}</p>` +
        `<section><h2>Especificaciones Técnicas</h2>${specsTableHtml}</section>` +
        `<section><h2>Ventajas Clave</h2><ul>${benefitsHtml}</ul></section>` +
        localHtml +
        `<section><h2>Preguntas Frecuentes</h2>${faqsHtml}</section>`
    )}</app-root>`
  );

  fs.writeFileSync(path.join(DIST_DIR, `${page.slug}.html`), pageHtml, 'utf8');
  console.log(`✅ Pre-renderizada página SEO estática: /${page.slug} -> ${page.slug}.html`);
}
