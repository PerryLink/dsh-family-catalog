// Compare the catalog's package rows with the perrylink-dsh-kit family roster
// (data/family.json, the authoritative roster). The catalog is a superset by
// design: it carries PerryLink packages that the kit does not install yet, plus
// third-party entries. This report names the exact difference instead of letting
// readers infer it from two hand-maintained counts.
//
// A family entry is expected in the catalog when it has a published npm package:
// build-catalog.mjs requires an npm name and an npm-snapshot row per catalog row.
// Entries with no published package cannot enter the catalog through the current
// pipeline and are reported as deferred, not as silent gaps.
//
// Matching is by repository NAME (last path segment), not `owner/name`: the same
// repository can be catalogued under a different owner path (e.g. the third-party
// fork `Phocinae/dsh-phocinae` matches the roster entry `dsh-phocinae`).
//
// Usage: node scripts/diff-kit-roster.mjs [--write]
//   DSH_KIT_REPOS=<path to perrylink-dsh-kit/data/family.json> overrides the default.
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'

const root = fileURLToPath(new URL('..', import.meta.url))
const kitPath = process.env.DSH_KIT_REPOS ?? resolve(root, '../perrylink-dsh-kit/data/family.json')
const packages = /** @type {Array<{ npm: string, repo: string }>} */ (JSON.parse(await readFile(`${root}/data/packages.json`, 'utf8')))
const kit = JSON.parse(await readFile(kitPath, 'utf8'))
const allRows = /** @type {Array<{ name: string, kind?: string, status?: string, npm?: { published?: boolean } | null }>} */ (Array.isArray(kit) ? kit : kit.repos)
// `kind: external` entries are repositories the family registry references but
// does not own; they are not catalogued here, so they are reported separately
// instead of inflating the "missing" count.
const external = allRows.filter((row) => row.kind === 'external')
const rows = allRows.filter((row) => row.kind !== 'external')

/** Repository name: the last path segment of a GitHub URL or of `owner/name`. */
const ofRepo = (/** @type {string} */ value) =>
  String(value)
    .replace(/^.*github\.com\//u, '')
    .replace(/\.git$/u, '')
    .replace(/\/$/u, '')
    .split('/')
    .pop()

// data/deferred-packages.json records the roster entries that cannot be added:
// either they publish no npm package, or their npm name is owned by somebody else
// (for example `dsh-wechat`), so the catalog cannot list them under the right
// owner. A missing entry that is documented as deferred is not a silent gap.
/** @type {{ deferred?: Array<{ name?: string, repo?: string }> }} */
let deferredFile = { deferred: [] }
try {
  deferredFile = JSON.parse(await readFile(`${root}/data/deferred-packages.json`, 'utf8'))
} catch {
  // Optional: the report still works when the file is absent.
}
const deferred = new Set(
  (deferredFile.deferred ?? []).map((row) => row.name ?? ofRepo(row.repo ?? '')),
)

const catalog = new Map(packages.map((row) => [ofRepo(row.repo), row]))
const roster = new Map(rows.map((row) => [row.name, row]))
const missing = [...roster.keys()].filter((name) => !catalog.has(name)).sort()
const missingDeferred = missing.filter((name) => deferred.has(name))
const missingPublished = missing.filter(
  (name) => !deferred.has(name) && roster.get(name)?.npm?.published === true,
)
const missingUnbacked = missing.filter((name) => !missingPublished.includes(name) && !deferred.has(name))
const outside = [...catalog.keys()].filter((name) => !roster.has(name)).sort()
const outsideFamily = outside.filter((name) => String(catalog.get(name).repo).startsWith('PerryLink/'))
const outsideThirdParty = outside.filter((name) => !outsideFamily.includes(name))

const lines = [
  '# Catalog vs perrylink-dsh-kit family roster',
  '',
  `Generated: ${new Date().toISOString()}`,
  `- roster file: \`${kitPath}\``,
  `- catalog rows: ${packages.length}`,
  `- family roster entries: ${rows.length} (${external.length} external repositories excluded)`,
  `- family entries missing from catalog: ${missing.length} (${missingPublished.length} npm-backed gaps, ${missingDeferred.length} documented as deferred in data/deferred-packages.json, ${missingUnbacked.length} unclassified)`,
  `- catalog entries outside the family roster: ${outside.length} (${outsideFamily.length} PerryLink + ${outsideThirdParty.length} third-party)`,
  '',
  '> The catalog is a superset by design. A catalog row outside the roster is',
  '> catalogued but not installed by perrylink-dsh-kit; a roster entry missing from the catalog',
  '> is a gap when npm backs it, and a deferred entry (no published npm package)',
  '> otherwise — data/deferred-packages.json holds the deferred list.',
  '',
  '## Missing from the catalog',
  '',
  ...(missing.length
    ? missing.map((name) => {
        const row = roster.get(name)
        const suffix = deferred.has(name)
          ? ' — deferred: no usable npm package yet (see data/deferred-packages.json)'
          : row?.npm?.published === true
            ? ' — published on npm; should be added'
            : ' — no published npm package (deferred)'
        return `- \`${name}\`${suffix}`
      })
    : ['- none']),
  '',
  ...(external.length
    ? [
        '## External repositories referenced by the family registry (not catalogued)',
        '',
        ...external.map((row) => `- \`${row.name}\``),
        '',
      ]
    : []),
  '## Outside the family roster',
  '',
  ...(outside.length
    ? [
        `### PerryLink packages catalogued but not in the family roster (${outsideFamily.length})`,
        '',
        ...outsideFamily.map((name) => `- \`${name}\``),
        '',
        `### Third-party rows (${outsideThirdParty.length})`,
        '',
        ...(outsideThirdParty.length ? outsideThirdParty.map((name) => `- \`${name}\` — third-party, not installed by perrylink-dsh-kit`) : ['- none']),
      ]
    : ['- none']),
  '',
]
const report = `${lines.join('\n')}\n`
if (process.argv.includes('--write')) {
  await writeFile(`${root}/CATALOG-DIFF.md`, report, 'utf8')
  console.log('wrote CATALOG-DIFF.md')
} else {
  process.stdout.write(report)
}
