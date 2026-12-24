# Dessert Labels: data and state

Preview a set of printable fictional dessert-name cards and their token labels.

Initial summary: **0 LABELS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#name` (input, Dessert name)
- `#value` (input, Token value)
- `#add` (button, Add label)

## Application outputs

- `#summary` (span)
- `#labels` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1 LABELS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Array of name/value pairs. Name trimmed and case-insensitively unique; value integer from one through twenty. Remove deletes row.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 LABELS |
| Example assertion target | #summary |
| Example expected text | 1 LABELS |
| Export boundary | No export; fictional token labels only. |

Private in-page state is not an exported API. Treat selectors and displayed summary as observable integration points. A changed default, label or option needs coordinated updates to actual UI, DOM contract, typed selector definitions, fixture and independent behavioral tests. Never revise expected state just to hide a regression.
