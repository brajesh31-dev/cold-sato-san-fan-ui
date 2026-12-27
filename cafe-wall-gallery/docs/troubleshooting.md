# Cafe Wall Gallery: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Apply a pink mat and swap the selected frame to the next position. The original first print moves to the second slot.

Expected result: `#wall .wallprint:nth-child(2)` contains `Print 1`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/cafe-wall-gallery.webp` exists in the illustrated source checkout; this is an illustrated source asset, not a new package asset. Cafe Wall Gallery is held source-only for this new edition because its exact CSS references the existing WebP illustration asset. No new registry installation is offered for this chapter; the historical v0.1.0 artifacts, illustrated source and Pages retain the existing rights notices.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=cafe-wall-gallery node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## Diagnose the component's state boundary

Frame options display 1–4 but their actual values are 0–3. Selecting a frame or swapping never synchronizes the independent mat selector to the stored mat. Apply uses the current mat value (blue/pink/cream), regardless of the selected print’s previous mat; after a swap the selected position stays fixed while the print and its stored mat move together.

Native frame/mat selects and Apply/Swap; print labels readable. Frame selector is position, not print ID; after swap first contains former second. No drag imagined.

Start with unmodified standalone page and use its [worked scenario](../examples/scenario.json). Compare summary against expected state, inspect the actual value/selection, and check whether a rejected or disabled action was intentional. If the example works but the host integration does not, check same-origin HTTP and required sibling paths. Reproduce CSS changes using the original design to distinguish rendering from model behavior.

A useful report includes commit, component name, targeted control, actions, expected and observed feedback, and viewport. Use fictional inputs only; route sensitive vulnerability disclosures to the private process in [SECURITY](../../SECURITY.md).
