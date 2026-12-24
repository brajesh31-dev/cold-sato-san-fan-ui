# Cafe Sticker Journal: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#date` (input, Date)
- `#caption` (textarea, Caption)
- `#sticker` (select, Sticker); options: ✿, ♡, ✧
- `#save` (button, Save note)
- `#search` (input, Search)
- `#export` (button, Export journal)

## Feedback to verify

- `#summary` (span)
- `#entries` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 0/1 NOTES. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Date/caption/sticker selects, Save, search and named Remove. Filter summary visible/total; exported rows include hidden examples. Use fictional text only.

Repeat the walkthrough at 930, 390 and 320 CSS pixels. At narrow widths and 200% zoom check reading order, focus visibility, meaningful text and control reachability. When the model recreates dynamic nodes, note whether focus is retained or must be moved using Tab. Automated tests cover interaction and horizontal overflow; this does not assert complete screen-reader or WCAG conformance. Report observed problems with exact focus transition and expected state.
