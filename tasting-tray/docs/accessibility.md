# Tasting Tray: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#slot` (select, Tray space); options: Plate A, Plate B, Plate C
- `#place` (button, Place dessert)
- `#remove` (button, Clear selected plate)
- `#undo` (button, Undo tray edit)
- `#reset` (button, Reset tray)

## Feedback to verify

- `#summary` (span)
- `#desserts` (div)
- `#tray` (div)
- `#total` (div)
- `#status` (p, role=status)

In the sample, `#total` must expose 5/12 tokens. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Choose dessert by its named native button, inspect aria-pressed and focus restoration after redraw; activate a labeled plate or choose a slot and Place. Changing selection alone does not place it. Existing dessert moves instead of duplicating; failed budget validation preserves state.

Repeat the walkthrough at 930, 390 and 320 CSS pixels. At narrow widths and 200% zoom check reading order, focus visibility, meaningful text and control reachability. When the model recreates dynamic nodes, note whether focus is retained or must be moved using Tab. Automated tests cover interaction and horizontal overflow; this does not assert complete screen-reader or WCAG conformance. Report observed problems with exact focus transition and expected state.
