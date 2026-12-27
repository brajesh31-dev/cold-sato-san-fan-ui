# Pastry Crop Frame: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Change the real crop ratio and zoom for the original photo illustration; export crop settings separately.

Expected result: `#summary` contains `3/4 · 150%`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/pastry-crop-frame.webp` exists in the illustrated source checkout; the original CSS also references this WebP, so the component is held out of the proposed new code-only distribution.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=pastry-crop-frame node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## Diagnose the component's state boundary

Native select/range controls; summary reports ratio/zoom, export reports x. At 100% zoom origin changes may have little effect: it positions scaling rather than moving a frame.

Start with unmodified standalone page and use its [worked scenario](../examples/scenario.json). Compare summary against expected state, inspect the actual value/selection, and check whether a rejected or disabled action was intentional. If the example works but the host integration does not, check same-origin HTTP and required sibling paths. Reproduce CSS changes using the original design to distinguish rendering from model behavior.

A useful report includes commit, component name, targeted control, actions, expected and observed feedback, and viewport. Use fictional inputs only; route sensitive vulnerability disclosures to the private process in [SECURITY](../../SECURITY.md).
