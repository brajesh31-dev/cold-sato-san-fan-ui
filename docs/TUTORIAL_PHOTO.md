# Tutorial: build an illustrated photography proof sequence

This is a set of local, fictional proof-preparation exercises. The original illustrations are not photos of real people, PNG export is not implemented, and no gallery, social account or printer is connected. Model choices do not persist between standalone panels.

## 1. Select proofs

Open [Photo Contact Sheet](../photo-contact-sheet/index.html). Choose Berry cake and Tea cup; both should have pressed state and 2/6 selected. Toggle Only selected. The unselected cards disappear while the selected set remains unchanged. Export yields a JSON array of the names, which can be examined in a text editor. Turn the filter off and remove selections; export becomes disabled on empty.

This teaches selection versus visible display, a distinction that recurs in the reading list and sticker journal.

## 2. Compose a crop

At [Pastry Crop Frame](../pastry-crop-frame/index.html), choose ratio 3/4 and zoom 150. Set horizontal-origin to 20. The image's CSS scale is 1.5x; the frame aspect ratio changes; the horizontal origin determines how scaling pivots. The export contains ratio, zoom and x. It is metadata for a preview, not a rewritten image file. The original WebP remains unchanged.

Try a square frame and 100% zoom; moving origin may no longer have a visible effect. That is expected because origin influences the transform, not absolute image position. At narrow widths, confirm the frame stays constrained and the page does not overflow.

## 3. Compare lighting

Open [Photo Lighting](../photo-lighting/index.html). Change brightness to 125 and warmth to 30. The computed CSS filter combines brightness(125%) and sepia(30%). Compare with the visible summary. Use Reset: 100% brightness and zero warmth. This is purely local styling, not camera exposure, EXIF correction or a generated new bitmap.

## 4. Frame and caption

In [Polaroid Caption](../polaroid-caption/index.html), set a fictional caption and date, choose right alignment, and watch the text. Clear the caption: INCOMPLETE. When nonblank text and date are present, PRINT READY appears. The phrase describes the preview state, not a submission to a print service.

At [Photo Border](../photo-border/index.html), choose width 20 and radius 30 for a visible mat and round corners. The numbers are CSS pixel styling values. At [Print Sheet Layout](../print-sheet-layout/index.html), choose three columns and seven cards. A partial row is expected; changing gap does not affect the number of cards. Invalid counts clear preview and emit INVALID.

## 5. Verify a portable sample

From a local server, load the crop panel's [example](../pastry-crop-frame/examples/index.html). Press Run sample and inspect expected 3/4 · 150%. Reload before repeating. This automated sample deliberately tests one representative transition; the full browser test verifies CSS scale and download metadata.

## Practical accessibility review

Check the interactive fields at 930/390/320 pixels. Use native range arrow keys, inspect numeric summaries, and avoid relying on hue alone. Use the original source for image-dependent photo previews. The historical neutral edition is distinct; proposed strict v0.1.1 includes only generic eligible controls and no artwork or HTML. Five CSS-coupled photo panels remain source-only, while Photo Contact Sheet generic selection/export code is eligible with host-supplied compatible markup. Check understandable feedback in either source or installed host context. Read [accessibility](ACCESSIBILITY.md) for a manual test plan.
