# Pastry Crop Frame: data and state

Preview a genuine crop of the original still-life illustration using frame ratio, zoom and horizontal position; export the crop settings.

Initial summary: **1/1 · 100%**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#ratio` (select, Frame ratio); options: Square, Landscape, Portrait
- `#zoom` (input, Zoom)
- `#x` (input, Horizontal position)
- `#export` (button, Export crop)

## Application outputs

- `#summary` (span)
- `#frame` (div)
- `#photo` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `3/4 · 150%`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
