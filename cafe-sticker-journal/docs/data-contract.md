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

## State transitions and invariants

Array date/caption/sticker; date and trimmed caption required. Save appends then clears caption. Search lowercases substring; removal by object identity; export all entries.

Search is case-insensitive but not trimmed; spaces remain part of the query. Successful Save clears caption only, preserves date/sticker and search, so the newly saved record may remain hidden by the current filter. Export is enabled by total saved records, not visible matches; an earlier validation message remains until overwritten or reload.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0/0 NOTES |
| Example assertion target | #summary |
| Example expected text | 0/1 NOTES |
| Export boundary | cafe-sticker-journal.json contains date,caption,sticker records. |

Private in-page state is not an exported API. Treat selectors and displayed summary as observable integration points. A changed default, label or option needs coordinated updates to actual UI, DOM contract, typed selector definitions, fixture and independent behavioral tests. Never revise expected state just to hide a regression.
