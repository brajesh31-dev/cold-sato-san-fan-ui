# Dessert Memory: usage

Match four original dessert-themed card pairs with keyboard access, attempt counting and restart.

## Quick walkthrough

Reveal the fixed first matching dessert pair; one move and one pair are counted.

1. Activate `[aria-label="Card 1"]`.
2. Activate `[aria-label="Card 6"]`.

The sample should display **1/4 PAIRS · 1 MOVES** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Explore the validation boundary

Reveal Card 1 and Card 6: one pair/one move. Reveal mismatched pair: moves increase, pairs unchanged; next reveal replaces open pair. Reset 0/4 and zero moves.

The executable sample checks the representative outcome **1/4 PAIRS · 1 MOVES**; this extended walkthrough covers related state transitions and recovery. Run it in the standalone panel, comparing intermediate feedback at every step rather than using decoration as proof of behavior.

### Scope

No leaderboard, timed contest or export. This is unofficial local demonstration software, not a connected café, school or publishing service.
