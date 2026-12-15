import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve('dist/nova-ventanas-y-puertas/browser');
const BASE_URL = 'https://novaventanasypuertas.com';
const INDEXNOW_KEY = '7f4c9a2e8b1d4e6f9c3a5b8d2e1f6a4c';
const IS_LIVE = process.argv.includes('--live');

const failures = [];
const warnings = [];
const ok = msg => console.log(`  ✅ ${msg}`);
const fail = msg => {
  failures.push(msg);
  console.error(`  ❌ ${msg}`);
};
const warn = msg => {
  warnings.push(msg);
  console.warn(`  ⚠️  ${msg}`);
};

const extract = (html, regex) => (html.match(regex) || [])[1] || '';

function auditHtmlDoc(label, html, expectedCanonical, { expectNoIndex = false, minWords = 350 } = {}) {
  const title = extract(html, /<title>([\s\S]*?)<\/title>/).trim();
  const desc = extract(html, /<meta name="description" content="([^"]+)"/).trim();
  const canonical = extract(html, /<link rel="canonical" href="([^"]+)"/).trim();
  const robots = extract(html, /<meta name="robots" content="([^"]+)"/).trim();

  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  let faqPages = 0;
  let hasWebsite = false;
  let hasBusiness = false;
  const speakableSelectors = [];
  const faqQuestions = [];

  for (const [, raw] of ldBlocks) {
    try {
      const parsed = JSON.parse(raw);
      const nodes = Array.isArray(parsed['@graph']) ? parsed['@graph'] : [parsed];
      for (const n of nodes) {
        if (n['@type'] === 'FAQPage') {
          faqPages++;
          for (const q of n.mainEntity || []) {
            if (q.name) faqQuestions.push(q.name);
          }
        }
        if (n['@type'] === 'WebSite') hasWebsite = true;
        if (n['@type'] === 'HomeAndConstructionBusiness') hasBusiness = true;
        if (n.speakable?.cssSelector) {
          speakableSelectors.push(...n.speakable.cssSelector);
        }
      }
    } catch (e) {
      fail(`${label}: JSON-LD inválido (${e.message})`);
    }
  }

  if (expectNoIndex) {
    if (!robots.includes('noindex')) fail(`${label}: falta meta noindex (${robots})`);
    if (canonical) fail(`${label}: no debe llevar canonical (encontrado: ${canonical})`);
    if (ldBlocks.length > 0) fail(`${label}: página noindex/404 no debe incluir JSON-LD (${ldBlocks.length})`);
    return;
  }

  if (title.length < 30 || title.length > 70) fail(`${label}: title fuera de rango (${title.length} chars): "${title}"`);
  if (desc.length < 120 || desc.length > 160) fail(`${label}: description fuera de rango (${desc.length} chars)`);
  if (canonical !== expectedCanonical) fail(`${label}: canonical="${canonical}" != esperado "${expectedCanonical}"`);
  if (!robots.includes('index') || robots.includes('noindex')) fail(`${label}: robots inválido ("${robots}")`);
  if (!hasWebsite || !hasBusiness) fail(`${label}: falta #website o #business en JSON-LD`);
  if (faqPages > 1) fail(`${label}: FAQPage duplicado (${faqPages})`);

  const appRoot = extract(html, /<app-root>([\s\S]*?)<\/app-root>/);
  const h1Count = (appRoot.match(/<h1[\s>]/g) || []).length;
  if (h1Count !== 1) fail(`${label}: se esperaba 1 <h1> en HTML estático, encontrados ${h1Count}`);

  const words = appRoot.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean).length;
  if (words < minWords) warn(`${label}: solo ${words} palabras en HTML first-byte (mínimo recomendado ${minWords})`);

  for (const sel of speakableSelectors) {
    const cls = sel.replace(/^\./, '');
    if (!appRoot.includes(cls)) fail(`${label}: selector Speakable "${sel}" no existe en HTML estático`);
  }

  const decodedRoot = appRoot
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
  for (const q of faqQuestions) {
    if (!decodedRoot.includes(q)) fail(`${label}: pregunta FAQPage invisible en HTML: "${q.slice(0, 50)}..."`);
  }
}

console.log('\n🔍 1. AUDITORÍA LOCAL DE BUILD (dist/nova-ventanas-y-puertas/browser)');
const sitemapXml = fs.readFileSync(path.join(DIST_DIR, 'sitemap.xml'), 'utf8');
const sitemapUrls = [...sitemapXml.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)].map(m => m[1].trim());
ok(`sitemap.xml contiene ${sitemapUrls.length} URLs canónicas`);

for (const file of ['robots.txt', 'llms.txt', 'llms-full.txt', 'humans.txt', `${INDEXNOW_KEY}.txt`]) {
  if (fs.existsSync(path.join(DIST_DIR, file))) ok(`Archivo presente: /${file}`);
  else fail(`Falta archivo en dist: /${file}`);
}

for (const url of sitemapUrls) {
  const slug = url.replace(BASE_URL, '').replace(/^\/+/, '');
  const htmlPath = path.join(DIST_DIR, slug ? `${slug}.html` : 'index.html');
  if (!fs.existsSync(htmlPath)) {
    fail(`Falta HTML pre-renderizado para ${url} (${htmlPath})`);
    continue;
  }
  const html = fs.readFileSync(htmlPath, 'utf8');
  auditHtmlDoc(`/${slug}`, html, url);
}

for (const priv of ['portal.html', '404.html']) {
  const p = path.join(DIST_DIR, priv);
  if (!fs.existsSync(p)) fail(`Falta ${priv}`);
  else auditHtmlDoc(`/${priv}`, fs.readFileSync(p, 'utf8'), '', { expectNoIndex: true });
}

if (IS_LIVE) {
  console.log('\n🌐 2. AUDITORÍA EN VIVO DE PRODUCCIÓN (https://novaventanasypuertas.com)');
  const fetchNoRedir = (url, method = 'GET') =>
    fetch(url, { method, redirect: 'manual', headers: { 'User-Agent': 'NOVA-SEO-Auditor/1.0' } });

  const redirects = [
    ['http://novaventanasypuertas.com/', `${BASE_URL}/`],
    ['http://www.novaventanasypuertas.com/', `${BASE_URL}/`],
    ['https://www.novaventanasypuertas.com/', `${BASE_URL}/`],
    [`${BASE_URL}/index.html`, `${BASE_URL}/`],
    [`${BASE_URL}/catalogo/`, `${BASE_URL}/catalogo`]
  ];
  for (const [from, to] of redirects) {
    const r = await fetchNoRedir(from, 'HEAD');
    const loc = r.headers.get('location') || '';
    if (r.status === 301 && loc === to) ok(`301 1-salto: ${from} -> ${loc}`);
    else fail(`Redirección incorrecta en ${from}: HTTP ${r.status} Location="${loc}" (esperado 301 -> ${to})`);
  }

  for (const url of sitemapUrls) {
    const r = await fetchNoRedir(url);
    const html = await r.text();
    const cc = r.headers.get('cache-control') || '';
    const xr = r.headers.get('x-robots-tag') || '';
    if (r.status !== 200) fail(`LIVE ${url}: HTTP ${r.status} (esperado 200)`);
    if (xr.includes('noindex')) fail(`LIVE ${url}: contiene X-Robots-Tag noindex`);
    if (!cc.includes('no-cache')) warn(`LIVE ${url}: sin Cache-Control no-cache ("${cc}")`);
    auditHtmlDoc(`LIVE ${url.replace(BASE_URL, '') || '/'}`, html, url);
  }

  for (const privPath of ['/portal', '/portal/dashboard']) {
    const r = await fetchNoRedir(`${BASE_URL}${privPath}`);
    const xr = r.headers.get('x-robots-tag') || '';
    if (r.status === 200 && xr.includes('noindex')) ok(`LIVE ${privPath}: 200 + X-Robots-Tag noindex`);
    else fail(`LIVE ${privPath}: status=${r.status} X-Robots-Tag="${xr}"`);
    auditHtmlDoc(`LIVE ${privPath}`, await r.text(), '', { expectNoIndex: true });
  }

  const r404 = await fetchNoRedir(`${BASE_URL}/ruta-inexistente-auditoria-404`);
  if (r404.status === 404 && (r404.headers.get('x-robots-tag') || '').includes('noindex')) {
    ok('LIVE 404 real: HTTP 404 + X-Robots-Tag noindex');
    auditHtmlDoc('LIVE 404', await r404.text(), '', { expectNoIndex: true });
  } else {
    fail(`LIVE 404 falló: HTTP ${r404.status} X-Robots-Tag="${r404.headers.get('x-robots-tag')}"`);
  }

  for (const txt of ['/robots.txt', '/llms.txt', '/llms-full.txt', `/${INDEXNOW_KEY}.txt`]) {
    const r = await fetchNoRedir(`${BASE_URL}${txt}`, 'HEAD');
    const ct = r.headers.get('content-type') || '';
    if (r.status === 200 && ct.includes('text/plain')) ok(`LIVE ${txt}: 200 (${ct})`);
    else fail(`LIVE ${txt}: HTTP ${r.status} Content-Type="${ct}"`);
  }

  const rPdf = await fetchNoRedir(`${BASE_URL}/catalogs/NOVA_Catalogo_Puertas_Seguridad_ES.pdf`, 'HEAD');
  if (rPdf.status === 200 && (rPdf.headers.get('x-robots-tag') || '').includes('noindex')) {
    ok('LIVE /catalogs/*.pdf: 200 + X-Robots-Tag noindex');
  } else {
    fail(`LIVE PDF: HTTP ${rPdf.status} X-Robots-Tag="${rPdf.headers.get('x-robots-tag')}"`);
  }
}

console.log(`\n📊 RESUMEN: ${failures.length} errores · ${warnings.length} avisos`);
if (failures.length > 0) process.exit(1);
console.log('🎉 AUDITORÍA SEO & GEO SUPERADA AL 100%');
