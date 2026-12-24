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

## State transitions and invariants

Waiting queue contains objects id/item with incrementing IDs. Completion shifts first item into history; undo prepends the latest completed item.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 WAITING |
| Example assertion target | #summary |
| Example expected text | 1 WAITING |
| Export boundary | No order service, real purchase or export. |

Private in-page state is not an exported API. Treat selectors and displayed summary as observable integration points. A changed default, label or option needs coordinated updates to actual UI, DOM contract, typed selector definitions, fixture and independent behavioral tests. Never revise expected state just to hide a regression.
