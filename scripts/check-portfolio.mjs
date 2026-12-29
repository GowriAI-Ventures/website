import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Script } from 'node:vm';

const root = new URL('../', import.meta.url);
const html = readFileSync(new URL('index.html', root), 'utf8');
const llms = readFileSync(new URL('llms.txt', root), 'utf8');
const scripts = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)];
const structured = scripts
  .filter(([, attributes]) => attributes.includes('application/ld+json'))
  .map(([, , body]) => JSON.parse(body));
const catalog = structured[0].hasOfferCatalog.itemListElement;
const names = ['Yantriks', 'Brandalytics', 'CoreCortex', 'NullVectorLab', 'Bindas', 'Qwizzard', 'AstroExpert', 'MathZ'];
const fields = ({ name, url, description }) => ({ name, url, description });
const entries = (text) => [...text.matchAll(/^- \[([^\]]+)\]\(([^)]+)\)\n  ([^\n]+)/gm)]
  .map(([, name, url, description]) => ({ name, url, description }));
const section = (start, end) => llms.split(start)[1].split(end)[0];

assert.deepEqual(catalog.map(({ item }) => item.name), names);
assert(catalog.every((entry, index) => entry.position === index + 1));
assert.deepEqual(catalog.slice(0, 4).map(({ item }) => fields(item)),
  entries(section('## Platforms for Work\n', '### NullVectorLab Products')));
assert.deepEqual(catalog.slice(4).map(({ item }) => fields(item)),
  entries(section('## Apps for Learning & Life\n', '## Archive')));
assert.deepEqual(catalog[3].item.hasPart.map(fields),
  entries(section('### NullVectorLab Products\n', '## Apps for Learning & Life')));
assert.deepEqual(structured[1].mainEntity.itemListElement.map(fields),
  entries(section('## Archive\n', '## Capabilities')));

const appGrid = html.split('id="app-grid">')[1].split('</section>')[0];
const platforms = html.split('id="initiative-grid">')[1].split('</section>')[0];
assert.equal((appGrid.match(/class="app-card /g) || []).length, 4);
assert.equal((appGrid.match(/class="phone-shell"/g) || []).length, 4);
assert.equal((platforms.match(/<article /g) || []).length, 4);
assert(!platforms.includes('MathZ') && !platforms.includes('Qwizzard'));
assert(!appGrid.includes('Parametri') && !platforms.includes('Parametri'));
assert(html.indexOf('id="apps"') > html.indexOf('id="initiatives"'));
assert(html.indexOf('id="apps"') < html.indexOf('id="partners"'));
const platformSection = html.split('id="initiatives"')[1].split('</section>')[1];
assert.match(platformSection, /^\s*<section class="section apps-section"/);
assert(html.indexOf('id="archive"') > html.indexOf('id="about"'));
assert.match(html, /<details class="archive-disclosure">/);
assert(!html.split('<nav class="nav"')[1].split('</nav>')[0].includes('#archive'));
assert.match(appGrid, /Mobile app coming soon/);
assert.equal((appGrid.match(/Mobile apps in preview/g) || []).length, 2);

for (const [, src] of html.matchAll(/<img[^>]+src="([^"]+)"/g)) {
  assert(existsSync(new URL(src, root)), `Missing image: ${src}`);
  if (src.endsWith('.jpg')) {
    assert.equal(readFileSync(new URL(src, root)).readUInt16BE(0), 0xffd8, `Invalid JPEG: ${src}`);
  }
}
for (const [, attributes, body] of scripts) {
  if (!attributes.includes('src=') && !attributes.includes('application/ld+json')) {
    new Script(body, { filename: fileURLToPath(new URL('index.html', root)) });
  }
}
assert.equal(scripts.filter(([, a]) => a.includes('cloud.umami.is/script.js')).length, 1);
assert.equal(scripts.filter(([, a]) => a.includes('static.cloudflareinsights.com/beacon.min.js')).length, 1);
console.log('Portfolio checks passed: four apps, four platforms, NVL children, subtle archive, local images, and both analytics trackers.');
