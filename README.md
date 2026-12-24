# The Cold Sato-san Is Only Sweet to Me — Unofficial Fan UI

25 independent functional café, photo, school and studio controls. Inspired by The Cold Sato-san Is Only Sweet to Me, featured in [Anime Corner Fall 2026 rankings](https://animecorner.me/fall-2026-anime-rankings-week-11/). Original generated fan-inspired illustrations, no official assets, copied frames, official script or logos, no endorsement or affiliation. MIT original software only, excludes anime IP and fan illustrations. Fictional wholesome café friendship, stationery and creative activities only; no real payments or external actions.

Open index.html via a local static server or each component independently without network. Local archive install: `npm install --offline ./component-archive.tgz`. No registry publishing.

## Components

- [Tasting Tray](tasting-tray/): Compose a café photo tasting tray of three distinct illustrated desserts using fictional token prices and a fixed twelve-token budget. Place, replace, clear and undo tray selections.
- [Menu Filter](menu-filter/): Filter a fictional café menu by item category and name, with a visible match count. No dietary guidance.
- [Counter Tickets](counter-tickets/): Create fictional café counter tickets, mark the next ticket ready and undo completion.
- [Table Settings](table-settings/): Arrange distinct decorative table-setting tokens in four imaginary table places.
- [Dessert Labels](dessert-labels/): Preview a set of printable fictional dessert-name cards and their token labels.
- [Pastry Box Count](pastry-box-count/): Calculate imaginary paper packaging boxes for dessert photo tokens, including spare spaces. Not dietary advice.
- [Cafe Token Receipt](cafe-token-receipt/): Compose a sample café receipt with fictional token-valued menu items, editable quantities and downloadable JSON. No payments or real transactions.
- [Photo Contact Sheet](photo-contact-sheet/): Select fictional café photo proofs, mark favorites and export a contact-sheet selection.
- [Pastry Crop Frame](pastry-crop-frame/): Preview a genuine crop of the original still-life illustration using frame ratio, zoom and horizontal position; export the crop settings.
- [Photo Lighting](photo-lighting/): Preview a real lighting-style effect on the original café still life with brightness and warmth controls.
- [Polaroid Caption](polaroid-caption/): Edit a real caption and date below an original café illustration on a decorative photo print, with alignment and an immediate print preview.
- [Photo Border](photo-border/): Preview a real decorative photo frame with border color, width and corner radius around original café art.
- [Print Sheet Layout](print-sheet-layout/): Lay out decorative sample print thumbnails into two or three columns, change spacing, and preview the selected page grid.
- [School Reading List](school-reading-list/): Organize a sample school library reading list, toggle completion and filter unread or completed titles.
- [Photo Club Roster](photo-club-roster/): Register fictional club members for photography roles, with distinct role assignment and removable entries.
- [Lesson Timetable](lesson-timetable/): Schedule fictional study and club sessions with start/end times and overlap detection.
- [Craft Supply Inventory](craft-supply-inventory/): Reserve and return sample classroom craft materials with fixed stock limits.
- [Classroom Bulletin](classroom-bulletin/): Preview a local classroom announcement with title, message and date; no sending or posting.
- [Study Session Planner](study-session-planner/): Build an imaginary study session plan with assigned study task cards and a daily time budget. No health advice.
- [Cookie Shape Print](cookie-shape-print/): Preview original decorative cookie shapes as a printable paper sticker design, choosing shape, color and number.
- [Menu Poster](menu-poster/): Compose an original sample café menu poster with headline, subtitle, theme and layout. No real menu or submission.
- [Flower Bunting](flower-bunting/): Design decorative paper bunting with alternating flower and pennant motifs for a café photo backdrop.
- [Dessert Memory](dessert-memory/): Match four original dessert-themed card pairs with keyboard access, attempt counting and restart.
- [Cafe Sticker Journal](cafe-sticker-journal/): Create fictional café photo notes with date, sticker motif and caption, search saved entries and download the local archive.
- [Cafe Wall Gallery](cafe-wall-gallery/): Arrange original café illustration frames into a local wall layout, changing each frame position and palette.

## Verification

Run `node tools/verify-all.cjs` with Playwright and `bash tools/verify-pack.sh` for clean offline archives.
