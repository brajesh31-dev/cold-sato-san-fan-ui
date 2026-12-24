# Polaroid Caption: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#caption` (input, Caption)
- `#date` (input, Date)
- `#align` (select, Alignment); options: left, center, right

## Feedback to verify

- `#summary` (span)
- `#print` (div)
- `#shot` (div)
- `#caption-out` (p)
- `#date-out` (small)
- `#status` (p, role=status)

In the sample, `#caption-out` must expose Sweet afternoon. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Labeled text, date and alignment controls; verify preview text/reading order. Date format varies in browser UI; underlying value ISO; no timezone conversion.

Repeat the walkthrough at 930, 390 and 320 CSS pixels. At narrow widths and 200% zoom check reading order, focus visibility, meaningful text and control reachability. When the model recreates dynamic nodes, note whether focus is retained or must be moved using Tab. Automated tests cover interaction and horizontal overflow; this does not assert complete screen-reader or WCAG conformance. Report observed problems with exact focus transition and expected state.
