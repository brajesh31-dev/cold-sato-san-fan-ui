# Photo Lighting: data and state

Preview a real lighting-style effect on the original café still life with brightness and warmth controls.

Initial summary: **100% BRIGHT · 0% WARM**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#bright` (input, Brightness)
- `#warm` (input, Warmth)
- `#reset` (button, Reset lighting)

## Application outputs

- `#summary` (span)
- `#preview` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `125% BRIGHT · 30% WARM`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Brightness and warmth are browser CSS brightness and sepia percentages; not camera exposure, white balance, temperature or optical calibration. Reset writes 100 and 0 then redraws. Source CSS references a fixed local image path. No real photograph processing, external image access or adjusted image download occurs, and the original CSS art dependency keeps the component held from new v0.1.1 distribution.

## State transitions and invariants

Numeric brightness and warmth sliders translate to CSS brightness(percent) sepia(percent). Reset sets 100 and zero, never changes asset.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 100% BRIGHT · 0% WARM |
| Example assertion target | #summary |
| Example expected text | 125% BRIGHT · 30% WARM |
| Export boundary | No export; original illustration remains byte-identical. |

Private in-page state is not an exported API. Treat selectors and displayed summary as observable integration points. A changed default, label or option needs coordinated updates to actual UI, DOM contract, typed selector definitions, fixture and independent behavioral tests. Never revise expected state just to hide a regression.
