# Cafe Token Receipt: data and state

Compose a sample café receipt with fictional token-valued menu items, editable quantities and downloadable JSON. No payments or real transactions.

Initial summary: **0 ITEMS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#item` (select, Menu item); options: Tea, Cookie, Cake
- `#add` (button, Add item)
- `#export` (button, Export receipt)

## Application outputs

- `#summary` (span)
- `#lines` (div)
- `#total` (div)
- `#status` (p, role=status)

The executable example expects `#total` to become `4 tokens`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Price table Tea=2, Cookie=3 and Cake=5 fictional tokens. Quantity map increments on add, decrements on removal; zero quantity deletes key. Total is sum of price×quantity.

Rows follow the quantity map insertion order. Decrement to zero removes the key; adding that item again puts it at the end. Export preserves the current row order with each row token subtotal (not a separate receipt total field). This is invented token arithmetic, not payment.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 ITEMS |
| Example assertion target | #total |
| Example expected text | 4 tokens |
| Export boundary | cafe-receipt.json contains array of item,count,tokens; never a payment transaction. |

Private in-page state is not an exported API. Treat selectors and displayed summary as observable integration points. A changed default, label or option needs coordinated updates to actual UI, DOM contract, typed selector definitions, fixture and independent behavioral tests. Never revise expected state just to hide a regression.
