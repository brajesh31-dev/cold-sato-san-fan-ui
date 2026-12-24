# Pastry Crop Frame: embedding

After cloning the collection, serve its root over local HTTP and open `pastry-crop-frame/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="pastry-crop-frame/index.html" title="Pastry Crop Frame interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./pastry-crop-frame --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-cold-sato-san-pastry-crop-frame-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](../../docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/cold-sato-san-pastry-crop-frame@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).
