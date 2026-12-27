# Counter Tickets: visual tokens

Design chapter: **Cafe**. Sugar-blue, cream, pink and caramel accents support the hand-inked café photography editorial motif. Preserve the distinction between the decorative visual scene and the native interactive controls.

## On-file custom properties

- `--ink`: `#253e58`
- `--jade`: `#bb7385`
- `--paper`: `#fff8e7`
- `--cream`: `#fff9e8`
- `--red`: `#9a4f62`
- `--gold`: `#cf995f`

The machine-readable [design tokens](../design/tokens.json) mirror the CSS, so compare changes against that file. Apply your own CSS overrides after the component stylesheet. Do not change disabled, focus-visible or feedback states solely for aesthetics. The package does not convey rights to anime artwork.

## Visual state and customization

Native select and Add/Done/Undo buttons. Done disabled when empty, Undo disabled with no history. Adding same drink creates separate numbered tickets. Undo only undoes completion. Use the actual custom properties listed above as override targets, while preserving text contrast, native controls and focus treatment. Compare the fixture at desktop and mobile widths after changing CSS. The verified GitHub v0.1.1 edition ships exact original JS/CSS and existing audited type-only declarations with package/license metadata. No HTML, illustrations, other media, examples, fixtures or neutral SVG substitutions are included; permitted compatible markup and visuals must be supplied by the integrator. Historical v0.1.0 artifacts remain unchanged; source and Pages keep existing artwork and rights notices. Public npm submission is deferred.
