# Cafe Sticker Journal: usage

Create fictional café photo notes with date, sticker motif and caption, search saved entries and download the local archive.

## Quick walkthrough

Save the sample note and search for window, hiding the unrelated note without deletion.

1. Activate `#save`.
2. Set `#search` to `window`.

The sample should display **0/1 NOTES** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Explore the validation boundary

Save A quiet cafe.; search window => 0/1 NOTES. Clear to recover. Export shows original caption; add another and remove one. Blank caption rejected.

The executable sample checks the representative outcome **0/1 NOTES**; this extended walkthrough covers related state transitions and recovery. Run it in the standalone panel, comparing intermediate feedback at every step rather than using decoration as proof of behavior.

### Scope

cafe-sticker-journal.json contains date,caption,sticker records. This is unofficial local demonstration software, not a connected café, school or publishing service.
