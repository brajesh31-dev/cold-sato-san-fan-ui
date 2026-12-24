# Flower Bunting: data and state

Design decorative paper bunting with alternating flower and pennant motifs for a café photo backdrop.

Initial summary: **6 FLOWER FLAGS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#count` (input, Flags)
- `#color` (input, Paper color)
- `#motif` (select, Motif); options: Flower, Triangle

## Application outputs

- `#summary` (span)
- `#bunting` (svg)
- `#status` (p, role=status)

The executable example expects `#summary` to become `8 TRIANGLE FLAGS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Count and color define groups along SVG curve. Triangle appends polygon per group; Flower circles. Input event listener rebuilds preview.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 6 FLOWER FLAGS |
| Example assertion target | #summary |
| Example expected text | 8 TRIANGLE FLAGS |
| Export boundary | No export or physical crafting specification. |

Private in-page state is not an exported API. Treat selectors and displayed summary as observable integration points. A changed default, label or option needs coordinated updates to actual UI, DOM contract, typed selector definitions, fixture and independent behavioral tests. Never revise expected state just to hide a regression.
