# Dessert Memory: data and state

Match four original dessert-themed card pairs with keyboard access, attempt counting and restart.

Initial summary: **0/4 PAIRS · 0 MOVES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#reset` (button, Restart game)

## Application outputs

- `#summary` (span)
- `#cards` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1/4 PAIRS · 1 MOVES`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Fixed sequence Cake,Tea,Cookie,Tart,Cookie,Cake,Tart,Tea; open array, matched index Set, moves increment second distinct reveal. Matched buttons disable. Reset clears all.

Second distinct reveal increments moves. Re-clicking the only open card does nothing. After a mismatch both cards remain shown until the next enabled-card activation, which first clears the open pair; even re-clicking one of those two cards starts a fresh single-card reveal. Reset restores the same fixed deck, not a shuffle.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0/4 PAIRS · 0 MOVES |
| Example assertion target | #summary |
| Example expected text | 1/4 PAIRS · 1 MOVES |
| Export boundary | No leaderboard, timed contest or export. |

Private in-page state is not an exported API. Treat selectors and displayed summary as observable integration points. A changed default, label or option needs coordinated updates to actual UI, DOM contract, typed selector definitions, fixture and independent behavioral tests. Never revise expected state just to hide a regression.
