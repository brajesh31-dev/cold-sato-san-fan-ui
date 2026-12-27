# Pastry Box Count: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Choose 12 imaginary dessert photo tokens while capacity is six; two complete boxes have zero spare spaces.

Expected result: `#spaces` contains `0 spare spaces`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/pastry-box-count.webp` exists in the illustrated source checkout; the proposed exact v0.1.1 code-only artifact intentionally includes no host HTML, raster art or neutral SVG; supply compatible host markup and independently authorized decoration separately.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=pastry-box-count node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## Diagnose the component's state boundary

Native numeric inputs; visible boxes/spare/VALID status. A blank count, decimal or zero capacity is rejected; em dash is not zero.

Start with unmodified standalone page and use its [worked scenario](../examples/scenario.json). Compare summary against expected state, inspect the actual value/selection, and check whether a rejected or disabled action was intentional. If the example works but the host integration does not, check same-origin HTTP and required sibling paths. Reproduce CSS changes using the original design to distinguish rendering from model behavior.

A useful report includes commit, component name, targeted control, actions, expected and observed feedback, and viewport. Use fictional inputs only; route sensitive vulnerability disclosures to the private process in [SECURITY](../../SECURITY.md).
