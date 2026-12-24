# Classroom Bulletin: data and state

Preview a local classroom announcement with title, message and date; no sending or posting.

Initial summary: **NOTICE READY**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#title` (input, Title)
- `#message` (textarea, Message)
- `#date` (input, Date)

## Application outputs

- `#summary` (span)
- `#notice` (div)
- `#title-out` (h3)
- `#message-out` (p)
- `#date-out` (small)
- `#status` (p, role=status)

The executable example expects `#summary` to become `INCOMPLETE`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
