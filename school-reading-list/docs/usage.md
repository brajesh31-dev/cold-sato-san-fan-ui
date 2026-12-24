# School Reading List: usage

Organize a sample school library reading list, toggle completion and filter unread or completed titles.

## Quick walkthrough

Mark the first sample title read and view only finished titles.

1. Activate `#books input:first-of-type`.
2. Set `#filter` to `Read`.

The sample should display **1/4 READ** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Explore the validation boundary

Mark Cafe stories; Read mode shows one. Unread shows remaining three. Uncheck in Read mode hides that row; Clear resets all.

The executable sample checks the representative outcome **1/4 READ**; this extended walkthrough covers related state transitions and recovery. Run it in the standalone panel, comparing intermediate feedback at every step rather than using decoration as proof of behavior.

### Scope

No export or real student record. This is unofficial local demonstration software, not a connected café, school or publishing service.
