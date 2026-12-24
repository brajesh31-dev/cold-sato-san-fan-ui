# Counter Tickets: data and state

Create fictional café counter tickets, mark the next ticket ready and undo completion.

Initial summary: **0 WAITING**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#item` (select, Sample item); options: Tea, Cake, Cookie
- `#add` (button, Add ticket)
- `#done` (button, Ready first)
- `#undo` (button, Undo completion)

## Application outputs

- `#summary` (span)
- `#tickets` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1 WAITING`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
