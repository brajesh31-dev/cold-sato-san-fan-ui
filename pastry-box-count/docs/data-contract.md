# Pastry Box Count: data and state

Calculate imaginary paper packaging boxes for dessert photo tokens, including spare spaces. Not dietary advice.

Initial summary: **VALID**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#count` (input, Photo dessert tokens)
- `#cap` (input, Spaces per box)

## Application outputs

- `#summary` (span)
- `#result` (div)
- `#spaces` (div)
- `#status` (p, role=status)

The executable example expects `#spaces` to become `0 spare spaces`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
