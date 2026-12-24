# Craft Supply Inventory: data and state

Reserve and return sample classroom craft materials with fixed stock limits.

Initial summary: **15 AVAILABLE**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#item` (select, Material); options: Paper, Ribbon, Photo sleeves
- `#reserve` (button, Reserve one)
- `#return` (button, Return one)

## Application outputs

- `#summary` (span)
- `#stock` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `14 AVAILABLE`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
