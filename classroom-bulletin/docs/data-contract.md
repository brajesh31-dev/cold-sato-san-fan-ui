# Classroom Bulletin: data and state

Preview a local classroom announcement with title, message and date; no sending or posting.

Initial summary: **NOTICE READY**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#title` (input, Title)
- `#message` (textarea, Message)
- `#date` (input, Date)

## Application outputs

- `#summary` (span)
- `#notice` (div)
- `#title-out` (h3)
- `#message-out` (p)
- `#date-out` (small)
- `#status` (p, role=status)

The executable example expects `#summary` to become `INCOMPLETE`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Title/message/date mirrored through textContent. Ready requires both trimmed title and message nonempty and date chosen.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | NOTICE READY |
| Example assertion target | #summary |
| Example expected text | INCOMPLETE |
| Export boundary | No export or publication. |

Private in-page state is not an exported API. Treat selectors and displayed summary as observable integration points. A changed default, label or option needs coordinated updates to actual UI, DOM contract, typed selector definitions, fixture and independent behavioral tests. Never revise expected state just to hide a regression.
