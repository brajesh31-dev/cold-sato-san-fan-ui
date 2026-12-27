# Photo Contact Sheet: data and state

Select fictional café photo proofs, mark favorites and export a contact-sheet selection.

Initial summary: **0/6 SELECTED**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#only` (input, unlabeled visual button)
- `#export` (button, Export selection)

## Application outputs

- `#summary` (span)
- `#proofs` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `2/6 SELECTED`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

The names are fixed sample labels, not file inputs or actual photo objects. With selected-only enabled, deselecting a displayed proof removes its button immediately; to restore access to all choices uncheck the filter. Summary counts all selections. The Set preserves selection insertion order for the existing local JSON export, independent of display order, and export is disabled while empty. Rebuilt buttons have no explicit focus restoration. No photo bytes, new images or exports generated.

## State transitions and invariants

Six fixed print names; Set tracks selections. Only-selected filters visible buttons without deleting selections; export converts Set to insertion-order array.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0/6 SELECTED |
| Example assertion target | #summary |
| Example expected text | 2/6 SELECTED |
| Export boundary | photo-proofs.json exports selected name strings, not image files. |

Private in-page state is not an exported API. Treat selectors and displayed summary as observable integration points. A changed default, label or option needs coordinated updates to actual UI, DOM contract, typed selector definitions, fixture and independent behavioral tests. Never revise expected state just to hide a regression.
