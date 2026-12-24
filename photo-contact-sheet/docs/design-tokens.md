# Photo Contact Sheet: visual tokens

Design chapter: **Photo**. Sugar-blue, cream, pink and caramel accents support the hand-inked café photography editorial motif. Preserve the distinction between the decorative visual scene and the native interactive controls.

## On-file custom properties

- `--ink`: `#253e58`
- `--jade`: `#bb7385`
- `--paper`: `#fff8e7`
- `--cream`: `#fff9e8`
- `--red`: `#9a4f62`
- `--gold`: `#cf995f`

The machine-readable [design tokens](../design/tokens.json) mirror the CSS, so compare changes against that file. Apply your own CSS overrides after the component stylesheet. Do not change disabled, focus-visible or feedback states solely for aesthetics. The package does not convey rights to anime artwork.

## Visual state and customization

Proof buttons carry names and aria-pressed; check focus when selected-only redraw removes currently focused element. Blank selected-only list with zero chosen items is intentional. Use the actual custom properties listed above as override targets, while preserving text contrast, native controls and focus treatment. Compare the fixture at desktop and mobile widths after changing CSS. The optional software-only edition uses neutral SVG substitution; it does not grant redistribution rights for the original fan illustration.
