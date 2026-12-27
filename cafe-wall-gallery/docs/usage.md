# Cafe Wall Gallery: usage

Arrange original café illustration frames into a local wall layout, changing each frame position and palette.

## Quick walkthrough

Apply a pink mat and swap the selected frame to the next position. The original first print moves to the second slot.

1. Set `#mat` to `pink`.
2. Activate `#apply`.
3. Activate `#swap`.

The sample should display **Print 1** at `#wall .wallprint:nth-child(2)`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Explore the validation boundary

First frame pink, Apply; Swap moves Print 1 to second with mat retained. The selected position and mat input do not follow the print. Changing the frame input alone does not load its stored mat. Select fourth position (native value 3), Swap disabled.

The executable sample checks the representative outcome **Print 1**; this extended walkthrough covers related state transitions and recovery. Run it in the standalone panel, comparing intermediate feedback at every step rather than using decoration as proof of behavior.

### Scope

No export; local layout resets. This is unofficial local demonstration software, not a connected café, school or publishing service.
