# Frequently asked questions

## Is this an official anime product?

No. It is an independent fan-inspired software collection with original generated illustrations and original source software. The software-only MIT grant excludes fan imagery and underlying anime property. See [attribution](../NOTICE.md).

## Do the panels share data?

No. Each standalone page owns a small local state model. The gallery iframe previews the selected page. Examples send no external request beyond same-origin fixture and asset loading. Reopening or refreshing generally recreates baseline state. Some panels have explicitly labeled local JSON downloads, but exports are independent files, not synchronized records.

## Can I use the receipt to sell items?

No; the receipt models fictional token values (Tea 2, Cookie 3, Cake 5), not currency, payments or an online store. The tray's 12-token budget is a sample state constraint. Similarly the timetable is not a real calendar, and the bulletin cannot post or send notices.

## Why does the contact-sheet count differ from the visible rows?

Selection is separate from visibility. Only-selected mode hides unselected proofs; the set remains intact. The reading list counts completed titles across all records. Sticker journal displays visible/total notes and exports the whole saved set. Review each component data contract for the exact meaning.

## Why is an action disabled?

Many controls have explicit state boundaries. Reserve buttons disable at zero selected stock; Return disables at cap. Empty ticket queue disables Done. Empty selection disables export. The wall gallery disables Swap for last position. These are intentional prevention, rather than a network error.

## Can I install the artwork from a public npm registry?

The illustrated source manifests are private to protect against accidental registry publishing. Offline local tarballs are tested. The historical v0.1.0 edition used neutral SVGs and HTML. Proposed strict v0.1.1 contains only audited original JS/CSS, existing vetted type-only declarations and approved code documents/license/metadata, no HTML or artwork. Seven coupled controls remain source-only. New release/registry visibility requires verification; public npm staging is deferred. See [package editions](PACKAGES.md).

## Do tests prove every interaction is accessible and secure?

No. Native control/feedback, viewport and actual interaction tests, static security checks and locked advisory audits are useful layers. They do not establish full WCAG certification or absence of all vulnerabilities. Review [accessibility](ACCESSIBILITY.md), [testing](TESTING.md), [threat model](THREAT_MODEL.md), and report issues through the proper route.
