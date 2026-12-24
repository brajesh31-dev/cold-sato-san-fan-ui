# Polaroid Caption: data and state

Edit a real caption and date below an original café illustration on a decorative photo print, with alignment and an immediate print preview.

Initial summary: **PRINT READY**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#caption` (input, Caption)
- `#date` (input, Date)
- `#align` (select, Alignment); options: left, center, right

## Application outputs

- `#summary` (span)
- `#print` (div)
- `#shot` (div)
- `#caption-out` (p)
- `#date-out` (small)
- `#status` (p, role=status)

The executable example expects `#caption-out` to become `Sweet afternoon`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.
