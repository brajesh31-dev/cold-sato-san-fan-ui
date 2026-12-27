# Lesson Timetable: data and state

Schedule fictional study and club sessions with start/end times and overlap detection.

Initial summary: **0 SESSIONS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#subject` (input, Subject)
- `#start` (input, Start)
- `#end` (input, End)
- `#add` (button, Schedule session)

## Application outputs

- `#summary` (span)
- `#schedule` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `2 SESSIONS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Array subject/start/end. Trim subject; require times and start<end. Overlap when proposed start<existing end AND proposed end>existing start; order by start.

Touching endpoints are allowed: 09:00–10:00 and 10:00–11:00 do not overlap. Equal or reversed times are rejected, so no overnight sessions. Successful add preserves inputs and does not clear a previous invalid/overlap message; the rows and count indicate the actual result.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 SESSIONS |
| Example assertion target | #summary |
| Example expected text | 2 SESSIONS |
| Export boundary | No export or external calendar. |

Private in-page state is not an exported API. Treat selectors and displayed summary as observable integration points. A changed default, label or option needs coordinated updates to actual UI, DOM contract, typed selector definitions, fixture and independent behavioral tests. Never revise expected state just to hide a regression.
