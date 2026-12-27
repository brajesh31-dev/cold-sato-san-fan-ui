# Security policy

## Supported versions

The current source is maintained on the 0.1.x line. Historical v0.1.0 distribution is preserved; proposed strict v0.1.1 is not yet asserted published. The default branch is `main`; only fixes assessed and tested against it are supported. Check the release listing for published versions.

## Report a suspected vulnerability privately

Use [GitHub's private vulnerability reporting form](https://github.com/brajesh31-dev/cold-sato-san-fan-ui/security/advisories/new) if it is enabled. If unavailable, use the repository owner's verified GitHub contact route. Do not post working exploit details, secrets, credentials or personal information to a public issue.

Describe the affected component or workflow, exact revision, browser/version, impact, reproducible steps using fictional inputs and any proposed mitigation. Maintainers will assess reports when available; there is no guaranteed response deadline.

## Scope and risk

The site consists of static HTML, CSS and browser JavaScript with no production npm dependencies. Tests install a pinned development browser runtime. Local UI samples are not intended for confidential records. Features that intentionally create local downloads are not uploads. Do not run untrusted modifications or use the test runner to browse arbitrary external pages.

Security checks are a layer of defense, not an assurance of absence of vulnerabilities. See [threat model](docs/THREAT_MODEL.md) and [dependency maintenance](docs/DEPENDENCIES.md).

## Candidate package safety

Use only approved exact eligible original script/style and existing type-only declarations. Check every tar path, export, scope, version and source hash, inspect metadata and docs for protected names/assets and exclude fixed artwork-dependent controls. Keep source manifests private, preserve older release bytes and do not use the historical neutral staging/publisher for the new strict gate. Installed browser provenance must show actual installed JS/CSS responses; source fallback is not package evidence. Public npm staging is deferred and release/package availability must be separately verified. Photo Club Roster reads host values, so use fictional data and do not include source character names in generic consumer packages.

A source or consumer host may inject markup; inspect input rendering, avoid untrusted HTML, limit test fixture scope and isolate native document-global selectors. No real transactions, appointments or student records are processed. Local exports should contain synthetic data. Distinguish static scans, offline package verification, hosted security alerts and online advisory results; report exact revision and check time.
