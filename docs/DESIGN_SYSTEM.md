# Design system

The illustrated gallery uses warm café photography and school stationery imagery with sugar-blue, cream, pink and caramel accents. Preserve legible text and distinguish action state from visual decoration. Each component's design token file is a snapshot of its actual CSS custom properties; if a CSS update changes a token, update its contract too.

Historical v0.1.0 neutral SVG artwork is an explicit fallback, never represented as the fan illustration. Proposed strict v0.1.1 excludes all artwork and HTML; fixed-art controls stay source-only. Consumers provide compatible markup and art they have rights to use; they must review actual layout and interactive states.

## Applying actual CSS tokens

See [theme customization](THEME_CUSTOMIZATION.md) for override approach. Each panel's design/tokens.json reflects its own stylesheet, and its design guide describes real state feedback. Do not replace selectors or switch artwork rights to implement a particular visual theme. Native control labels, focus rings, status text and invalid-state messages remain essential design elements, not decoration. Use the fixture and browser assertions to confirm interaction after any style change.
