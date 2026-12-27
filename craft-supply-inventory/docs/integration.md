# Craft Supply Inventory: embedding

After cloning the collection, serve its root over local HTTP and open `craft-supply-inventory/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="craft-supply-inventory/index.html" title="Craft Supply Inventory interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./craft-supply-inventory --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-cold-sato-san-craft-supply-inventory-0.1.0.tgz
```

For the verified GitHub v0.1.1 edition, see [installation](../../docs/INSTALLATION.md). With appropriate GitHub Packages authentication, install the verified edition:

```sh
npm install @brajesh31-dev/cold-sato-san-craft-supply-inventory@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Run the actual fixture

Serve the repository root with a local HTTP server and visit http://127.0.0.1:8080/craft-supply-inventory/examples/. Wait for Ready and press **Run sample**. The JSON fixture exercises real elements and tests text at #summary against 14 AVAILABLE.

A programmatic value assignment does not itself fire native form events; the tested harness dispatches bubbling input and change and invokes actual buttons. Keep component-specific options and asset paths intact. The full behavioral scenario checks additional transitions independently.

After installation of an existing illustrated local source archive (not the new code-only edition), use node_modules/@brajesh31-dev/cold-sato-san-craft-supply-inventory/index.html, keeping its CSS, JavaScript and asset siblings. Serve the containing package folder to run its HTTP-backed examples. The verified GitHub v0.1.1 edition ships exact original JS/CSS and existing audited type-only declarations with package/license metadata. No HTML, illustrations, other media, examples, fixtures or neutral SVG substitutions are included; permitted compatible markup and visuals must be supplied by the integrator. Historical v0.1.0 artifacts remain unchanged; source and Pages keep existing artwork and rights notices. Public npm submission is deferred.
