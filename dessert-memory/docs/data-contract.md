# Dessert Memory: data and state

Match four original dessert-themed card pairs with keyboard access, attempt counting and restart.

Initial summary: **0/4 PAIRS · 0 MOVES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#reset` (button, Restart game)

## Application outputs

- `#summary` (span)
- `#cards` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1/4 PAIRS · 1 MOVES`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
