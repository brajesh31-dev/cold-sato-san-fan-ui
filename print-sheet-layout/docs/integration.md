# Print Sheet Layout: embedding

After cloning the collection, serve its root over local HTTP and open `print-sheet-layout/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="print-sheet-layout/index.html" title="Print Sheet Layout interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./print-sheet-layout --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-cold-sato-san-print-sheet-layout-0.1.0.tgz
```

The historical illustrated v0.1.0 source/registry records remain unchanged, including their rights notice. This component is held out of the separate proposed v0.1.1 code-only release because exact original CSS includes a fixed source WebP artwork reference. Removing raster files alone would leave a broken or artwork-dependent runtime. The original gallery remains the illustrated source; no new registry install is offered, and public npm submission remains deferred.

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Run the actual fixture

Serve the repository root with a local HTTP server and visit http://127.0.0.1:8080/print-sheet-layout/examples/. Wait for Ready and press **Run sample**. The JSON fixture exercises real elements and tests text at #summary against 7 PRINTS · 3 COLUMNS.

A programmatic value assignment does not itself fire native form events; the tested harness dispatches bubbling input and change and invokes actual buttons. Keep component-specific options and asset paths intact. The full behavioral scenario checks additional transitions independently.

After local archive installation, use node_modules/@brajesh31-dev/cold-sato-san-print-sheet-layout/index.html, keeping its CSS, JavaScript and asset siblings. Serve the containing package folder to run its HTTP-backed examples. These instructions refer to the historical illustrated local archive. The proposed v0.1.1 release excludes this component due to its artwork-dependent CSS.
