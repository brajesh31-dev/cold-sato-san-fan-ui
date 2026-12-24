# Pastry Box Count: usage

Calculate imaginary paper packaging boxes for dessert photo tokens, including spare spaces. Not dietary advice.

## Quick walkthrough

Choose 12 imaginary dessert photo tokens while capacity is six; two complete boxes have zero spare spaces.

1. Set `#count` to `12`.

The sample should display **0 spare spaces** at `#spaces`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Explore the validation boundary

17/6 gives three boxes and one spare; change count to 12 gives two and zero spare. Capacity zero is invalid; count zero with valid capacity gives zero boxes.

The executable sample checks the representative outcome **0 spare spaces**; this extended walkthrough covers related state transitions and recovery. Run it in the standalone panel, comparing intermediate feedback at every step rather than using decoration as proof of behavior.

### Scope

No export or real packaging advice. This is unofficial local demonstration software, not a connected café, school or publishing service.
