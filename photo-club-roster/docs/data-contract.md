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
