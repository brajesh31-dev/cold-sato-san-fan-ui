# Cafe Sticker Journal: data and state

Create fictional café photo notes with date, sticker motif and caption, search saved entries and download the local archive.

Initial summary: **0/0 NOTES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#date` (input, Date)
- `#caption` (textarea, Caption)
- `#sticker` (select, Sticker); options: ✿, ♡, ✧
- `#save` (button, Save note)
- `#search` (input, Search)
- `#export` (button, Export journal)

## Application outputs

- `#summary` (span)
- `#entries` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `0/1 NOTES`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
