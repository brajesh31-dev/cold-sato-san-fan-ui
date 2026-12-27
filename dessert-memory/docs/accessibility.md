# Dessert Memory: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#reset` (button, Restart game)

## Feedback to verify

- `#summary` (span)
- `#cards` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 1/4 PAIRS · 1 MOVES. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Buttons have numbered aria-label and revealed name. Enter/Space; check focus when match disables focused card. Re-clicking the only open card does not count; after a mismatch, the next enabled card activation starts a new attempt and can be one of the mismatched positions. The fixed deck is reproducible.

Repeat the walkthrough at 930, 390 and 320 CSS pixels. At narrow widths and 200% zoom check reading order, focus visibility, meaningful text and control reachability. When the model recreates dynamic nodes, note whether focus is retained or must be moved using Tab. Automated tests cover interaction and horizontal overflow; this does not assert complete screen-reader or WCAG conformance. Report observed problems with exact focus transition and expected state.
