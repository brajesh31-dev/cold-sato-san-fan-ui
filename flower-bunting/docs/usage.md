# Flower Bunting: usage

Design decorative paper bunting with alternating flower and pennant motifs for a café photo backdrop.

## Quick walkthrough

Preview eight decorative triangle flags instead of the starting six flowers.

1. Set `#count` to `8`.
2. Set `#motif` to `Triangle`.

The sample should display **8 TRIANGLE FLAGS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Explore the validation boundary

Count eight, motif Triangle => 8 TRIANGLE FLAGS and eight polygons. Flower => eight flower groups. Change color updates flags, not string.

The executable sample checks the representative outcome **8 TRIANGLE FLAGS**; this extended walkthrough covers related state transitions and recovery. Run it in the standalone panel, comparing intermediate feedback at every step rather than using decoration as proof of behavior.

### Scope

No export or physical crafting specification. This is unofficial local demonstration software, not a connected café, school or publishing service.
