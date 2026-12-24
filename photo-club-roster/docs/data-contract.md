# Photo Club Roster: data and state

Register fictional club members for photography roles, with distinct role assignment and removable entries.

Initial summary: **0 ASSIGNED**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#member` (select, Member); options: Koharu, Sota, Hana, Riku
- `#role` (select, Role); options: Print editor, Caption writer, Album curator, Prop arranger
- `#assign` (button, Assign role)

## Application outputs

- `#summary` (span)
- `#roster` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `2 ASSIGNED`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Object maps fictional member to one role; role cannot be held by another member. Assigning existing member to free new role replaces record.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 ASSIGNED |
| Example assertion target | #summary |
| Example expected text | 2 ASSIGNED |
| Export boundary | No export or personal directory. |

Private in-page state is not an exported API. Treat selectors and displayed summary as observable integration points. A changed default, label or option needs coordinated updates to actual UI, DOM contract, typed selector definitions, fixture and independent behavioral tests. Never revise expected state just to hide a regression.
