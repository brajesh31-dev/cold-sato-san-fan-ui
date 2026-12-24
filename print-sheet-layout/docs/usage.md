# Print Sheet Layout: usage

Lay out decorative sample print thumbnails into two or three columns, change spacing, and preview the selected page grid.

## Quick walkthrough

Set three columns and seven sample prints; the actual decorative thumbnail grid reflows.

1. Set `#cols` to `3`.
2. Set `#count` to `7`.

The sample should display **7 PRINTS · 3 COLUMNS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Explore the validation boundary

Three columns, seven prints => exactly seven cards. Change gap: count unchanged. Count zero or ten invalid; restore six.

The executable sample checks the representative outcome **7 PRINTS · 3 COLUMNS**; this extended walkthrough covers related state transitions and recovery. Run it in the standalone panel, comparing intermediate feedback at every step rather than using decoration as proof of behavior.

### Scope

No PDF or print export; preview uses three repeating image crop positions. This is unofficial local demonstration software, not a connected café, school or publishing service.
