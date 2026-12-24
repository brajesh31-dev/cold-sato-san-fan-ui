# School Reading List: data and state

Organize a sample school library reading list, toggle completion and filter unread or completed titles.

Initial summary: **0/4 READ**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#filter` (select, Filter); options: All, Read, Unread
- `#clear` (button, Reset list)

## Application outputs

- `#summary` (span)
- `#books` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1/4 READ`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
