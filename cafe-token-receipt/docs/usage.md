# Cafe Token Receipt: usage

Compose a sample café receipt with fictional token-valued menu items, editable quantities and downloadable JSON. No payments or real transactions.

## Quick walkthrough

Add Tea twice; the two-unit fictional receipt totals four tokens without any payment.

1. Activate `#add`.
2. Activate `#add`.

The sample should display **4 tokens** at `#total`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Explore the validation boundary

Add Tea twice: four tokens and two items. Add Cake: nine. Remove one Tea: seven. Export, then remove remaining items and confirm export disables.

The executable sample checks the representative outcome **4 tokens**; this extended walkthrough covers related state transitions and recovery. Run it in the standalone panel, comparing intermediate feedback at every step rather than using decoration as proof of behavior.

### Scope

cafe-receipt.json contains array of item,count,tokens; never a payment transaction. This is unofficial local demonstration software, not a connected café, school or publishing service.
