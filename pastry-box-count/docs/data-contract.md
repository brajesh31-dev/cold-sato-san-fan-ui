# Pastry Box Count: data and state

Calculate imaginary paper packaging boxes for dessert photo tokens, including spare spaces. Not dietary advice.

Initial summary: **VALID**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#count` (input, Photo dessert tokens)
- `#cap` (input, Spaces per box)

## Application outputs

- `#summary` (span)
- `#result` (div)
- `#spaces` (div)
- `#status` (p, role=status)

The executable example expects `#spaces` to become `0 spare spaces`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Unlike plain numeric coercion, the original runtime explicitly treats blank count as NaN; zero is valid and yields zero boxes and zero spare spaces. Capacity must be an integer 1–12; invalid inputs replace result with an em dash, clear spare-space text and mark INVALID. Round boxes upward, then calculate unused capacity as boxes × capacity minus count. This is a fictional counting model, not real food packaging, capacity or handling guidance.

## State transitions and invariants

Count integer 0–100 inclusive, capacity integer 1–12. Boxes=ceil(count/capacity); spare=boxes×capacity−count. Invalid fields clear result and report INVALID.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | VALID |
| Example assertion target | #spaces |
| Example expected text | 0 spare spaces |
| Export boundary | No export or real packaging advice. |

Private in-page state is not an exported API. Treat selectors and displayed summary as observable integration points. A changed default, label or option needs coordinated updates to actual UI, DOM contract, typed selector definitions, fixture and independent behavioral tests. Never revise expected state just to hide a regression.
