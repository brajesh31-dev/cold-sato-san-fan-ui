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

## State transitions and invariants

Fixed Cake/Pastry, Tart/Pastry, Tea/Drink, Cocoa/Drink, Vanilla cookie/Cookie records. Search trims and lowercases then matches substring; category and search must both match.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 5 ITEMS |
| Example assertion target | #summary |
| Example expected text | 1 ITEMS |
| Export boundary | No export; fixed fictional menu array is unchanged. |

Private in-page state is not an exported API. Treat selectors and displayed summary as observable integration points. A changed default, label or option needs coordinated updates to actual UI, DOM contract, typed selector definitions, fixture and independent behavioral tests. Never revise expected state just to hide a regression.
