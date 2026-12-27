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

## Source-specific edge behavior

Selected filter affects visible rows only; the summary always counts completed titles over all four. Clear empties completion Set, preserves filter, and can leave Read view empty until selecting All/Unread. Toggle or filter rebuilds checkbox DOM without explicit focus restoration. Checking in Unread or unchecking in Read immediately removes the row. No real reading or lending records.

## State transitions and invariants

Four fixed titles, Set stores completed title strings. All/Read/Unread filters; summary read/all, not visible count. Clear empties completion.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0/4 READ |
| Example assertion target | #summary |
| Example expected text | 1/4 READ |
| Export boundary | No export or real student record. |

Private in-page state is not an exported API. Treat selectors and displayed summary as observable integration points. A changed default, label or option needs coordinated updates to actual UI, DOM contract, typed selector definitions, fixture and independent behavioral tests. Never revise expected state just to hide a regression.
