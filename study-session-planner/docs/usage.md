# Study Session Planner: usage

Build an imaginary study session plan with assigned study task cards and a daily time budget. No health advice.

## Quick walkthrough

Add a twenty-minute sample task and reduce the daily budget to fifteen; the over-budget indicator updates.

1. Activate `#add`.
2. Set `#budget` to `15`.

The sample should display **20/15 MINUTES · OVER** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Explore the validation boundary

Add default Read notes 20: 20/60. Budget 15 gives 20/15 OVER. Empty task or 121 min rejected. Remove task to see zero.

The executable sample checks the representative outcome **20/15 MINUTES · OVER**; this extended walkthrough covers related state transitions and recovery. Run it in the standalone panel, comparing intermediate feedback at every step rather than using decoration as proof of behavior.

### Scope

No timer, reminder, persistence or export. This is unofficial local demonstration software, not a connected café, school or publishing service.
