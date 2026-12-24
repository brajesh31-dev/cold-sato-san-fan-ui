# Photo Lighting: usage

Preview a real lighting-style effect on the original café still life with brightness and warmth controls.

## Quick walkthrough

Change the preview to 125 percent brightness and thirty percent warmth. Reset returns the neutral view.

1. Set `#bright` to `125`.
2. Set `#warm` to `30`.

The sample should display **125% BRIGHT · 30% WARM** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Explore the validation boundary

Set brightness 125, warmth 30: summary and computed filter match. Reset returns 100% BRIGHT · 0% WARM.

The executable sample checks the representative outcome **125% BRIGHT · 30% WARM**; this extended walkthrough covers related state transitions and recovery. Run it in the standalone panel, comparing intermediate feedback at every step rather than using decoration as proof of behavior.

### Scope

No export; original illustration remains byte-identical. This is unofficial local demonstration software, not a connected café, school or publishing service.
