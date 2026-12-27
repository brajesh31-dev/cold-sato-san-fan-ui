# Cafe Wall Gallery: data and state

Arrange original café illustration frames into a local wall layout, changing each frame position and palette.

Initial summary: **4 FRAMES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#frame` (select, Frame); options: 1, 2, 3, 4
- `#mat` (select, Mat); options: Blue, Pink, Cream
- `#apply` (button, Apply mat)
- `#swap` (button, Swap with next)

## Application outputs

- `#summary` (span)
- `#wall` (div)
- `#status` (p, role=status)

The executable example expects `#wall .wallprint:nth-child(2)` to become `Print 1`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Four id/mat records: 1 blue,2 cream,3 pink,4 cream. Frame select targets position, Apply mutates mat, Swap exchanges with following record; photo follows id.

Frame options display 1–4 but their actual values are 0–3. Selecting a frame or swapping never synchronizes the independent mat selector to the stored mat. Apply uses the current mat value (blue/pink/cream), regardless of the selected print’s previous mat; after a swap the selected position stays fixed while the print and its stored mat move together.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 4 FRAMES |
| Example assertion target | #wall .wallprint:nth-child(2) |
| Example expected text | Print 1 |
| Export boundary | No export; local layout resets. |

Private in-page state is not an exported API. Treat selectors and displayed summary as observable integration points. A changed default, label or option needs coordinated updates to actual UI, DOM contract, typed selector definitions, fixture and independent behavioral tests. Never revise expected state just to hide a regression.
