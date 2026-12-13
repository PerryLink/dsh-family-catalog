# Catalog vs dsh-kit family roster

Generated: 2026-12-13T08:30:38.654Z
- roster file: `/mnt/d/Projects/dsh/plugins/dsh-kit/data/family.json`
- catalog rows: 173
- family roster entries: 183 (5 external repositories excluded)
- family entries missing from catalog: 13 (0 npm-backed gaps, 13 documented as deferred in data/deferred-packages.json, 0 unclassified)
- catalog entries outside the family roster: 3 (3 PerryLink + 0 third-party)

> The catalog is a superset by design. A catalog row outside the roster is
> catalogued but not installed by dsh-kit; a roster entry missing from the catalog
> is a gap when npm backs it, and a deferred entry (no published npm package)
> otherwise — data/deferred-packages.json holds the deferred list.

## Missing from the catalog

- `dsh-catalog` — deferred: no usable npm package yet (see data/deferred-packages.json)
- `dsh-decision-record` — deferred: no usable npm package yet (see data/deferred-packages.json)
- `dsh-install-audit` — deferred: no usable npm package yet (see data/deferred-packages.json)
- `dsh-install-ledger` — deferred: no usable npm package yet (see data/deferred-packages.json)
- `dsh-kit` — deferred: no usable npm package yet (see data/deferred-packages.json)
- `dsh-plugin-certification` — deferred: no usable npm package yet (see data/deferred-packages.json)
- `dsh-plugin-ci` — deferred: no usable npm package yet (see data/deferred-packages.json)
- `dsh-plugin-portal` — deferred: no usable npm package yet (see data/deferred-packages.json)
- `dsh-plugin-upgrade-016` — deferred: no usable npm package yet (see data/deferred-packages.json)
- `dsh-research-bench` — deferred: no usable npm package yet (see data/deferred-packages.json)
- `dsh-review-lenses` — deferred: no usable npm package yet (see data/deferred-packages.json)
- `dsh-skill-pack-security` — deferred: no usable npm package yet (see data/deferred-packages.json)
- `dsh-wechat` — deferred: no usable npm package yet (see data/deferred-packages.json)

## External repositories referenced by the family registry (not catalogued)

- `adp-list`
- `audit-dsh-infinite-gen-2`
- `dsh-batch-triage`
- `dsh-context-verdict`
- `dsh-evidence`

## Outside the family roster

### PerryLink packages catalogued but not in the family roster (3)

- `advisers`
- `dsh-scaffold`
- `jevcore`

### Third-party rows (0)

- none

