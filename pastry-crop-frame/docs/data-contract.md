# Pastry Crop Frame: data and state

Preview a genuine crop of the original still-life illustration using frame ratio, zoom and horizontal position; export the crop settings.

Initial summary: **1/1 · 100%**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#ratio` (select, Frame ratio); options: Square, Landscape, Portrait
- `#zoom` (input, Zoom)
- `#x` (input, Horizontal position)
- `#export` (button, Export crop)

## Application outputs

- `#summary` (span)
- `#frame` (div)
- `#photo` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `3/4 · 150%`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Ratio is assigned as CSS aspect-ratio, zoom as scale(zoom/100), and x as horizontal transform-origin percent with vertical origin fixed at 50%. These are visual CSS controls on the existing decorative source image, not a crop/retouched raster file. Export writes only ratio, numeric zoom and numeric x as local JSON; no image data or export was generated in this review. Exact CSS includes the existing source artwork URL, so this panel remains held from the proposed code-only release.

## State transitions and invariants

Ratio string, numeric zoom, x origin are read from inputs. CSS aspectRatio controls frame; transform scales original illustration; transformOrigin x% 50%.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 1/1 · 100% |
| Example assertion target | #summary |
| Example expected text | 3/4 · 150% |
| Export boundary | pastry-crop.json exports ratio,zoom,x metadata, not a cropped bitmap. |

Private in-page state is not an exported API. Treat selectors and displayed summary as observable integration points. A changed default, label or option needs coordinated updates to actual UI, DOM contract, typed selector definitions, fixture and independent behavioral tests. Never revise expected state just to hide a regression.
