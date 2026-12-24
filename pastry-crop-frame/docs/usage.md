# Pastry Crop Frame: usage

Preview a genuine crop of the original still-life illustration using frame ratio, zoom and horizontal position; export the crop settings.

## Quick walkthrough

Change the real crop ratio and zoom for the original photo illustration; export crop settings separately.

1. Set `#ratio` to `3/4`.
2. Set `#zoom` to `150`.

The sample should display **3/4 · 150%** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Explore the validation boundary

Choose 3/4, zoom 150, x 20. Summary 3/4 · 150%, image scale(1.5), export x=20. Restore 1/1, 100, 50 for baseline.

The executable sample checks the representative outcome **3/4 · 150%**; this extended walkthrough covers related state transitions and recovery. Run it in the standalone panel, comparing intermediate feedback at every step rather than using decoration as proof of behavior.

### Scope

pastry-crop.json exports ratio,zoom,x metadata, not a cropped bitmap. This is unofficial local demonstration software, not a connected café, school or publishing service.
