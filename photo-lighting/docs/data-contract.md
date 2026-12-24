# Photo Lighting: data and state

Preview a real lighting-style effect on the original café still life with brightness and warmth controls.

Initial summary: **100% BRIGHT · 0% WARM**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#bright` (input, Brightness)
- `#warm` (input, Warmth)
- `#reset` (button, Reset lighting)

## Application outputs

- `#summary` (span)
- `#preview` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `125% BRIGHT · 30% WARM`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
