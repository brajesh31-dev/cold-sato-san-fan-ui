# Cafe Token Receipt: data and state

Compose a sample café receipt with fictional token-valued menu items, editable quantities and downloadable JSON. No payments or real transactions.

Initial summary: **0 ITEMS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#item` (select, Menu item); options: Tea, Cookie, Cake
- `#add` (button, Add item)
- `#export` (button, Export receipt)

## Application outputs

- `#summary` (span)
- `#lines` (div)
- `#total` (div)
- `#status` (p, role=status)

The executable example expects `#total` to become `4 tokens`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
