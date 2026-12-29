# GowriAI Website

Static website deployed through GitHub Pages. Run `make serve` to preview at
http://localhost:8000. No build step is required.

## Updating the Portfolio

Product, capability, and leadership cards are served directly in `index.html`
so visitors and crawlers can read them with JavaScript disabled.

When adding or editing a product:

1. Update its article in `#app-grid` (consumer apps) or `#initiative-grid` (work platforms), including its link, preview, description, and availability.
2. Update the corresponding `hasOfferCatalog.itemListElement` entry in the JSON-LD near the top of `index.html`.
3. Update its entry in `llms.txt`, keeping the name, URL, description, and order consistent.
4. Add previews under `assets/images/apps/` or `assets/images/initiatives/`.
5. Run `node scripts/check-portfolio.mjs` and `git diff --check`, then inspect desktop and mobile layouts.

The catalog order is the four Apps for Learning & Life followed by the four
Platforms for Work. Keep names, URLs, and descriptions aligned across the HTML,
JSON-LD, and `llms.txt`.

NullVectorLab's child products live in `.suite-products` inside its parent card
and in the parent's JSON-LD `hasPart` array. Keep their names, links, descriptions,
and order aligned with the NullVectorLab Products section in `llms.txt`.

Archived projects live in the collapsed `#archive` disclosure near the footer,
the separate Archive `CollectionPage` JSON-LD, and the Archive section in
`llms.txt`. Keep archived projects outside the active catalog and navigation.

## App Previews

App icons come from the corresponding product repositories. Bindas and Qwizzard
use captures of their public mobile web homepages. MathZ shows its public
quadratic-explorer lesson in a mobile browser. These three are labeled Web
preview. AstroExpert uses the existing `website/public/screens/en-home.webp` app
capture from its product repository, documented there as a synthetic preview.

Availability labels distinguish public web apps, mobile previews, and planned
releases. AstroExpert's website confirms Android availability and an upcoming
iPhone app. App actions lead to the product websites so each product can manage
its own store links. Recheck availability when updating the cards.

Keep the page description, social descriptions, organization description, and hero
copy aligned with the portfolio. `llms.txt` is supplementary documentation;
the HTML remains the primary source of public content.
