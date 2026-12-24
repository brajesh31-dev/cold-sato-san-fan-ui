# Photo Contact Sheet: usage

Select fictional café photo proofs, mark favorites and export a contact-sheet selection.

## Quick walkthrough

Choose Berry cake and Tea cup and view only selected proofs.

1. Activate `#proofs button:nth-child(2)`.
2. Activate `#proofs button:nth-child(3)`.
3. Activate `#only`.

The sample should display **2/6 SELECTED** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Explore the validation boundary

Choose Berry cake and Tea cup, toggle Only selected: two buttons, summary 2/6. Uncheck: six visible, original two still pressed. Clear choices to disable export.

The executable sample checks the representative outcome **2/6 SELECTED**; this extended walkthrough covers related state transitions and recovery. Run it in the standalone panel, comparing intermediate feedback at every step rather than using decoration as proof of behavior.

### Scope

photo-proofs.json exports selected name strings, not image files. This is unofficial local demonstration software, not a connected café, school or publishing service.
