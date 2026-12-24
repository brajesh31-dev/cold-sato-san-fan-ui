# Tasting Tray: usage

Compose a café photo tasting tray of three distinct illustrated desserts using fictional token prices and a fixed twelve-token budget. Place, replace, clear and undo tray selections.

## Quick walkthrough

Choose Strawberry shortcake and place it in Plate A. Five fictional tokens are counted against the 12-token budget.

1. Activate `[aria-label="Select Strawberry shortcake"]`.
2. Activate `#place`.

The sample should display **5/12 tokens** at `#total`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Explore the validation boundary

Place shortcake then éclair on different plates: ten tokens. Try tart in the final slot; reject at fourteen tokens. Cookie instead yields twelve. Move the cookie, then Undo restores the earlier tray.

The executable sample checks the representative outcome **5/12 tokens**; this extended walkthrough covers related state transitions and recovery. Run it in the standalone panel, comparing intermediate feedback at every step rather than using decoration as proof of behavior.

### Scope

No export; reload clears tray and undo history. This is unofficial local demonstration software, not a connected café, school or publishing service.
