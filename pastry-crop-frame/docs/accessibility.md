# Pastry Crop Frame: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#ratio` (select, Frame ratio); options: Square, Landscape, Portrait
- `#zoom` (input, Zoom)
- `#x` (input, Horizontal position)
- `#export` (button, Export crop)

## Feedback to verify

- `#summary` (span)
- `#frame` (div)
- `#photo` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 3/4 · 150%. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native select/range controls; summary reports ratio/zoom, export reports x. At 100% zoom origin changes may have little effect: it positions scaling rather than moving a frame.

Repeat the walkthrough at 930, 390 and 320 CSS pixels. At narrow widths and 200% zoom check reading order, focus visibility, meaningful text and control reachability. When the model recreates dynamic nodes, note whether focus is retained or must be moved using Tab. Automated tests cover interaction and horizontal overflow; this does not assert complete screen-reader or WCAG conformance. Report observed problems with exact focus transition and expected state.
