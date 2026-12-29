# Changelog

## [Unreleased]

## [0.1.16] - 2026-12-24

- Compatibility: align with DeepSeek Harness 0.4.0-alpha.1 (`dsh-v0.4.0-alpha.1`); refresh devDependencies/toolchain pins, append-only peer/engines clauses, and the five-language README verification stamps.

## [0.1.15] - 2026-12-20

- Add v2 modules, tests and main-entry wiring.


## [0.1.14] - 2026-12-18

- Fix `engines.dsh`: actually append `>=0.3.0-0 <0.4.0-0` (0.1.13 attempt matched the wrong substring and left the manifest unchanged) so `0.3.0-rc.4` satisfies strict semver while preserving 0.2.x compatibility. No catalog data/scripts changes.

## [0.1.13] - 2026-12-18

- Fix `engines.dsh`: append `>=0.3.0-0 <0.4.0-0` so `0.3.0-rc.4` satisfies the range under strict semver while preserving 0.2.x compatibility (the 0.1.12 changelog claimed this append but the manifest was not updated). No catalog data/scripts changes.

## [0.1.12] - 2026-12-18

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.4 and refresh the README verification stamps; devDependencies/toolchain pins are aligned to 0.3.0-rc.4 (engines.dsh/peers only append >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.11] - 2026-12-15

### Changed

- Data: final post-release snapshot refresh from the live npm registry for all 174 rows after the 2026-12-15 release waves; shipped `deploy/artifacts/v1/plugins.json` and `deploy/artifacts/v1/search-index.json` rebuilt with the final latest versions (`generatedAt`/`revision`); catalog row count, facets (174 / 153 active / 15 frozen / 5 retired / 1 unknown), deferred list and `CATALOG-DIFF.md` remain consistent (0 npm-backed gaps).
- Version bump to `0.1.11`; README counts and package/facet data unchanged from 0.1.10 except refreshed npm versions and generated timestamps.

## [0.1.10] - 2026-12-15

### Changed

- Data: refreshed `data/npm-snapshot.json` from the live npm registry for all 174 rows; added `dsh-famling` (`PerryLink/dsh-famling`, npm `0.14.3`) as row 174 and recorded the new unpublished family entries as deferred (`data/deferred-packages.json`); `CATALOG-DIFF.md` is clean with 0 npm-backed gaps and 21 documented deferred entries.
- The catalog, facets and shipped artifacts now cover 174 packages (173 PerryLink repositories + 1 third-party package); five READMEs, `docs/search-api.md`, discovery/search index, facets, icons and deploy artifacts were rebuilt to match. The `dsh-famling` row also adds the 174th deterministic icon.
- The perrylink-dsh-kit family refresh added new family entries (`dsh-audit-log`, `dsh-certification`, `dsh-fin-statement`, `dsh-insurance-claim`, `dsh-review-inbox`, `dsh-sanctions`, `dsh-famling`, `dsh-scaffold`); only npm-backed `dsh-famling` entered the catalog, the rest stay deferred.

## [0.1.9] - 2026-12-13

### Changed

- Data: synced `data/packages.json` to the current family roster. Added the two roster-active repositories that are published on npm and were missing from the catalog: `advisers` (`PerryLink/advisers`, npm `advisers@0.5.2`) and `jevcore` (`PerryLink/jevcore`, npm `jevcore@0.4.2`). Both rows carry `status: active`, a Chinese display name and a Chinese summary sourced from the repository's own `README-zh.md` (no machine translation); `requires` falls back to the host range because neither package declares a DSH dependency.
- Data: refreshed `data/npm-snapshot.json` from the live npm registry for all 173 rows (one registry document per catalog row, as `scripts/check-data.mjs` requires).
- The catalog is now **173 packages** (172 PerryLink repositories + 1 third-party package, `Phocinae/dsh-phocinae`; the third-party row is catalogued side by side and is not counted as a family work).
- Retired rows are kept with `status: retired` (`dsh-background-agents`, `dsh-session-pin`, `dsh-team-rooms`, `@perrylink/dsh-github`, `dsh-plugin-upgrade-015`); frozen rows keep `status: frozen`. Retirement/replacement semantics are unchanged: a retired row exists so the old npm name still resolves.
- Documented the remaining roster gap instead of hiding it: `data/deferred-packages.json` now lists the 12 family repositories with no published PerryLink-owned npm package (including `dsh-catalog`, `perrylink-dsh-kit`, `dsh-plugin-portal`, `dsh-plugin-certification`, `dsh-decision-record`, `dsh-install-audit`, `dsh-install-ledger`, `dsh-plugin-ci`, `dsh-plugin-upgrade-016`, `dsh-research-bench`, `dsh-review-lenses`, `dsh-skill-pack-security`) plus `dsh-wechat`, whose npm name belongs to an unrelated publisher. The npm-only catalog contract cannot carry them until they are published.
- `scripts/diff-kit-roster.mjs` now defaults to the authoritative roster (`perrylink-dsh-kit/data/family.json`) instead of the absent legacy `dsh-plugin-kit/data/repos.json`, reports `kind: external` registry references separately, and splits missing roster entries into npm-backed gaps vs deferred non-npm entries. `CATALOG-DIFF.md` regenerated.
- `scripts/build-facets.mjs` needed no change: the two new rows classify through their `categories`. `data/facets.json` is now a 173/173 sidecar (152 active / 15 frozen / 5 retired / 1 unknown).
- Docs: five-language READMEs and `docs/search-api.md` state the 173-package count / 172 family repositories / 173-item page / 173-173 facet coverage consistently; deploy artifacts, display sidecar, discovery index and icons rebuilt. `scripts/worker-smoke.mjs` pagination expectations moved to 100 + 73.
- Version bump to `0.1.9`.

## [0.1.8] - 2026-12-13

### Fixed

- Docs: removed a duplicated compatibility section and a reference to a non-existent `docs/compatibility.md` (five-language parity).

## [0.1.7] - 2026-12-13

### Changed

- Docs structure: added a "What it does not do" boundary section and a "Capability table" (question / what it checks / what it does not judge) in all five languages, placed before the compatibility section. No code/API change.

## [0.1.6] - 2026-12-13

### Changed

- Docs structure: added the canonical PerryLink family table where missing, made relative image URLs absolute (raw.githubusercontent.com), and added a compatibility section where absent. No code/API change.

## [0.1.5] - 2026-12-13

### Changed

- Image assets are now labelled as **Illustrative mockup** (frames rendered from real command output, not screenshots): README captions/alt text were corrected, and `capture.json`/`screenshots.json` record the illustrative flag. No code/API change.

## [0.1.4] - 2026-12-13

### Changed

- README language filenames switched from `README.<lang>.md` to `README-<lang>.md` so the npm package page selects `README.md` (npm takes the alphabetically last `README*` file). Five-language switch links, `package.json#files`, and packaging checks were updated accordingly. No code/API change.

## [0.1.3] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-rc.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-rc.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.2] - 2026-12-12

- Compatibility: verify against DeepSeek Harness 0.3.0-alpha.1 and refresh the five-language README verification stamps; declared ranges are aligned to 0.3.0-alpha.1 (engines.dsh/peers only gain >=0.3.0-0 <0.4.0-0 where the previous range did not already admit it).

## [0.1.1] - 2026-12-05

- Compatibility: declare DeepSeek Harness 0.2.3-alpha.4 support (>=0.2.3-0 <0.3.0-0 in engines.dsh and every @deepseek-ai/dsh-* peer range) and refresh README verification stamps.

All notable changes to `dsh-catalog` are recorded here.

## Unreleased

- **Compatibility fields refreshed from the published npm manifests (2026-11-14, DSH 0.2.2-rc.3 line).**
  All 152 `data/packages.json` rows now carry a regenerated `requires` block: `dsh` keeps the declared
  `engines.dsh` (falling back to the `@deepseek-ai/dsh` peer range) and adds the explicit
  `>=0.2.2-0 <0.3.0` clause (100 declared ranges were normalized; 1 package with no declaration
  falls back to the host range); `dshDeclared` keeps the verbatim declaration; `dshHost` and
  `nodeHost` state the DSH host floors (`>=0.2.2-0 <0.3.0` / `>=24.9.0`); `node` keeps the
  plugin's own `engines.node` (so "plugin floor vs host floor" is no longer conflated); `source`
  records whether the row came from the manifest or a catalog default. npm market data itself
  (`latest`, description, timestamps) was not hand-edited.
- `scripts/diff-kit-roster.mjs` now matches repositories by name (so a different-owner path such as
  `Phocinae/dsh-phocinae` is not reported as missing) and splits out-of-roster rows into PerryLink
  and third-party; `CATALOG-DIFF.md` regenerated (152 catalog rows, 99 kit roster entries, 0
  roster entries missing from the catalog).
- `data/roster-status.json` (`updatedAt` 2026-11-14, re-checked against the 99-entry kit roster) and
  `data/facets.json` (`lastReviewed` 2026-11-14) timestamps refreshed.
- `data/deferred-packages.json` `_comment` rewritten to the current state (152 npm-backed rows, 3
  deferred non-npm family repos; the obsolete `merge`/`snapshotAdditions` pipeline is gone).
- Bug-report issue template placeholder now targets the current line: Harness `0.2.2-rc.3`, Node `24.9.0`.
- Rebuilt `deploy/artifacts/v1/{plugins,display}.json` from the source data.
- Verified: `check:counts`, `validate`, `check-data`, `check-facets` all pass (152 packages, 100% facet coverage).

- Added the five 2026-11-10 research npm packages as catalog rows 148–152: `dsh-lit-harvest`,
  `dsh-zotero-bridge`, `dsh-rep-mcp`, `dsh-research-skills` and `@perrylink/dsh-research-suite`
  (snapshot, discovery manifests, facets, icons and search index rebuilt; 152/152 reviewed).
  They stay catalog-only — the research suite is not part of the `perrylink-dsh-kit/plugins.txt` install roster.
- Added `dsh-sherlock` as the 147th package (snapshot, discovery, facets, icon and search index rebuilt);
  147/147 reviewed.
- Reviewed the 85 catalog-derived discovery manifests, normalized their limitations, and cleared
  the pending-review flag (146/146 reviewed).
- Documentation baseline: privacy, icon, security, contributing, changelog and diagram metadata.
