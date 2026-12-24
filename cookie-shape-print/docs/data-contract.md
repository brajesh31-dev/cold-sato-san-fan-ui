# Cookie Shape Print: data and state

Preview original decorative cookie shapes as a printable paper sticker design, choosing shape, color and number.

Initial summary: **4 CIRCLE STICKERS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#shape` (select, Shape); options: Circle, Star, Heart
- `#color` (input, Color)
- `#count` (input, Count)

## Application outputs

- `#summary` (span)
- `#cookies` (svg)
- `#status` (p, role=status)

The executable example expects `#summary` to become `5 STAR STICKERS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Native shape Circle/Star/Heart, color and count; SVG groups positioned in three columns. Motif is a circle/polygon/path, only decorative.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 4 CIRCLE STICKERS |
| Example assertion target | #summary |
| Example expected text | 5 STAR STICKERS |
| Export boundary | No export or actual printed product. |

Private in-page state is not an exported API. Treat selectors and displayed summary as observable integration points. A changed default, label or option needs coordinated updates to actual UI, DOM contract, typed selector definitions, fixture and independent behavioral tests. Never revise expected state just to hide a regression.
