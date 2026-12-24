# Flower Bunting: data and state

Design decorative paper bunting with alternating flower and pennant motifs for a café photo backdrop.

Initial summary: **6 FLOWER FLAGS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#count` (input, Flags)
- `#color` (input, Paper color)
- `#motif` (select, Motif); options: Flower, Triangle

## Application outputs

- `#summary` (span)
- `#bunting` (svg)
- `#status` (p, role=status)

The executable example expects `#summary` to become `8 TRIANGLE FLAGS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
