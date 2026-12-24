# Counter Tickets: executable example

Serve the repository via local HTTP (see [installation](../../docs/INSTALLATION.md)), then open `counter-tickets/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Create Tea and Cake tickets, mark Tea ready, leaving Cake in the queue. Undo restores Tea.

Expected: `1 WAITING` at `#summary`. See [scenario syntax](../../docs/EXAMPLES.md) to adapt the example to your own licensed assets.
