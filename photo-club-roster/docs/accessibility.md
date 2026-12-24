# Photo Club Roster: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#member` (select, Member); options: Koharu, Sota, Hana, Riku
- `#role` (select, Role); options: Print editor, Caption writer, Album curator, Prop arranger
- `#assign` (button, Assign role)

## Feedback to verify

- `#summary` (span)
- `#roster` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 2 ASSIGNED. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Member/role selects, Assign and named removal buttons. Role already assigned status surfaces conflict. Assign same role to same person is not duplicate.

Repeat the walkthrough at 930, 390 and 320 CSS pixels. At narrow widths and 200% zoom check reading order, focus visibility, meaningful text and control reachability. When the model recreates dynamic nodes, note whether focus is retained or must be moved using Tab. Automated tests cover interaction and horizontal overflow; this does not assert complete screen-reader or WCAG conformance. Report observed problems with exact focus transition and expected state.
