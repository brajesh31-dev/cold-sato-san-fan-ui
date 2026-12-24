# Tutorial: compose a fictional café photography board

This walkthrough links working independent UI panels using a consistent **fictional** café scenario. The panels are intentionally isolated: settings entered in one are not automatically transported to another, and no transactions, uploads or real orders happen. Use their local exports only with sample data.

## Start the local gallery

Clone the repository and serve it with a local HTTP server, as shown in the [installation guide](INSTALLATION.md). Select Cafe and try Tasting Tray, Menu Filter, Counter Tickets, Table Settings, Dessert Labels, Pastry Box Count and Cafe Token Receipt. Their independent pages remain directly accessible from the gallery cards.

## Step 1 — companion layouts

Open [Tasting Tray](../tasting-tray/index.html), choose Strawberry shortcake, and place it on Plate A. Add Chocolate éclair to Plate B and Vanilla cookie to Plate C. The total should be 12/12 fictional tokens. Trying Blueberry tart in Plate C instead would make fourteen tokens, so that attempt must be rejected. Move cookie to Plate A, then Undo, to see how uniqueness and history work independently. The [usage guide](../tasting-tray/docs/usage.md) covers the relevant controls. The sample is only a UI budget constraint, not dietary or real pricing guidance.

Open [Table Settings](../table-settings/index.html) and place blue/pink/cream tokens in four positions. Use Empty to clear just one slot; Reset clears all positions. Notice the place aria labels and visible filled count. These are independent decorative samples, not a reservation or a real café seating plan.

## Step 2 — discover and queue sample items

Use [Menu Filter](../menu-filter/index.html) to select Pastry and query tart. One fictional record should remain. Select Drink while the query persists; the count becomes zero. Clearing the query restores Tea and Cocoa. This explains how two independent filter conditions combine.

Next, create Tea and Cake tickets in [Counter Tickets](../counter-tickets/index.html), mark next ready, Undo, and inspect order. The queue deliberately uses monotonically numbered tickets and FIFO completion, with immediate undo of completion. It does not automatically use the menu filter or submit any order.

## Step 3 — paper labels and fictional token accounting

Use [Dessert Labels](../dessert-labels/index.html) to add Berry tart at four tokens, then try the same name in different case. The duplicate is rejected. Use [Pastry Box Count](../pastry-box-count/index.html) for 17 sample tokens with capacity six; three imaginary boxes and one spare position result. Change count to 12 to get two boxes with zero spare. These controls model paper preview data, not food management.

Use [Cafe Token Receipt](../cafe-token-receipt/index.html) to add Tea twice and Cake once. The receipt total should read nine tokens. Remove one Tea: seven. Export with the explicitly labeled local JSON action; the payload contains item, count and tokens only. Do not convert the fictional tokens to currency or collect actual customer information.

## Review and practice

- Can you reproduce the budget rejection without changing existing tray contents?
- Does the queue distinguish two tickets of the same item?
- Are label duplicate checks case-insensitive?
- Can you explain the difference between a count of visible rows and total selected items?

For expected browser assertions and boundary cases, compare each panel's linked usage guide, executable example and source test in the [component catalog](../README.md#component-catalog). Continue with [photo editing tutorial](TUTORIAL_PHOTO.md) or [school and studio tutorial](TUTORIAL_STUDIO.md).
