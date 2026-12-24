# Craft Supply Inventory: usage

Reserve and return sample classroom craft materials with fixed stock limits.

## Quick walkthrough

Reserve one unit of sample paper from finite stock; Return restores it.

1. Activate `#reserve`.

The sample should display **14 AVAILABLE** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Explore the validation boundary

Reserve Paper once: 14 total. Return gives 15 and disables Return. Reserve Ribbon four times: disabled for Ribbon. Select Paper to see different stock.

The executable sample checks the representative outcome **14 AVAILABLE**; this extended walkthrough covers related state transitions and recovery. Run it in the standalone panel, comparing intermediate feedback at every step rather than using decoration as proof of behavior.

### Scope

No actual supplies/warehouse or export. This is unofficial local demonstration software, not a connected café, school or publishing service.
