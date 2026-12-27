# Threat model

Trust boundary: static UI and same-origin fixture files versus browser host, hosting service, package installer and developer test runtime.

| Risk | Control | Verification |
| --- | --- | --- |
| User text interpreted as script | DOM textContent / native control APIs | source safeguards + interaction tests |
| Unexpected external communication | no runtime network API; local examples use relative fixture fetch | static search against runtime functions |
| Accidental fan artwork publication under software license | raw source private, strict exact-code allowlist excluding artwork/HTML and seven CSS-coupled controls; independently approved destination | manifest/archive validation |
| Dependency drift | exact lock with integrity, audit, no production dependencies | development dependency review |
| Workflow credential overreach | least-privilege workflow jobs, pinned checkouts, no persisted credentials | workflow review |
| Broken release or asset | actual responsive tests, clean offline archive installs, installed-runtime response provenance, exact Pages asset checks | CI gates |

Residual risks include browser/hosting vulnerabilities, malicious forks or changes, newly reported dependencies and human review mistakes. Do not execute untrusted forks with secrets. Report genuine security issues privately; do not disclose exploit details in public.

## Actual local data boundaries

| Control | Data source | Risk boundary |
| --- | --- | --- |
| Cafe Receipt | selected fixed fictional products and counts | JSON download only, no payment API |
| Photo Contact Sheet | fixed proof names and selection Set | exports names, not image uploads |
| Crop Frame | ratio, zoom and x settings | CSS preview; exports metadata only |
| Sticker Journal | user-entered date/caption/motif | local array and explicit download; never use sensitive content |
| Roster & Timetable | fictional member/role or title/times | ephemeral sample state, no identity or calendar sync |

Components render free-text labels with textContent so angle brackets are shown as text. Native controls and value checks prevent specific invalid sample states; they are not an application authorization layer. Static scanning flags dynamic evaluation, injection sinks and runtime network primitives; this is not exhaustive penetration testing. Locked dev dependency audit and manual release separation reduce supply-chain risk. If actual vulnerability discovered, preserve necessary reproduction privately, test real fix, and use [triage](TRIAGE_RUNBOOK.md).

Strict candidate archive risk includes mistakenly carrying HTML, named source fixture values, artwork substitutes or protected metadata. Photo Club Roster reads host-provided member values, not an embedded named list; packages must not add these values. Verify package names/exports and paths, and compare exact JS/CSS/type bytes. Existing v0.1.0 releases are historical, not new strict claim. Public npm staging remains deferred. See [Package editions](PACKAGES.md).
