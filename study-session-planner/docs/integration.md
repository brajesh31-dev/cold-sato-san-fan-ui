# Study Session Planner: embedding

After cloning the collection, serve its root over local HTTP and open `study-session-planner/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="study-session-planner/index.html" title="Study Session Planner interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./study-session-planner --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-cold-sato-san-study-session-planner-0.1.0.tgz
```

The historical v0.1.0 illustrated source and registry records remain unchanged. The separately proposed v0.1.1 code-only artifact, pending individual eligibility and verification, contains exact original JS/CSS, vetted existing type-only declarations and necessary metadata/license/notices. It excludes host HTML, artwork (raster or neutral SVG), source examples and presentation files. Supply compatible same-origin host markup and independently authorized decoration; component browser script `.` or `./script.js`, stylesheet `./style.css`, type-only selector declarations `./types`; umbrella counterparts `./study-session-planner`, `./study-session-planner/style.css`, `./study-session-planner/types` are proposed verified artifact boundaries, not a class or mount API. No public npm submission or new publication is asserted.

Only after exact eligible v0.1.1 artifact is visibly published and registry access is available:

```sh
npm install @brajesh31-dev/cold-sato-san-study-session-planner@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Run the actual fixture

Serve the repository root with a local HTTP server and visit http://127.0.0.1:8080/study-session-planner/examples/. Wait for Ready and press **Run sample**. The JSON fixture exercises real elements and tests text at #summary against 20/15 MINUTES · OVER.

A programmatic value assignment does not itself fire native form events; the tested harness dispatches bubbling input and change and invokes actual buttons. Keep component-specific options and asset paths intact. The full behavioral scenario checks additional transitions independently.

After local archive installation, use node_modules/@brajesh31-dev/cold-sato-san-study-session-planner/index.html, keeping its CSS, JavaScript and asset siblings. Serve the containing package folder to run its HTTP-backed examples. These instructions refer to the historical illustrated local archive. The exact code-only candidate contains no index.html, artwork, neutral SVG or source examples; serve the browser script/CSS in compatible independently authorized host markup.
