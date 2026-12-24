# Classroom Bulletin: usage

Preview a local classroom announcement with title, message and date; no sending or posting.

## Quick walkthrough

Rename the local notice and clear the required message; not ready for preview until complete.

1. Set `#title` to `Cafe photo day`.
2. Set `#message` to ``.

The sample should display **INCOMPLETE** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Explore the validation boundary

Set Cafe photo day title, clear message => INCOMPLETE. Restore message/date => NOTICE READY. Independently verify title, body, date.

The executable sample checks the representative outcome **INCOMPLETE**; this extended walkthrough covers related state transitions and recovery. Run it in the standalone panel, comparing intermediate feedback at every step rather than using decoration as proof of behavior.

### Scope

No export or publication. This is unofficial local demonstration software, not a connected café, school or publishing service.
