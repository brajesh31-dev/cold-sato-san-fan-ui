# Photo Border: data and state

Preview a real decorative photo frame with border color, width and corner radius around original café art.

Initial summary: **8PX MAT · 0PX CORNER**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#color` (input, Mat color)
- `#width` (input, Border width)
- `#radius` (input, Corner radius)

## Application outputs

- `#summary` (span)
- `#border` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `20PX MAT · 30PX CORNER`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
