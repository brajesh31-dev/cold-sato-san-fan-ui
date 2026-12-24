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
