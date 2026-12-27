# Installation

## Illustrated source

Clone the public repository and start a local static HTTP server from its root:

```sh
git clone https://github.com/brajesh31-dev/cold-sato-san-fan-ui.git
cd cold-sato-san-fan-ui
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `http://127.0.0.1:8080`. The default gallery searches and previews independent panels. A component HTML file may also be opened directly; local fixture examples require HTTP. No build step or authentication is required.


## Historical local and registry editions

The source manifests are private. Historical illustrated local packs and v0.1.0 neutral replacement artwork/HTML archives have distinct payloads; preserve any existing release versions, including the umbrella release's 28 assets. They are not the verified strict v0.1.1 code-only contract. If you already possess a verified older archive, use its exact manifest and installed paths; do not assume active registry availability from its version.

## Verified original-code archives

Use a clean scratch consumer, only after the archive has been prepared and its exact source commit and digest verified:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

Example verified GitHub identities are @brajesh31-dev/cold-sato-san-fan-ui@0.1.1 (umbrella) and @brajesh31-dev/cold-sato-san-menu-filter@0.1.1 (individual). Tasting Tray is source-only in the new version, with six other fixed CSS art dependencies held. The complete inventory is in [Package editions](PACKAGES.md). Unlike old v0.1.0, the strict package does not contain index.html, artwork, neutral SVG replacements, example pages or complete gallery.

The runtime is an IIFE expecting specific document-level IDs. For Menu Filter, supply compatible host markup based on [the source HTML](../menu-filter/index.html), including category select, name query, menu list and summary; inspect exact selectors in [the script](../menu-filter/menu-filter.js) and retain native labels. Use a separate isolated document and defer the installed script until markup is ready. Load exact installed JS and CSS paths, never fallback to source code while claiming package verification. Existing type declarations describe DOM selector and fixture types only.

The umbrella uses component subfolders; an individual package uses root-level slug.js/css. Verify actual manifest exports. The consumer owns markup and accessibility and must supply independently cleared art if desired. The source gallery and local examples can still be run from the checkout separately.

## Registry availability

Only when the exact new version has been authorized, independently published and verified visible, use its actual approved registry identity. GitHub package authentication may require the minimum read:packages permission; use local secure credentials and registry-specific configuration, never commit a token or request one in a public issue. Consult [official authentication details](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry). Public npm staging is deferred. Do not switch registry destinations or bypass authorization if a package is unavailable.

## Verify and troubleshoot

- A failed source illustration request implies a path problem. A strict package intentionally has no art or HTML; no missing placeholder should be patched into its payload.
- Compare browser resource responses to exact installed source bytes and check native scenario outputs. Source fixture success alone does not prove installed provenance.
- An authentication or version mismatch does not invalidate offline preparation, nor does successful offline installation prove public availability.
- For source examples, use local HTTP, since file URLs may block relative fixture fetch. The component standalone source does not need the example fixture.

## Local example walk-through: from checkout to one component

The shortest working development setup is the original checkout and an HTTP server bound to loopback. After cloning, launch the server from repository root. Navigate to the Tasting Tray standalone URL and choose a dessert, then a plate; expected total updates. Visit its example page, wait for Ready and activate Run sample, which tests a separate clean instance in an iframe. Reload if you repeat it. The gallery preview and example each load independent page state.


## Development tooling

Browser automation uses the pinned development-only runtime under tools/test-runtime; production source has no npm dependency. Follow [Testing](TESTING.md) for exact limitations if the managed installer is unavailable. A registry release is not a prerequisite for using the illustrated source. See [theme customization](THEME_CUSTOMIZATION.md), [worked tutorials](TUTORIAL_CAFE.md) and [FAQ](FAQ.md).

## Verified GitHub Packages

With appropriate registry authentication:

    npm install @brajesh31-dev/cold-sato-san-fan-ui@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts

See the [verified inventory](STAGING-INVENTORY.md) and individual component guides.
