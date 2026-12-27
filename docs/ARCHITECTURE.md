# Architecture

The root gallery builds cards from its chapter catalog, filters by category/search and previews the selected standalone HTML page in a same-origin iframe. Each component keeps its own CSS, script, art and manifest, with no runtime framework or npm dependencies.

The independent component manifest points to DOM contracts, design tokens, example and browser test. The root catalog indexes them. Per-component fixture/contract checks catch mismatched IDs, package names, paths and expected state. The browser runner loads each scenario and checks actual control transitions. Examples load a local fixture, interact with native controls and compare output text; they are not replacements for the deeper scenario tests.

Development-only dependencies are version and integrity locked under tools/test-runtime. Pages assembly copies runtime HTML, CSS, JS, art and executable examples. Historical v0.1.0 staging substituted neutral decoration and included HTML. Proposed strict v0.1.1 is separate, omitting all markup/art, preserving exact eligible JS/CSS and reviewed existing type-only declarations.

See [testing](TESTING.md) and [package editions](PACKAGES.md).

## Chapter behavior and boundaries

| Chapter | Representative state | Persistence / output |
| --- | --- | --- |
| Cafe | fixed menu, FIFO queue, tray slots/history, labels, stock-like count | local only; receipt can download local JSON |
| Photo | proof Set and filter, ratio/zoom/x, CSS lighting/mat/layout | local only; proof names and crop metadata exports |
| School | reading Set, unique role mapping, sorted times, finite supplies | no real directory, calendar or inventory integration |
| Studio | SVG drawing settings, motif matches, note array and frame ordering | local only; journal exports all records |

A cross-panel workflow in tutorials is an exercise, not a hidden shared data store. Do not assume selecting a receipt item modifies tray, or changing a photo crop changes another preview. Each panel has its own script and intentionally uses relative local asset references.

## Lifecycle and feedback

On initial load each script queries its page's controls and outputs. Most construct a local state model or derive preview directly from input values, then call draw. User events update or validate state; rendering reconstructs selected rows or native buttons where needed. Named controls and summary provide observable consequences. The gallery uses a same-origin iframe and ResizeObserver to adjust height of one active demo, rather than executing all 25 scripts concurrently in its root document.

For validation, some controls reject a proposed edit (tray budget, roster role, timetable overlap, duplicate labels) before changing model. Others accept data while indicating a warning state (study budget OVER). Preserve this important semantic difference. Tests verify both behavior and feedback.

## Data and asset contracts

Each component manifest maps entry, style, script, art, typed selector definitions, controls, test, example and scenario. Those are local developer interfaces, not service APIs. Component build and stage tooling consume the same inventory. Static contract tests cross-check declared files, IDs, token definitions and fixture expectations. Real browser tests then exercise actual event handlers and computed state; both layers are necessary.

The Pages build copies a deliberate runtime-and-example subset. Tooling, test fixtures, package manifests and policy documents stay in the repository unless required by the executable example. The historical neutral stage changed art references to SVG. New strict candidate does not rewrite them; seven fixed image-dependent controls are held source-only. The illustrated source remains untouched. See [decision records](ARCHITECTURE_DECISIONS.md), [performance](PERFORMANCE.md) and [package editions](PACKAGES.md).

## Worked lifecycle: the tray budget

Tasting Tray encapsulates a five-entry fixed array of desserts and prices, a selected index, three occupied/empty positions and a history of prior tray snapshots. The render routine creates buttons and labels for the desserts and plates, sets aria-pressed on the selected dessert, and computes occupied count and tokens. When placing an already-used dessert in another slot, the proposed array clears the prior position. It calculates the total before committing. If the total exceeds twelve, the previous tray is intact and error status is displayed. This candidate-before-commit pattern prevents partial state mutation, and the Undo control restores an earlier snapshot only for accepted operations.

If you change this model, test selection without placement, same-slot rejection, move uniqueness, candidate budget rejection, clear, reset and undo. Those operations belong to this component's document; do not add a global tray store to the gallery.

## Worked lifecycle: a filtered Set

Photo Contact Sheet uses six immutable names with a separate selected Set. Its display applies the Only selected predicate, but filtering does not mutate Set. Compare it with School Reading List, where the filter selects Read/Unread/All and the total counts completed across all four books. The same state/display separation explains Cafe Sticker Journal: a text query changes visible note count while export serializes all entries. When writing tests, assert both rendered rows and total count; visible rows alone may hide model state.

These decisions avoid confusing filtering with deletion. Applications that need durable storage or multi-user coordination would need a separate reviewed data architecture; those capabilities are not part of the collection.

## Dependencies and artifacts

The historical source/neutral umbrella contains gallery and 25 folders. The strict candidate umbrella contains only 18 eligible component runtimes and existing audited types, without any gallery pages or images. Individual strict candidates likewise omit markup and examples. The locked Playwright toolchain is only used for development and CI, not by the runtime page. The package verifier unpacks and installs each archive in a separate temporary npm cache/install directory to catch omitted paths.

The strict candidate starts from a separate output directory, builds explicit allowlisted original JS/CSS and vetted type declarations, code-focused docs/licensing and metadata. It does not transform any artwork reference. Source manifests remain private. Installed tests must load actual installed JS/CSS, using source markup/art solely as independently authorized fixtures outside the archive. Historical neutral-stage tests remain distinct. Package integrity and actual visibility are independently verified, not one generic success flag.

## Installed contract

Each IIFE starts in a document with its own IDs and native events, not an exported initializer or custom event API. Existing declarations describe selector and fixture data types only. Consumers supply compatible document structure, labels and independently cleared art. Photo Club Roster reads member and role selections from host markup; the source named values and fixtures are not included in strict archives. Host state is not an identity or access-control mechanism. Keep native DOM isolation and separately verify response-byte provenance for individual and umbrella forms. See [Installation](INSTALLATION.md).
