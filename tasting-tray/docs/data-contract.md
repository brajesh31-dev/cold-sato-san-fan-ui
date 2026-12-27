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

## Source-specific edge behavior

Selecting a dessert changes selection only, not tray. A plate button sets slot and calls Place. Moving a dessert clears old slot; replacement can discard previous occupant. Proposed snapshot is rejected if total exceeds12 fictional tokens; rejected placements and already-same-plate clicks do not push history. Reset pushes history even on an empty tray; successful clear pushes only when occupied. Undo restores plate array, not dessert/slot selection. Native disabled Undo is its only empty-history guard. Artwork previews rely on fixed original CSS local URL, so v0.1.1 is held. No purchase, food or nutritional guidance, or actual tasting service.

## State transitions and invariants

Five dessert indices with token prices 5, 4, 3, 5, 2; three slots, null is empty. Successful placements, clears and reset save previous tray snapshots. Recomputed total must not exceed twelve.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0/3 PLATES |
| Example assertion target | #total |
| Example expected text | 5/12 tokens |
| Export boundary | No export; reload clears tray and undo history. |

Private in-page state is not an exported API. Treat selectors and displayed summary as observable integration points. A changed default, label or option needs coordinated updates to actual UI, DOM contract, typed selector definitions, fixture and independent behavioral tests. Never revise expected state just to hide a regression.
