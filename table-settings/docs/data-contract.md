# Table Settings: data and state

Arrange distinct decorative table-setting tokens in four imaginary table places.

Initial summary: **0/4 SET**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#setting` (select, Setting); options: Blue plate, Pink plate, Cream plate, Clear
- `#reset` (button, Clear all)

## Application outputs

- `#summary` (span)
- `#table` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `2/4 SET`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
