# Cafe Wall Gallery: embedding

After cloning the collection, serve its root over local HTTP and open `cafe-wall-gallery/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="cafe-wall-gallery/index.html" title="Cafe Wall Gallery interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./cafe-wall-gallery --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-cold-sato-san-cafe-wall-gallery-0.1.0.tgz
```

For the held source-only chapter and historical artifacts, see [installation](../../docs/INSTALLATION.md). No new code-only command.

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Run the actual fixture

Serve the repository root with a local HTTP server and visit http://127.0.0.1:8080/cafe-wall-gallery/examples/. Wait for Ready and press **Run sample**. The JSON fixture exercises real elements and tests text at #wall .wallprint:nth-child(2) against Print 1.

A programmatic value assignment does not itself fire native form events; the tested harness dispatches bubbling input and change and invokes actual buttons. Keep component-specific options and asset paths intact. The full behavioral scenario checks additional transitions independently.

After installation of an existing illustrated local source archive (not the new code-only edition), use node_modules/@brajesh31-dev/cold-sato-san-cafe-wall-gallery/index.html, keeping its CSS, JavaScript and asset siblings. Serve the containing package folder to run its HTTP-backed examples. Cafe Wall Gallery is held source-only for this new edition because its exact CSS references the existing WebP illustration asset. No new registry installation is offered for this chapter; the historical v0.1.0 artifacts, illustrated source and Pages retain the existing rights notices.
