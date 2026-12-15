import fs from 'node:fs';
import path from 'node:path';

const HOST = 'novaventanasypuertas.com';
const KEY = '7f4c9a2e8b1d4e6f9c3a5b8d2e1f6a4c';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.resolve('src/sitemap.xml');

const sitemapXml = fs.readFileSync(SITEMAP_PATH, 'utf8');
const urlList = [...sitemapXml.matchAll(/<loc>(https:\/\/[^<]+)<\/loc>/g)].map(m => m[1].trim());

if (!urlList.length) {
  console.error('❌ No se encontraron URLs en src/sitemap.xml');
  process.exit(1);
}

const payload = {
  host: HOST,
  key: KEY,
  keyLocation: KEY_LOCATION,
  urlList
};

console.log(`🚀 Enviando ${urlList.length} URLs canónicas a IndexNow (Bing, ChatGPT Search, Copilot, Perplexity)...`);
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload)
});

const text = await res.text();
if (res.status === 200 || res.status === 202) {
  console.log(`✅ IndexNow aceptado (HTTP ${res.status}): ${urlList.length} URLs notificadas.`);
} else {
  console.error(`❌ IndexNow devolvió HTTP ${res.status}: ${text}`);
  process.exit(1);
}
