# Counter Tickets: usage

Create fictional café counter tickets, mark the next ticket ready and undo completion.

## Quick walkthrough

Create Tea and Cake tickets, mark Tea ready, leaving Cake in the queue. Undo restores Tea.

1. Activate `#add`.
2. Set `#item` to `Cake`.
3. Activate `#add`.
4. Activate `#done`.

The sample should display **1 WAITING** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Explore the validation boundary

Add Tea and Cake, mark next ready; Cake remains. Undo restores Tea at front. Complete both, undo twice; original order returns.

The executable sample checks the representative outcome **1 WAITING**; this extended walkthrough covers related state transitions and recovery. Run it in the standalone panel, comparing intermediate feedback at every step rather than using decoration as proof of behavior.

### Scope

No order service, real purchase or export. This is unofficial local demonstration software, not a connected café, school or publishing service.
