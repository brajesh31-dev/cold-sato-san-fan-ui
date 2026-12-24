# Photo Lighting: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#bright` (input, Brightness)
- `#warm` (input, Warmth)
- `#reset` (button, Reset lighting)

## Feedback to verify

- `#summary` (span)
- `#preview` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 125% BRIGHT · 30% WARM. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Range keys operate sliders; text summary verifies state even if color change hard to judge. Preview effect is not actual exposure metadata or source image editing.

Repeat the walkthrough at 930, 390 and 320 CSS pixels. At narrow widths and 200% zoom check reading order, focus visibility, meaningful text and control reachability. When the model recreates dynamic nodes, note whether focus is retained or must be moved using Tab. Automated tests cover interaction and horizontal overflow; this does not assert complete screen-reader or WCAG conformance. Report observed problems with exact focus transition and expected state.
