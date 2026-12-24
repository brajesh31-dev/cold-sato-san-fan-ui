# Menu Filter: usage

Filter a fictional café menu by item category and name, with a visible match count. No dietary guidance.

## Quick walkthrough

Filter to Pastry and search for tart. Exactly one fictional menu item matches.

1. Set `#cat` to `Pastry`.
2. Set `#search` to `tart`.

The sample should display **1 ITEMS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Explore the validation boundary

Set Pastry: two matches. Enter TART surrounded by spaces: one match. Select Drink while text remains: zero. Clear text: Tea and Cocoa appear.

The executable sample checks the representative outcome **1 ITEMS**; this extended walkthrough covers related state transitions and recovery. Run it in the standalone panel, comparing intermediate feedback at every step rather than using decoration as proof of behavior.

### Scope

No export; fixed fictional menu array is unchanged. This is unofficial local demonstration software, not a connected café, school or publishing service.
