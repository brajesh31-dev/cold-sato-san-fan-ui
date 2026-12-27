# Study Session Planner: data and state

Build an imaginary study session plan with assigned study task cards and a daily time budget. No health advice.

Initial summary: **0/60 MINUTES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#task` (input, Task)
- `#minutes` (input, Minutes)
- `#budget` (input, Time budget)
- `#add` (button, Add task)

## Application outputs

- `#summary` (span)
- `#tasks` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `20/15 MINUTES · OVER`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Budget blank becomes zero and is invalid, yet existing tasks remain listed. Add validates trimmed nonempty task and integer duration1–120; invalid budget alone does not block Add and tasks may exceed the target (OVER). No duplicate-task rejection or clearing input on success. A failed Add status can remain stale after later success/removal; drawer updates summary not status. Row rebuild has no explicit focus restoration. Fictional local minute arithmetic only, no timer, notifications or real scheduling.

## State transitions and invariants

Array task/minutes, title trimmed, integer minutes 1–120, budget integer 1–240. Sum; OVER when total exceeds budget, not a hard rejection.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0/60 MINUTES |
| Example assertion target | #summary |
| Example expected text | 20/15 MINUTES · OVER |
| Export boundary | No timer, reminder, persistence or export. |

Private in-page state is not an exported API. Treat selectors and displayed summary as observable integration points. A changed default, label or option needs coordinated updates to actual UI, DOM contract, typed selector definitions, fixture and independent behavioral tests. Never revise expected state just to hide a regression.
