# Menu Poster: data and state

Compose an original sample café menu poster with headline, subtitle, theme and layout. No real menu or submission.

Initial summary: **POSTER READY**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#title` (input, Headline)
- `#sub` (input, Subtitle)
- `#theme` (select, Theme); options: Blue, Pink, Caramel

## Application outputs

- `#summary` (span)
- `#poster` (div)
- `#title-out` (h3)
- `#sub-out` (p)
- `#status` (p, role=status)

The executable example expects `#title-out` to become `Berry Afternoon`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Title/subtitle textContent, theme Blue/Pink/Caramel as data-theme consumed by CSS. Ready requires trimmed title; subtitle optional.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | POSTER READY |
| Example assertion target | #title-out |
| Example expected text | Berry Afternoon |
| Export boundary | No export; decorative preview. |

Private in-page state is not an exported API. Treat selectors and displayed summary as observable integration points. A changed default, label or option needs coordinated updates to actual UI, DOM contract, typed selector definitions, fixture and independent behavioral tests. Never revise expected state just to hide a regression.
