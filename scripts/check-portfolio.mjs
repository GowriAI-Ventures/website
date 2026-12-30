import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Script } from 'node:vm';

const root = new URL('../', import.meta.url);
const html = readFileSync(new URL('index.html', root), 'utf8');
const manifest = JSON.parse(readFileSync(new URL('site.webmanifest', root), 'utf8'));
assert.match(html, /--bg: #ffffff;/);
assert.match(html, /--panel: #ffffff;/);
assert.match(html, /\.page\s*\{\s*width: 100%;/);
assert.equal(html.includes('--max-width'), false);
assert.equal(manifest.background_color, '#ffffff');
assert.equal(manifest.theme_color, '#ffffff');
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
assert.match(html, /\.archive-section\s*\{\s*max-width: 660px;\s*margin-inline: var\(--gutter\);/);
assert(!html.split('<nav class="nav"')[1].split('</nav>')[0].includes('#archive'));
assert.match(appGrid, /Mobile app coming soon/);
assert.equal((appGrid.match(/Mobile apps in preview/g) || []).length, 2);
assert.equal((appGrid.match(/class="app-preview-label">Web preview/g) || []).length, 4);
for (const name of ['bindas', 'qwizzard', 'astroexpert', 'mathz']) {
  assert(appGrid.includes(`${name}-home-20261229.jpg`), `Missing refreshed homepage: ${name}`);
}
for (const name of ['yantriks', 'brandalytics']) {
  assert(platforms.includes(`${name}-home-20261229.jpg`), `Missing refreshed platform homepage: ${name}`);
}
const partners = html.split('id="partners"')[1].split('</section>')[0];
assert.equal((partners.match(/class="partner-card"/g) || []).length, 2);
assert.match(partners, /href="https:\/\/jfrog.com\/"/);
assert.match(partners, /assets\/images\/jfrog-logo.svg/);
assert.match(partners, /id="associated-entity"/);
assert.match(partners, /Associated entity/);
assert.match(partners, /href="https:\/\/cloudcosmos.tech\/"/);
assert.match(partners, /class="associated-entity-logo"[^>]+src=".\/assets\/images\/cloudcosmos-logo.png"/);
assert.deepEqual(entries(section('## Partners\n', '## Associated Entity')).map(({ name }) => name), ['Cesta Inc.', 'JFrog']);
assert.equal(html.includes('Bharadwaj'), false);
assert.equal(llms.includes('Bharadwaj'), false);
for (const name of ['Manoj', 'Aarti', 'Ahi']) {
  assert(html.includes(`<h4>${name}</h4>`));
  assert(html.includes(`aria-label="${name} LinkedIn"`));
}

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
console.log('Portfolio checks passed: refreshed app homepages, partners, associated entity, first names, catalog, archive, and analytics.');
