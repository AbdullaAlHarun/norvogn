# Commercial SEO implementation

Scope: 19 page pairs, 38 existing public URLs. Norwegian is the primary market language; English copy addresses English-speaking buyers in Norway independently. No search volume, difficulty or ranking estimates were used. Existing routes, layout, photographs and navigation are unchanged. Noindex remains enabled.

## Page-specific keyword map

Each row owns its primary intent. Related phrases provide context rather than additional exact-match targets. English product URLs use the same slug below `/en/matvogner/`.

| Norwegian / English URL | Norwegian primary intent and supporting terms | English primary intent |
| --- | --- | --- |
| `/` / `/en` | Supplier discovery: matvogner og food trucks til salgs; matvogner Norge, food truck Norge | Custom food trailers and food trucks in Norway |
| `/matvogner` / `/en/matvogner` | Model comparison: matvogn til salgs; salgsvogn, mobilkjøkken, food truck til salgs as a secondary range term | Food trailers for sale; mobile food unit models |
| `/campere` / `/en/campers` | Camper showroom; camperinnredning, planløsning | Camper interiors and layouts; showroom examples |
| `/guider/kjopsguide` / `/en/guides/buying-guide` | Purchase planning: kjøpe matvogn, kjøpe food truck; kjøkkenutstyr og modellvalg | Buying a food trailer or food truck; equipment planning |
| `/guider/vanlige-sporsmal` / `/en/guides/faq` | Price questions: matvogn pris, food truck pris; hva koster en matvogn | Food trailer and food truck costs; quotation FAQs |
| `/om-oss` / `/en/about` | Brand and supplier verification: Norvogn AS, leverandør av matvogner | Norvogn AS; mobile food unit supplier in Norway |
| `/kontakt` / `/en/contact` | Contact intent: kontakt Norvogn, veiledning om matvogn | Contact Norvogn; model and customization advice |
| `/tilbud` / `/en/quote` | Conversion: tilbud på matvogn eller food truck | Request a food trailer or food truck quote |
| `/personvern` / `/en/privacy-policy` | Privacy information; no commercial keyword target | Privacy information; no commercial keyword target |
| `/matvogner/square-food-trailer` | Square Food Trailer; firkantet matvogn | Square Food Trailer; custom mobile kitchen |
| `/matvogner/air-stream-trailer` | Air Stream Trailer; avrundet matvogn i Airstream-stil | Air Stream Trailer; rounded food trailer |
| `/matvogner/bakas-lovely-coffee-truck` | Bakas kaffevogn; mobil kaffebar | Bakas mobile coffee bar concept |
| `/matvogner/volkswagen-t1-truck` | VW T1-inspirert salgsvogn | VW T1-style mobile food unit |
| `/matvogner/white-coffee-kiosk` | White Coffee Kiosk; hvit kaffekiosk | White Coffee Kiosk; coffee kiosk concept |
| `/matvogner/high-roof-vw-truck` | VW-inspirert mobilkjøkken med høyt tak | High Roof VW-style mobile kitchen |
| `/matvogner/side-opening-roof-vw-food-truck` | VW-inspirert salgsvogn med sideluke | Side-opening VW-style food unit |
| `/matvogner/towable-citroen-high-roof-food-trailer` | Citroën-inspirert matvogn med høyt tak | Citroën-style towable food trailer |
| `/matvogner/mirror-stainless-steel-airstream-food-trailer` | Speilblank matvogn i Airstream-stil | Mirror-finish Airstream-style food trailer |
| `/matvogner/compact-food-trailer` | Compact / kompakt matvogn; kompakt kaffevogn | Compact food trailer for coffee and takeaway concepts |

Homepage customization (`#home-customization-title`) supports **spesialtilpasset matvogn** and **skreddersydd food truck** through natural wording about menu, workflow and equipment. Its existing buying-guide link leads to the kitchen planning section. The customer project (`#customer-projects-title`) supplies authentic delivery evidence and links back to the catalogue. These are supporting sections, not competing pages or new landing pages. Unimplemented route aliases are not added to the sitemap or used as link destinations.

## Metadata and content

[The 38-row before-and-after metadata table](seo-metadata.csv) records every localized title and description, including the unchanged privacy metadata. Separate model metadata replaces generic name-only titles and short card descriptions in search snippets. Titles and descriptions have distinct page intent; display length remains a search-engine decision.

Rendered titles range from 24–59 characters and descriptions from 134–159 characters across the 38 routes; these are editorial bounds, not guarantees of untruncated snippets.

- Homepage metadata follows the approved commercial direction. The editorial brand H1 is retained. Introductory copy identifies Norway and the individual quotation process.
- Catalogue H1 now identifies food trailers for sale. Its introduction links to the authentic delivered project, with no claim that MENY is the customer.
- Model summaries describe recognizable model/design concepts and intended use. Unconfirmed configurations remain qualified; supplier source specifications are unchanged.
- Buying guide introduction addresses purchase planning. Its quotation stage links to both the quotation form and price FAQ.
- The existing FAQ quotation slot now explains that cost depends on model, layout, equipment and customization. Eight questions remain; no prices, finance terms or guarantees are added. Shared factual Contact answers remain authoritative.
- Camper and quotation introductions clarify showroom examples and individually reviewed enquiries.
- Catalogue cards, featured models, product galleries and social metadata use localized, image-specific descriptions. Compact has five distinct gallery alternatives. Photographs and original source files are untouched.
- Existing section hierarchy is preserved: one H1 per page, section H2 headings and subordinate model/topic H3 headings. Native FAQ summaries remain operable with the keyboard.

## Contextual linking

New localized links: catalogue → delivered project; delivered project → catalogue; every model → homepage customization; buying guide → quotation and price FAQ; FAQ preparation answer → buying guide; FAQ price answer → quotation. Existing model-to-model recommendations, catalogue links, quotation model prefilling, contact links and homepage customization-to-guide link remain intact. Inline anchors are visibly underlined and have descriptive text.

## Structured data

Server-rendered JSON-LD adds no client interaction code or dependencies. The serializer escapes `<` before insertion.

- Both homepages: **Organization** and **WebSite**, with stable production identifiers. Company name, organization number, address and email match approved repository information. Official existing logo asset is reused. No opening hours, social accounts, manufacturer identity or unsupported business claims are added.
- All 20 localized model pages: **BreadcrumbList**, matching the visible two-level catalogue/model breadcrumb and localized canonical destinations.
- **Product** rich-result markup is deferred. These quotation-based models have no verified published offers, reviews or aggregate ratings. [Google's Product snippet requirements](https://developers.google.com/search/docs/appearance/structured-data/product-snippet) require at least one of those properties in addition to a name. No fictitious price or review is introduced to satisfy eligibility. Basic Schema.org Product semantics alone would not make these pages eligible for that result.
- No FAQ rich-result claims are made. Local validation covers JSON parsing, required implemented fields, visible-content agreement, localized URLs and Product eligibility. This is not a claim of external Rich Results Test certification or guaranteed search appearance.

References: [Organization guidance](https://developers.google.com/search/docs/appearance/structured-data/organization), [Breadcrumb guidance](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb).

## Public competitor review

Accessible commercial copy from [Go Venture](https://www.goventure.no/foodtruck.html) and [BizOnWheels](https://www.bizonwheels.no/) emphasizes model discovery, customization, use cases and project examples. Norvogn's existing catalogue, guide and delivered-project section already support those intents. The implementation improves their clarity and connections, without copying competitor language or importing competitors' approval, warranty, delivery or financing claims.

[Hakket Bedre](https://www.hakketbedre.com/) was reachable but exposed limited readable content to the research tool. [Happy Salgsvogner](https://happysalgsvogner.no/) presented an access/verification barrier. Their full commercial content could not be assessed. No search statistics or ranking conclusions are inferred from this review.

## Validation

Completed against a fresh local production build on 2026-12-03:

| Check | Result |
| --- | --- |
| ESLint, TypeScript (`tsc --noEmit`), production build | Passed |
| All existing public routes | 38/38 returned HTTP 200; correct localized title, description, language and one H1 |
| Distinct metadata | 38 unique titles and 38 unique descriptions; rendered values match the before/after table |
| Canonicals and alternates | All 38 use `https://norvogn.no`, with reciprocal nb/en and Norwegian x-default |
| Social metadata and images | Localized Open Graph/Twitter text checked; existing social image assets returned 200 |
| Crawlability and launch protection | H1 and metadata present in server HTML; all 38 retain meta and header noindex/nofollow; robots allows reading the directives |
| Sitemap and errors | 38 unique public sitemap entries; bilingual alternates; four unknown localized/page/model URLs returned HTTP 404 |
| Official favicon assets | ICO, SVG and Apple icon returned 200 |
| Internal destinations | 104 unique links checked; no broken destinations or missing fragment targets |
| Structured data | Both homepage graphs and 20 breadcrumb payloads parse as JSON; implemented fields, production URLs and visible breadcrumb agreement passed; Product eligibility assessed separately above |
| Responsive layout | 80 checks: 16 affected localized pages at 320, 390, 768, 1440 and 1920px; no horizontal overflow |
| Accessibility | 32 axe checks at mobile/desktop widths found no WCAG A/AA violations; price FAQ keyboard opening and links passed in both languages |
| Localized product image alternatives | All model lead images checked; all five Compact gallery selections checked in each language |
| Browser errors | No JavaScript exceptions or failed browser requests during the route/responsive checks |
| Visual review and repository hygiene | Norwegian homepage, catalogue and FAQ screenshots reviewed; `git diff --check` passed; no layout/CSS, source photo, environment, dependency, navigation, footer or product specification changes |

Automated accessibility checks are not a complete manual WCAG certification. Temporary browser scripts, screenshots and detailed results are kept under ignored `.next/cache/commercial-seo/`. The validation server and browser were stopped. No deployment, commit or push was performed.

## Changed files

- `messages/nb.json`, `messages/en.json`: localized metadata, summaries, image alternatives, price answer and anchor copy.
- `src/app/[locale]/page.tsx`: homepage JSON-LD.
- `src/app/[locale]/matvogner/page.tsx`: project link and descriptive hero alternative.
- `src/app/[locale]/matvogner/[slug]/page.tsx`: model metadata, image alternatives, breadcrumbs and customization link.
- `src/app/[locale]/guider/kjopsguide/page.tsx`, `src/app/[locale]/guider/vanlige-sporsmal/page.tsx`: contextual guide, pricing and quotation links.
- `src/components/catalogue/product-card.tsx`, `src/components/home/featured-models.tsx`: per-model image alternatives.
- `src/components/home/customer-project-showcase.tsx`: catalogue link in the existing description.
- `src/components/seo/json-ld.tsx`, `src/lib/structured-data.ts`: serializer and verified structured-data builders.
- `docs/commercial-seo.md`, `docs/seo-metadata.csv`: implementation report, keyword map and metadata comparison.

## After launch authorization

1. Remove noindex only through the explicitly approved launch change; keep public pages crawlable in robots.txt. Until then these improvements cannot generate organic rankings.
2. Verify the deployed domain in Search Console, submit the existing bilingual sitemap, inspect representative localized canonical/hreflang URLs and monitor indexing. No analytics scripts have been installed.
3. Run Google's live Rich Results Test against deployed Organization and breadcrumb pages. Eligibility does not guarantee a search feature.
4. Use real Search Console query and enquiry data to refine titles, price explanations and model language. Do not add thin pages for overlapping keywords.
5. Keep specification verification separate from publication permissions. The owner subsequently approved public website publication of all five Compact, four Camper and five selected customer-project images and reaffirmed the nine manufacturer catalogue photographs in Task 13. See [the publication register](task13-launch-readiness.md). Norvogn4 remains withheld and Norvogn8 remains excluded.

Suggested commit after owner approval: `feat: refine bilingual commercial SEO and structured data`
