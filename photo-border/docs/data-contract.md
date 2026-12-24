# Photo Border: data and state

Preview a real decorative photo frame with border color, width and corner radius around original café art.

Initial summary: **8PX MAT · 0PX CORNER**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#color` (input, Mat color)
- `#width` (input, Border width)
- `#radius` (input, Corner radius)

## Application outputs

- `#summary` (span)
- `#border` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `20PX MAT · 30PX CORNER`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Color, width and radius inputs set CSS border of same frame. Width/radius in px mirrored in status.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 8PX MAT · 0PX CORNER |
| Example assertion target | #summary |
| Example expected text | 20PX MAT · 30PX CORNER |
| Export boundary | No export; temporary visual frame only. |

Private in-page state is not an exported API. Treat selectors and displayed summary as observable integration points. A changed default, label or option needs coordinated updates to actual UI, DOM contract, typed selector definitions, fixture and independent behavioral tests. Never revise expected state just to hide a regression.
