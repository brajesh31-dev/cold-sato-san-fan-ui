# Print Sheet Layout: data and state

Lay out decorative sample print thumbnails into two or three columns, change spacing, and preview the selected page grid.

Initial summary: **6 PRINTS · 2 COLUMNS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#cols` (select, Columns); options: Two, Three
- `#gap` (input, Spacing)
- `#count` (input, Print count)

## Application outputs

- `#summary` (span)
- `#prints` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `7 PRINTS · 3 COLUMNS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Only count is explicitly validated (integer1–9), with blank becoming zero invalid; invalid clears print children and marks INVALID, leaving prior CSS grid settings intact. Native column/gap selectors provide the normal bounds. Each item reuses the same source background with positions cycling 0%,50%,100% center; these are numbered preview tiles, not distinct imported photographs or physical print sheets. CSS includes the artwork URL; no raster delivery or printing, source-gallery-only.

## State transitions and invariants

Count integer 1–9 makes numbered cards; columns select sets repeat(c,minmax(0,1fr)), gap sets px. Invalid count empties preview.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 6 PRINTS · 2 COLUMNS |
| Example assertion target | #summary |
| Example expected text | 7 PRINTS · 3 COLUMNS |
| Export boundary | No PDF or print export; preview uses three repeating image crop positions. |

Private in-page state is not an exported API. Treat selectors and displayed summary as observable integration points. A changed default, label or option needs coordinated updates to actual UI, DOM contract, typed selector definitions, fixture and independent behavioral tests. Never revise expected state just to hide a regression.
