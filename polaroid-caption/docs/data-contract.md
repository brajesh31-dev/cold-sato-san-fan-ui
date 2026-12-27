# Polaroid Caption: data and state

Edit a real caption and date below an original café illustration on a decorative photo print, with alignment and an immediate print preview.

Initial summary: **PRINT READY**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#caption` (input, Caption)
- `#date` (input, Date)
- `#align` (select, Alignment); options: left, center, right

## Application outputs

- `#summary` (span)
- `#print` (div)
- `#shot` (div)
- `#caption-out` (p)
- `#date-out` (small)
- `#status` (p, role=status)

The executable example expects `#caption-out` to become `Sweet afternoon`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Preview mirrors native title/date raw text values and sets textAlign. Readiness trims only caption for presence and checks nonempty native date; time zone is not converted and visual date follows the native field ISO value. PRINT READY means presence only, not printer readiness, validated event or actual output. Exact original CSS references the local source illustration, holding the component from proposed v0.1.1; no image export.

## State transitions and invariants

Caption, ISO date and alignment copied into preview. TextContent renders string, not markup. PRINT READY requires trimmed caption and nonempty date.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | PRINT READY |
| Example assertion target | #caption-out |
| Example expected text | Sweet afternoon |
| Export boundary | No export, real print action or posting. |

Private in-page state is not an exported API. Treat selectors and displayed summary as observable integration points. A changed default, label or option needs coordinated updates to actual UI, DOM contract, typed selector definitions, fixture and independent behavioral tests. Never revise expected state just to hide a regression.
