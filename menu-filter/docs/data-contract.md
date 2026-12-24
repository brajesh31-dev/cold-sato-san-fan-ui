# Menu Filter: data and state

Filter a fictional café menu by item category and name, with a visible match count. No dietary guidance.

Initial summary: **5 ITEMS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#search` (input, Search menu)
- `#cat` (select, Category); options: All, Pastry, Drink, Cookie

## Application outputs

- `#summary` (span)
- `#menu` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1 ITEMS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
