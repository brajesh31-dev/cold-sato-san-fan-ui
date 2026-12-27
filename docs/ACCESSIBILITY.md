# Accessibility engineering and manual inspection

This collection uses native form controls, visible feedback, and accessible names where dynamic controls need them. It has actual responsive browser checks for 25 components plus the gallery at 930, 390 and 320 CSS pixels. Those checks are meaningful, but they are not an accessibility certification; manual assessments are still necessary.

## Review setup

Use a local HTTP server, a modern browser and keyboard. Begin at the gallery, check category/search controls, choose Try panel, and follow the standalone link. Then repeat at narrow width and with reduced motion. Vary browser zoom to 200%. Avoid judging success from artwork alone: labels, summaries, amounts and ready/invalid status convey model state independently.

## Component-specific review matrix

| Feature | Test with keyboard | Check feedback |
| --- | --- | --- |
| Tasting Tray | Tab to dessert, Enter, then labeled plate | selected pressed state, occupied count, token rejection, Undo |
| Menu Filter | type query and select category | count including zero matches |
| Table Settings | Tab/Enter on position buttons | aria-label reflects position and color |
| Counter Tickets | select and activate Done/Undo | FIFO row order, disabled boundary |
| Contact Sheet | activate proofs and selected-only | pressed states, visible versus total, focus when filtered |
| Crop/Lighting | range arrow keys and select | textual ratio/zoom or brightness/warmth |
| Reading List | Space checkboxes, filter | label, total completion, focus after row disappears |
| Roster/Timetable | navigate selects/time fields | conflict status and unchanged summary |
| Memory | reveal with Enter then next card | numbered labels, matching/move count, disabled cards |
| Journal | save/search/remove and export | visible/total distinction, disabled export |
| Wall Gallery | frame/mat selection and Swap | textual print IDs and final-position boundary |

For other controls, open their own accessibility review guide from the catalog. Dynamic redraws can recreate nodes; some explicitly restore focus, others may require moving to another reachable control. Record this behavior, particularly when a button disappears or disables after activation.

## Layout and motion

At each test width verify document horizontal scroll does not exceed viewport. Check form controls, labels and status wrap naturally. The component preview iframes resize to the embedded content; check the standalone panel as well. At reduced motion, gallery scroll selection avoids smooth scrolling. The test configurations use reduced motion at 320 CSS pixels.

Art may be decorative when independent model labels supply the same information. Do not place essential instruction solely in image pixels or create duplicate spoken labels without reviewing impact. Historical neutral SVG fallback was part of v0.1.0. Strict v0.1.1 packages do not include fallback art or HTML. Consumer-supplied labels, native control structure, contrast and document isolation require independent accessibility review. Seven source-only art-coupled controls retain original source accessibility guidance.

## Report and regression

Use the accessibility issue form with commit, component, browser, viewport, assistive technology where relevant, focus sequence and observed versus expected result. Include only fictional example content. If a genuine security issue occurs, use the private security process. For fixes update source and tests together, then repeat real browser cases and manual review. See [testing](TESTING.md), [contribution guide](../CONTRIBUTING.md) and [support](../SUPPORT.md).
