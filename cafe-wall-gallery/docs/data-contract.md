# Cafe Wall Gallery: data and state

Arrange original café illustration frames into a local wall layout, changing each frame position and palette.

Initial summary: **4 FRAMES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#frame` (select, Frame); options: 1, 2, 3, 4
- `#mat` (select, Mat); options: Blue, Pink, Cream
- `#apply` (button, Apply mat)
- `#swap` (button, Swap with next)

## Application outputs

- `#summary` (span)
- `#wall` (div)
- `#status` (p, role=status)

The executable example expects `#wall .wallprint:nth-child(2)` to become `Print 1`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
