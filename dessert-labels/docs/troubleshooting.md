# Dessert Labels: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Try adding the same Berry tart label twice. Duplicate labels are rejected.

Expected result: `#summary` contains `1 LABELS`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/dessert-labels.webp` exists in the illustrated source checkout; this is an illustrated source asset, not a new package asset. The verified GitHub v0.1.1 edition ships exact original JS/CSS and existing audited type-only declarations with package/license metadata. No HTML, illustrations, other media, examples, fixtures or neutral SVG substitutions are included; permitted compatible markup and visuals must be supplied by the integrator. Historical v0.1.0 artifacts remain unchanged; source and Pages keep existing artwork and rights notices. Public npm submission is deferred.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=dessert-labels node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## Diagnose the component's state boundary

Names are trimmed, and uniqueness compares lowercase forms; surrounding spaces and case cannot create a second identical label. Values must be integers from 1 to 20, including after numeric coercion. Successful add does not reset the fields or clear a previous invalid/duplicate status; check actual list and count.

Native text and number inputs and named removal buttons. Invalid/duplicate label must appear as feedback and unchanged count. This is label preview, not a printer.

Start with unmodified standalone page and use its [worked scenario](../examples/scenario.json). Compare summary against expected state, inspect the actual value/selection, and check whether a rejected or disabled action was intentional. If the example works but the host integration does not, check same-origin HTTP and required sibling paths. Reproduce CSS changes using the original design to distinguish rendering from model behavior.

A useful report includes commit, component name, targeted control, actions, expected and observed feedback, and viewport. Use fictional inputs only; route sensitive vulnerability disclosures to the private process in [SECURITY](../../SECURITY.md).
