# Testing

Use Node 20+ for development. Production demos have no runtime package dependencies. Run:

```sh
npm test
npm run test:security
npm run test:pack
npm ci --prefix tools/test-runtime --ignore-scripts
tools/test-runtime/node_modules/.bin/playwright install --only-shell chromium
export PLAYWRIGHT_MODULE="$PWD/tools/test-runtime/node_modules/playwright"
npm run test:browser
npm run test:examples
```

The test runner verifies 75 component/viewport combinations plus three gallery/viewport combinations. The independent fixture examples add 75 actual browser cases. Contract tests validate every manifest, package, control ID, fixture and declared output. Archive testing creates a clean temporary npm cache and installs each packed source archive explicitly offline. Security checks cover high-risk new source primitives, public dependency metadata and package staging rules; they are not a full penetration test. Dependency advisory audit requires network access.

To test one panel using its real scenario, set `TEST_ONLY=tasting-tray`. Contract tests can also be run directly with `node --test tasting-tray/tests/contract.test.cjs`.

If the managed browser installer is unavailable, an already-installed Chromium executable can be explicitly selected for local first-party tests with PLAYWRIGHT_CHROMIUM_EXECUTABLE. Record its version and note that this does not verify the blocked managed-browser download. CI installs the pinned managed browser.

## Gate definitions and evidence

| Gate | Scope | Expected evidence |
| --- | --- | --- |
| Static contract | 25 components, control/output IDs, files, typed selectors, fixtures | 25 passing cases, no missing assets |
| Original browser | 25 standalone panels + gallery at three widths | 78 actual interaction/viewport cases |
| Example browser | independent iframe example for each panel, three widths | 75 verified fixture cases |
| Source package | each of 25 + umbrella, clean temporary install/cache | 26 explicit offline archive installs |
| Historical v0.1.0 neutral staging | prior 26-package shape with HTML/SVG | historical source/neutral gate only |
| Proposed strict v0.1.1 offline | 18 eligible + umbrella, three scope forms, SHA256/512 | 57 candidates if built, actual archive/export/byte verification |
| Strict installed browser | 18 eligible, actual installed JS/CSS individual and umbrella | native state and response provenance, seven source-only holds |
| Built Pages examples | explicit 205-file runtime/example artifact | 75 actual cases and 205 exact source bytes |

These counts describe the implemented suite, not a claim that future runs cannot fail. Source runtimes have zero npm dependencies; the proposed strict original-code payload must retain that trait. The browser development runtime is version/integrity locked and audited independently. Advisory audit and managed browser downloads require access to their official services. If an installer fails, record the failure, do not claim managed CI success based only on an already-installed local browser.

## Targeted defect reproduction

1. Start with a fresh local server and initial state.
2. Reproduce on the relevant standalone panel rather than only a gallery preview.
3. For a fixture failure, inspect actual selectors and state values; the fixture drives native button events and bubbling input/change. Confirm expected values match independently verified behavior.
4. Use TEST_ONLY to restrict browser testing while debugging, then run all cases when finished.
5. For failure in archive installs, use clean cache and explicit offline flags; check actual included files and package private guard, not just npm exit code.

The tray test checks a genuine over-budget rejection, move and Undo. The crop test checks actual image transform plus exported x setting. The timetable tests overlap detection. The memory game checks pair, moves and reset. These examples show why a screenshot is insufficient: test transitions, derived state and rejected actions.

## Confirm the Pages artifact

The builder creates an explicit 205-file artifact: root gallery runtime, cover and catalog, and eight runtime/example paths per component. The example suite can be pointed at the assembled directory, checking actual path resolution without depending on files omitted from the artifact. After publication, require successful verify/deploy jobs at the exact main commit, then compare live asset bytes. No release or package delivery claim before verification.

For manual accessibility review see [accessibility](ACCESSIBILITY.md); for issue handling see [triage runbook](TRIAGE_RUNBOOK.md).

## Worked regression walkthrough

Suppose the Tasting Tray test reports that after a rejected third dessert assignment the total is fourteen rather than ten. First reproduce shortcake plus éclair and a proposed tart in the third plate on the standalone page. Check whether status reports rejection and whether tray contents actually changed. Inspect the candidate array construction, uniqueness pass and cost calculation before touching fixture output. A legitimate fix retains the previous accepted model when invalid, reflected both in total and filled count. Add or refine the precise regression assertion then run the targeted case at all widths.

A second common regression is a fixture error rather than source behavior. Flower Bunting listens for input events on its select. A host script that changes its value and fires only change may see eight flowers despite a selected Triangle option. The independent example harness dispatches input/change; diagnose event mismatch by comparing actual user interaction before deciding that source is faulty.

Photo Contact Sheet uses generated buttons with text accessible names; its sample selector assumes baseline six-button layout. Do not reuse positional selectors after enabling selected-only filter; reset first or target names. This distinction between adaptive DOM and source state is why tests check live behavior, not only selector existence.

## Package archive evidence

The offline gates use fresh temporary directories, explicit offline configuration, no lifecycle scripts, and validate installed files. Inspect archive names and content rather than relying on working local node_modules. Historical source archives contain gallery art and standalone entries; prior v0.1.0 neutral artifacts substituted SVG. Strict v0.1.1 is different: verify only 18 eligible runtime/type pairs, approved code docs/license and metadata; no HTML, art, example, named franchise data beyond identity or media. In each consumer form, require actual installed JS/CSS path and exact response bytes. Host markup and authorized fixture art are external to archive. Photo Club Roster receives synthetic inputs; seven fixed CSS artwork controls are absent entirely.

Before dispatching any publication, ensure the checked archive is the actual one being published. Compute digest bytes and compare to generated manifests. A version conflict or mismatch is not resolved by overwriting. Read [release](RELEASE.md) for exact preflight and retry boundaries.
