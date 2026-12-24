# Photo Club Roster: usage

Register fictional club members for photography roles, with distinct role assignment and removable entries.

## Quick walkthrough

Assign Koharu as print editor and Sota as caption writer, keeping roles distinct.

1. Activate `#assign`.
2. Set `#member` to `Sota`.
3. Set `#role` to `Caption writer`.
4. Activate `#assign`.

The sample should display **2 ASSIGNED** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Explore the validation boundary

Assign Koharu Print editor. Try Sota same role: rejected. Assign Sota Caption writer: two. Change Koharu to Album curator: still two.

The executable sample checks the representative outcome **2 ASSIGNED**; this extended walkthrough covers related state transitions and recovery. Run it in the standalone panel, comparing intermediate feedback at every step rather than using decoration as proof of behavior.

### Scope

No export or personal directory. This is unofficial local demonstration software, not a connected café, school or publishing service.
