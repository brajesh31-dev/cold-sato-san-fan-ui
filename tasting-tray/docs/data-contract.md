# Tasting Tray: data and state

Compose a café photo tasting tray of three distinct illustrated desserts using fictional token prices and a fixed twelve-token budget. Place, replace, clear and undo tray selections.

Initial summary: **0/3 PLATES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#slot` (select, Tray space); options: Plate A, Plate B, Plate C
- `#place` (button, Place dessert)
- `#remove` (button, Clear selected plate)
- `#undo` (button, Undo tray edit)
- `#reset` (button, Reset tray)

## Application outputs

- `#summary` (span)
- `#desserts` (div)
- `#tray` (div)
- `#total` (div)
- `#status` (p, role=status)

The executable example expects `#total` to become `5/12 tokens`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
