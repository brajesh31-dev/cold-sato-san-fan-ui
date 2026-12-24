# Dessert Labels: usage

Preview a set of printable fictional dessert-name cards and their token labels.

## Quick walkthrough

Try adding the same Berry tart label twice. Duplicate labels are rejected.

1. Activate `#add`.
2. Activate `#add`.

The sample should display **1 LABELS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Explore the validation boundary

Add default Berry tart; attempt BERRY TART twice; duplicate rejected. Enter zero, fraction or blank name; invalid. Remove original then add corrected record.

The executable sample checks the representative outcome **1 LABELS**; this extended walkthrough covers related state transitions and recovery. Run it in the standalone panel, comparing intermediate feedback at every step rather than using decoration as proof of behavior.

### Scope

No export; fictional token labels only. This is unofficial local demonstration software, not a connected café, school or publishing service.
