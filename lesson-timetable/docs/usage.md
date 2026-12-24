# Lesson Timetable: usage

Schedule fictional study and club sessions with start/end times and overlap detection.

## Quick walkthrough

Add original photo club session, then another non-overlapping fictional session.

1. Activate `#add`.
2. Set `#subject` to `Study club`.
3. Set `#start` to `16:00`.
4. Set `#end` to `16:30`.
5. Activate `#add`.

The sample should display **2 SESSIONS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Explore the validation boundary

Add 15:00–15:30, try overlapping session: rejected. Add 16:00–16:30 accepted; adjacent 15:30–16:00 also valid. Reversed times invalid.

The executable sample checks the representative outcome **2 SESSIONS**; this extended walkthrough covers related state transitions and recovery. Run it in the standalone panel, comparing intermediate feedback at every step rather than using decoration as proof of behavior.

### Scope

No export or external calendar. This is unofficial local demonstration software, not a connected café, school or publishing service.
