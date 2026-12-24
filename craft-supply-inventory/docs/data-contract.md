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

## State transitions and invariants

Stock Paper 6, Ribbon 4, Photo sleeves 5, immutable caps. Reserve decrements selected stock; Return increments to cap. Buttons disabled at boundaries.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 15 AVAILABLE |
| Example assertion target | #summary |
| Example expected text | 14 AVAILABLE |
| Export boundary | No actual supplies/warehouse or export. |

Private in-page state is not an exported API. Treat selectors and displayed summary as observable integration points. A changed default, label or option needs coordinated updates to actual UI, DOM contract, typed selector definitions, fixture and independent behavioral tests. Never revise expected state just to hide a regression.
