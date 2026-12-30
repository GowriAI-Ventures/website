# GowriAI Website

Static website deployed through GitHub Pages. Run `make serve` to preview at
http://localhost:8000. No build step is required.

## Layout

The page uses full-width sections on a pure white background, with responsive
side gutters instead of a centered maximum-width container. Product preview
accents remain specific to each app. Keep the manifest and theme color white.

## Updating the Portfolio

Product, capability, and leadership cards are served directly in `index.html`
so visitors and crawlers can read them with JavaScript disabled.

When adding or editing a product:

1. Update its article in `#app-grid` (consumer apps) or `#initiative-grid` (work platforms), including its link, preview, description, and availability.
2. Update the corresponding `hasOfferCatalog.itemListElement` entry in the JSON-LD near the top of `index.html`.
3. Update its entry in `llms.txt`, keeping the name, URL, description, and order consistent.
4. Add previews under `assets/images/apps/` or `assets/images/initiatives/`.
5. Run `node scripts/check-portfolio.mjs` and `git diff --check`, then inspect desktop and mobile layouts.

The catalog order is the four Platforms for Work followed by the four Apps for
Learning & Life. Keep names, URLs, and descriptions aligned across the HTML,
JSON-LD, and `llms.txt`.

NullVectorLab's child products live in `.suite-products` inside its parent card
and in the parent's JSON-LD `hasPart` array. Keep their names, links, descriptions,
and order aligned with the NullVectorLab Products section in `llms.txt`.

Archived projects live in the collapsed `#archive` disclosure near the footer,
the separate Archive `CollectionPage` JSON-LD, and the Archive section in
`llms.txt`. Keep archived projects outside the active catalog and navigation.

## App Previews

App icons come from the corresponding product repositories. All four app cards
use 390 x 820 captures of their public website homepages, labeled Web preview.
The current captures were refreshed on December 29, 2026. Date the filenames
when refreshing them so browsers receive the new images after deployment.
Yantriks and Brandalytics use 1280 x 800 captures of their current full-width
public homepages in the Platforms for Work cards, refreshed on the same date.

Availability labels distinguish public web apps, mobile previews, and planned
releases. AstroExpert's website confirms Android availability and an upcoming
iPhone app. App actions lead to the product websites so each product can manage
its own store links. Recheck availability when updating the cards.

## Partners and Associated Entity

Cesta and JFrog appear in the Partners grid. The JFrog logo is the unmodified
green asset from [JFrog's official brand guidelines](https://brand.jfrog.com/),
served locally as `assets/images/jfrog-logo.svg` on a white background.
Keep partner wording general unless a specific program or tier is confirmed.
CloudCosmos appears in its own Associated entity block immediately below the
partner cards. Keep its relationship wording aligned with `llms.txt`.

Team names use first names in visible text and accessible labels. Preserve
LinkedIn profile URLs for visitors who want full professional details.

Keep the page description, social descriptions, organization description, and hero
copy aligned with the portfolio. `llms.txt` is supplementary documentation;
the HTML remains the primary source of public content.
