# Cold Sato-san Fan UI — Café Photo Editorial

![Original unofficial Cold Sato-san-inspired café and quiet companions](art/diary-cover.webp)

**25 existing independently functional controls · 26 existing fan-inspired illustrations · 78 source responsive cases and 75 example cases defined · 18 verified original-code GitHub previews plus umbrella**

[Explore the live gallery](https://brajesh31-dev.github.io/cold-sato-san-fan-ui/) · [Releases](https://github.com/brajesh31-dev/cold-sato-san-fan-ui/releases) · [Packages](https://github.com/brajesh31-dev/cold-sato-san-fan-ui/packages) · [Report an issue](https://github.com/brajesh31-dev/cold-sato-san-fan-ui/issues/new/choose)

A sugar-blue and caramel café photography editorial inspired by The Cold Sato-san Is Only Sweet to Me, featured in [Anime Corner's Fall 2026 rankings](https://animecorner.me/fall-2026-anime-rankings-week-11/). The illustrations are original fan-inspired compositions, not official frames, logos or scripts. The independent, dependency-free panels focus on wholesome café friendship, photo composition, fictional school organization and decorative print design; no real transactions or external action.

> **Unofficial fan project.** MIT is for the original software only. Fan illustrations, character and series references are excluded; underlying IP belongs to its respective rights holders. The source and live gallery retain original fan-inspired artwork. Historical v0.1.0 distribution used neutral replacement illustrations and HTML. The verified separate v0.1.1 strict code-only archive includes only audited original JS/CSS, existing vetted type declarations, approved documentation, license and metadata; no artwork or HTML.

## Table of contents

- [Live gallery and design](#live-gallery-and-design)
- [Quick start](#quick-start)
- [Installation and packages](#installation-and-packages)
- [Component catalog](#component-catalog)
- [Embedding and examples](#embedding-and-examples)
- [Worked tutorials and practical guides](#worked-tutorials-and-practical-guides)
- [Architecture](#architecture)
- [Accessibility and privacy](#accessibility-and-privacy)
- [Testing and quality](#testing-and-quality)
- [Release and security](#release-and-security)
- [Contribute and license](#contribute-and-license)

## Live gallery and design

[Open GitHub Pages](https://brajesh31-dev.github.io/cold-sato-san-fan-ui/) to filter chapters, search plain-language descriptions and try panels inline or independently. The gallery uses sugar-blue, cream, pink and caramel details with hand-inked imagery. Every artwork supports a working panel, rather than standing in for functionality.

![Tasting Tray illustrated dessert strip](tasting-tray/assets/tasting-tray.webp)

The **Tasting Tray** places three distinct pictured desserts onto plates under a fictional 12-token budget, with replacement and undo. Photo controls include crop, light, mat and print grid previews; School handles fictional lists and planning; Studio adds ornamental design and memory interactions.

| Section | Panels | Example |
| --- | ---: | --- |
| Cafe | 7 | Budgeted tray, menu filter and ticket queue |
| Photo | 6 | Crop, lighting, caption and print layout |
| School | 6 | Reading list, role assignments and timetable |
| Studio | 6 | Poster, bunting and picture journals |

## Quick start

```bash
git clone https://github.com/brajesh31-dev/cold-sato-san-fan-ui.git
cd cold-sato-san-fan-ui
python3 -m http.server 8080 --bind 127.0.0.1
```

Navigate to `http://127.0.0.1:8080/`. The standalone panels also work directly from their local HTML files; an HTTP server is needed for the JSON-backed embedding examples. No build step, account or network API is required to use them.

## Installation and packages

The illustrated source is the complete playable gallery; its 26 original private manifests prevent direct registry publishing. Historical v0.1.0 neutral-edition release assets and package versions are preserved, including the umbrella's 28 release assets. They are not proof of current v0.1.1 availability and are not a template for the stricter candidate payload.

**Verified GitHub v0.1.1:** 18 individual original-code packages and one umbrella. The seven controls with fixed CSS WebP dependencies remain in the source gallery and are excluded from the new archives, including Tasting Tray. The three destination/scope forms (GitHub organization, personal npm, organization npm) produced 57 verified offline candidates: 324 exact JS/CSS/type comparisons, 489 resolved exports, 57 independent installs and 117 deterministic replay files. No public npm staging is authorized now.

In a clean local consumer, only after a real verified archive exists:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

The verified umbrella GitHub identity is @brajesh31-dev/cold-sato-san-fan-ui@0.1.1. Each eligible single identity appears below; local archive installation is independent of registry availability. Strict archives have no complete page, source gallery or example; supply compatible, independently authorized markup and art, keep the IIFE in its own document and load exact installed script/style bytes. See [Installation](docs/INSTALLATION.md), [Package editions](docs/PACKAGES.md) and [Release gates](docs/RELEASE.md).

## Component catalog

All source chapters remain functional and their developer documentation, examples, contracts and tests are retained. The 18 eligible individual package versions and umbrella are verified public GitHub Packages. Seven held entries still have original source pages and historical v0.1.0 package history, but no new v0.1.1 archive.

| Original preview | Component | Chapter | Interaction | Verified GitHub code-only v0.1.1 |
| --- | --- | --- | --- | --- |
| ![Illustration for Tasting Tray](tasting-tray/assets/tasting-tray.webp) | [Tasting Tray](tasting-tray/) | Cafe | Compose a café photo tasting tray of three distinct illustrated desserts using fictional token prices and a fixed twelve-token budget. Place, replace, clear and undo tray selections. | Source-only (fixed CSS WebP) |
| ![Illustration for Menu Filter](menu-filter/assets/menu-filter.webp) | [Menu Filter](menu-filter/) | Cafe | Filter a fictional café menu by item category and name, with a visible match count. No dietary guidance. | @brajesh31-dev/cold-sato-san-menu-filter@0.1.1 (GitHub verified) |
| ![Illustration for Counter Tickets](counter-tickets/assets/counter-tickets.webp) | [Counter Tickets](counter-tickets/) | Cafe | Create fictional café counter tickets, mark the next ticket ready and undo completion. | @brajesh31-dev/cold-sato-san-counter-tickets@0.1.1 (GitHub verified) |
| ![Illustration for Table Settings](table-settings/assets/table-settings.webp) | [Table Settings](table-settings/) | Cafe | Arrange distinct decorative table-setting tokens in four imaginary table places. | @brajesh31-dev/cold-sato-san-table-settings@0.1.1 (GitHub verified) |
| ![Illustration for Dessert Labels](dessert-labels/assets/dessert-labels.webp) | [Dessert Labels](dessert-labels/) | Cafe | Preview a set of printable fictional dessert-name cards and their token labels. | @brajesh31-dev/cold-sato-san-dessert-labels@0.1.1 (GitHub verified) |
| ![Illustration for Pastry Box Count](pastry-box-count/assets/pastry-box-count.webp) | [Pastry Box Count](pastry-box-count/) | Cafe | Calculate imaginary paper packaging boxes for dessert photo tokens, including spare spaces. Not dietary advice. | @brajesh31-dev/cold-sato-san-pastry-box-count@0.1.1 (GitHub verified) |
| ![Illustration for Cafe Token Receipt](cafe-token-receipt/assets/cafe-token-receipt.webp) | [Cafe Token Receipt](cafe-token-receipt/) | Cafe | Compose a sample café receipt with fictional token-valued menu items, editable quantities and downloadable JSON. No payments or real transactions. | @brajesh31-dev/cold-sato-san-cafe-token-receipt@0.1.1 (GitHub verified) |
| ![Illustration for Photo Contact Sheet](photo-contact-sheet/assets/photo-contact-sheet.webp) | [Photo Contact Sheet](photo-contact-sheet/) | Photo | Select fictional café photo proofs, mark favorites and export a contact-sheet selection. | @brajesh31-dev/cold-sato-san-photo-contact-sheet@0.1.1 (GitHub verified) |
| ![Illustration for Pastry Crop Frame](pastry-crop-frame/assets/pastry-crop-frame.webp) | [Pastry Crop Frame](pastry-crop-frame/) | Photo | Preview a genuine crop of the original still-life illustration using frame ratio, zoom and horizontal position; export the crop settings. | Source-only (fixed CSS WebP) |
| ![Illustration for Photo Lighting](photo-lighting/assets/photo-lighting.webp) | [Photo Lighting](photo-lighting/) | Photo | Preview a real lighting-style effect on the original café still life with brightness and warmth controls. | Source-only (fixed CSS WebP) |
| ![Illustration for Polaroid Caption](polaroid-caption/assets/polaroid-caption.webp) | [Polaroid Caption](polaroid-caption/) | Photo | Edit a real caption and date below an original café illustration on a decorative photo print, with alignment and an immediate print preview. | Source-only (fixed CSS WebP) |
| ![Illustration for Photo Border](photo-border/assets/photo-border.webp) | [Photo Border](photo-border/) | Photo | Preview a real decorative photo frame with border color, width and corner radius around original café art. | Source-only (fixed CSS WebP) |
| ![Illustration for Print Sheet Layout](print-sheet-layout/assets/print-sheet-layout.webp) | [Print Sheet Layout](print-sheet-layout/) | Photo | Lay out decorative sample print thumbnails into two or three columns, change spacing, and preview the selected page grid. | Source-only (fixed CSS WebP) |
| ![Illustration for School Reading List](school-reading-list/assets/school-reading-list.webp) | [School Reading List](school-reading-list/) | School | Organize a sample school library reading list, toggle completion and filter unread or completed titles. | @brajesh31-dev/cold-sato-san-school-reading-list@0.1.1 (GitHub verified) |
| ![Illustration for Photo Club Roster](photo-club-roster/assets/photo-club-roster.webp) | [Photo Club Roster](photo-club-roster/) | School | Register fictional club members for photography roles, with distinct role assignment and removable entries. | @brajesh31-dev/cold-sato-san-photo-club-roster@0.1.1 (GitHub verified) |
| ![Illustration for Lesson Timetable](lesson-timetable/assets/lesson-timetable.webp) | [Lesson Timetable](lesson-timetable/) | School | Schedule fictional study and club sessions with start/end times and overlap detection. | @brajesh31-dev/cold-sato-san-lesson-timetable@0.1.1 (GitHub verified) |
| ![Illustration for Craft Supply Inventory](craft-supply-inventory/assets/craft-supply-inventory.webp) | [Craft Supply Inventory](craft-supply-inventory/) | School | Reserve and return sample classroom craft materials with fixed stock limits. | @brajesh31-dev/cold-sato-san-craft-supply-inventory@0.1.1 (GitHub verified) |
| ![Illustration for Classroom Bulletin](classroom-bulletin/assets/classroom-bulletin.webp) | [Classroom Bulletin](classroom-bulletin/) | School | Preview a local classroom announcement with title, message and date; no sending or posting. | @brajesh31-dev/cold-sato-san-classroom-bulletin@0.1.1 (GitHub verified) |
| ![Illustration for Study Session Planner](study-session-planner/assets/study-session-planner.webp) | [Study Session Planner](study-session-planner/) | School | Build an imaginary study session plan with assigned study task cards and a daily time budget. No health advice. | @brajesh31-dev/cold-sato-san-study-session-planner@0.1.1 (GitHub verified) |
| ![Illustration for Cookie Shape Print](cookie-shape-print/assets/cookie-shape-print.webp) | [Cookie Shape Print](cookie-shape-print/) | Studio | Preview original decorative cookie shapes as a printable paper sticker design, choosing shape, color and number. | @brajesh31-dev/cold-sato-san-cookie-shape-print@0.1.1 (GitHub verified) |
| ![Illustration for Menu Poster](menu-poster/assets/menu-poster.webp) | [Menu Poster](menu-poster/) | Studio | Compose an original sample café menu poster with headline, subtitle, theme and layout. No real menu or submission. | @brajesh31-dev/cold-sato-san-menu-poster@0.1.1 (GitHub verified) |
| ![Illustration for Flower Bunting](flower-bunting/assets/flower-bunting.webp) | [Flower Bunting](flower-bunting/) | Studio | Design decorative paper bunting with alternating flower and pennant motifs for a café photo backdrop. | @brajesh31-dev/cold-sato-san-flower-bunting@0.1.1 (GitHub verified) |
| ![Illustration for Dessert Memory](dessert-memory/assets/dessert-memory.webp) | [Dessert Memory](dessert-memory/) | Studio | Match four original dessert-themed card pairs with keyboard access, attempt counting and restart. | @brajesh31-dev/cold-sato-san-dessert-memory@0.1.1 (GitHub verified) |
| ![Illustration for Cafe Sticker Journal](cafe-sticker-journal/assets/cafe-sticker-journal.webp) | [Cafe Sticker Journal](cafe-sticker-journal/) | Studio | Create fictional café photo notes with date, sticker motif and caption, search saved entries and download the local archive. | @brajesh31-dev/cold-sato-san-cafe-sticker-journal@0.1.1 (GitHub verified) |
| ![Illustration for Cafe Wall Gallery](cafe-wall-gallery/assets/cafe-wall-gallery.webp) | [Cafe Wall Gallery](cafe-wall-gallery/) | Studio | Arrange original café illustration frames into a local wall layout, changing each frame position and palette. | Source-only (fixed CSS WebP) |

## Embedding and examples

Each panel has an executable local example that loads its standalone HTML in an iframe and applies an actual sample interaction, with expected-state verification. Visit [Tasting Tray example](tasting-tray/examples/index.html) with the local server running; press **Run sample**. Examples are local and deliberately omit remote actions.

```html
<iframe src="tasting-tray/index.html" title="Tasting Tray interactive panel"></iframe>
```

See [examples guide](docs/EXAMPLES.md) and [architecture](docs/ARCHITECTURE.md). A machine-readable [catalog](catalog.json) links every component, independent package, fixture and test.

## Worked tutorials and practical guides

| Guide | What you actually exercise |
| --- | --- |
| [Café composition](docs/TUTORIAL_CAFE.md) | 12-token tray constraint, FIFO tickets, duplicate labels, fictional receipt |
| [Photography proofs](docs/TUTORIAL_PHOTO.md) | Selection/filter state, true crop transform, lighting, captions and frame layout |
| [School and studio](docs/TUTORIAL_STUDIO.md) | Unique roles, overlap rejection, bounded supplies, SVG décor and local notes |
| [Accessibility review](docs/ACCESSIBILITY.md) | Keyboard, focus, disabled states, textual feedback and responsive layout |
| [Theme customization](docs/THEME_CUSTOMIZATION.md) | Real per-panel token values, readable state and independent artwork rights |
| [Runtime and performance](docs/PERFORMANCE.md) | Local loading paths, rendering boundaries and reproducible measurements |
| [Architecture decisions](docs/ARCHITECTURE_DECISIONS.md) | Independent native panels, fixture contracts and dual distribution decision |
| [Issue triage runbook](docs/TRIAGE_RUNBOOK.md) | Locate failed layer and reproduce real bugs, assess fixes without artificial issues |
| [FAQ](docs/FAQ.md) | Persistent-state boundaries, install questions, fictional model limitations |

Each panel links its own usage, accessibility, integration, data-contract, troubleshooting and design guide. Together they distinguish the demonstrated behavior, rejected inputs and observed state from a purely visual mock-up. These examples can be run with no external service.

## Architecture

```text
index.html, gallery.js, gallery.css       # searchable gallery
art/diary-cover.webp                    # original unofficial cover
component-name/
  index.html, component-name.css, component-name.js
  assets/                               # original fan-inspired image
  component.json, package.json, LICENSE  # package & component metadata
  contracts/, types/, design/            # DOM and CSS design contracts
  docs/, examples/, tests/               # runbook, fixtures, interaction tests
docs/                                    # collection-level developer guides
tools/                                   # browser, static, pack and security validation
.github/                                 # CI, Pages, manual release/packages and templates
```

The gallery's iframe loads local component pages; component source uses native DOM APIs and CSS. There are zero runtime npm dependencies. Only the browser-test runtime uses version-locked development tooling. The existing type declarations describe native DOM selectors and example fixture shapes, not an exported UI factory, custom events or a service API. For the strict candidate consumer, a single compatible host document and a separate authorized markup fixture are necessary.

    Source gallery -> same-origin standalone iframe
                                  |
                            native controls
                                  |
                  local model / derived rendering
                                  |
                 text, SVG, CSS and optional JSON
                                  |
                            local file only

    Strict candidate archive -> installed JS/CSS + type declarations
                                  |
                       consumer-supplied markup
                                  |
                      same native model, isolated
                                  |
                 provenance + native state verification

Photo Club Roster remains eligible because its generic script reads member and role values from host markup, and declared selector types contain no franchise names. The source HTML and fixture values are not packaged. Supply synthetic values and avoid actual school records. The roster's unique-role check is a local model constraint, not an authorization system.

## Accessibility and privacy

The source suite is designed to check native labels and controls, interaction state, and responsive panels at 930, 390, and 320 CSS pixels; manual focus and screen-reader review remains separate. Component-specific [accessibility review guides](tasting-tray/docs/accessibility.md) document the actual controls and feedback. No blanket accessibility certification is asserted.

No tracking, service calls, sign-in, external posting or database is required. Fictional state remains in the page; explicitly downloading an export creates a local file. Do not use the demos to store personal or sensitive information. See [privacy](docs/PRIVACY.md).

## Testing and quality

```bash
npm test                             # structural and component contract checks
npm run test:security                # local source/manifest safeguards
npm run test:pack                    # clean offline installation of 26 source archives
npm ci --prefix tools/test-runtime --ignore-scripts
tools/test-runtime/node_modules/.bin/playwright install --only-shell chromium
export PLAYWRIGHT_MODULE="$PWD/tools/test-runtime/node_modules/playwright"
npm run test:browser                 # 78 actual cases at three viewport widths
npm run test:examples                # executable fixture-driven embedding checks
```

[Testing guide](docs/TESTING.md) explains the gates, expected checks and how failures are investigated. Browser installer and audit require access to their own official services; the production panel and offline archive tests do not require network access.

## Release and security

- [Changelog](CHANGELOG.md) · [release process](docs/RELEASE.md) · [package editions](docs/PACKAGES.md)
- [Security policy](SECURITY.md) · [threat model](docs/THREAT_MODEL.md) · [dependency update policy](docs/DEPENDENCIES.md)

Pages verification, original archive checks, strict installed-browser validation, security scanning and named GitHub release/package visibility are separate evidence. The historical neutral v0.1.0 workflow is not the new strict gate. Require exact commit, allowlist, installed bytes and digests before separately authorized publication; public npm staging remains deferred. All 19 GitHub package versions and named preview releases are verified. Public npm submission is deferred.

## Contribute and license

See [Contributing](CONTRIBUTING.md), [Code of conduct](CODE_OF_CONDUCT.md), [support](SUPPORT.md) and [attribution notice](NOTICE.md). Maintain a single `main` branch and one real changed path per commit. Keep changes independently reviewable and exercise their actual entry points.

[MIT software license](LICENSE) covers the original software only. Anime property and fan-inspired illustrations are not relicensed. No endorsement or affiliation.

## Verified release and archive inventory

The [distribution inventory](docs/STAGING-INVENTORY.md) records 19 new public GitHub package versions, 19 named prereleases and all 57 matching release attachments. Historical v0.1.0 versions and the 28-attachment umbrella release remain intact. The 38 public npm scope archives are prepared offline, not submitted. The Pages build generated and deployed 51 canonical routes; the initial direct sitemap request returned HTTP 404, and direct-route availability was not established at that checkpoint.

    npm install @brajesh31-dev/cold-sato-san-fan-ui@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
