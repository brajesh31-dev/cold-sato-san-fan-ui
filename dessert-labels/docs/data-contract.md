# Dessert Labels: data and state

Preview a set of printable fictional dessert-name cards and their token labels.

Initial summary: **0 LABELS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#name` (input, Dessert name)
- `#value` (input, Token value)
- `#add` (button, Add label)

## Application outputs

- `#summary` (span)
- `#labels` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1 LABELS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
