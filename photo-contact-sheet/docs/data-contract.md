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
