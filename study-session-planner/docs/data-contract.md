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
