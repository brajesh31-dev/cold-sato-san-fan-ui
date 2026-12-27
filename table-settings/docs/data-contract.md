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

## Source-specific edge behavior

Selecting a color does not alter a place until its generated button is activated. Selecting the Clear option (native value 0) and clicking can unset a place; changing the color of an already occupied place does not raise count. Reset clears all four places while retaining current selected setting. Render recreates buttons and explicitly focuses the clicked replacement. No real table reservation, meal service or order.

## State transitions and invariants

Four numeric slots: zero empty, one blue, two pink, three cream. Clicking a slot replaces only that slot with selected token; reset clears all.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0/4 SET |
| Example assertion target | #summary |
| Example expected text | 2/4 SET |
| Export boundary | No export; fictional decorative preferences. |

Private in-page state is not an exported API. Treat selectors and displayed summary as observable integration points. A changed default, label or option needs coordinated updates to actual UI, DOM contract, typed selector definitions, fixture and independent behavioral tests. Never revise expected state just to hide a regression.
