#!/usr/bin/env node
/**
 * Validates `migrations.json` in `dsh-family-catalog` against `dsh-migrations/1`
 * and enforces the 31-repo protected whitelist + npm unpublish prohibition.
 *
 * Usage:
 *   node scripts/validate-migrations.mjs [path/to/migrations.json]
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export const PROTECTED_WHITELIST_31 = new Set([
  // Tier 1 Core (6)
  'dsh-hcb',
  'dsh-rulepacks',
  'dsh-doublecheck',
  'dsh-academic-workbench',
  'dsh-dev',
  'dsh-standards',
  // 24 L2 Official-Ready Flagships (dsh-doublecheck & dsh-data-quality deduplicated by Set)
  'dsh-auto-review',
  'dsh-industry-research',
  'dsh-research-report',
  'dsh-memento',
  'dsh-permission-rules',
  'dsh-mcp-panel',
  'dsh-fund-research',
  'dsh-data-quality',
  'dsh-library',
  'dsh-lsp-actions',
  'dsh-github-bot',
  'dsh-checkpoint-rewind',
  'dsh-session-sync',
  'dsh-local-ai',
  'dsh-security-pack',
  'dsh-audit-log',
  'dsh-review-inbox',
  'dsh-review-lenses',
  'dsh-check-pack',
  'dsh-einvoice',
  'dsh-fin-statement',
  'dsh-construction-doc-check',
  'dsh-sanctions',
  // Explicit Tier 2 Protected Maintenance
  'dsh-claude-move',
  'dsh-mask',
])

const VALID_CATEGORIES = new Set(['FROZEN', 'RETIRED', 'MOVED'])
const VALID_STATUSES = new Set(['pending_archive', 'archived', 'deprecated_only'])

/**
 * @typedef {Object} MigrationDoc
 * @property {any} [schema]
 * @property {any} [updatedAt]
 * @property {any} [policy]
 * @property {any[]} [entries]
 */

/**
 * @param {MigrationDoc} doc
 */
export function validateMigrationsDoc(doc) {
  const errors = []
  if (!doc || typeof doc !== 'object' || Array.isArray(doc)) {
    return { ok: false, errors: ['migrations document must be a JSON object'] }
  }

  if (doc.schema !== 'dsh-migrations/1') {
    errors.push(`schema must be "dsh-migrations/1", got ${JSON.stringify(doc.schema)}`)
  }
  if (typeof doc.updatedAt !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(doc.updatedAt)) {
    errors.push('updatedAt must be YYYY-MM-DD')
  }

  if (!doc.policy || typeof doc.policy !== 'object') {
    errors.push('policy object is required')
  } else {
    if (doc.policy.npmUnpublishForbidden !== true) {
      errors.push('policy.npmUnpublishForbidden must be true (npm unpublish is strictly forbidden)')
    }
    if (doc.policy.strictFourStepOrder !== true) {
      errors.push('policy.strictFourStepOrder must be true')
    }
    const declaredProtected = new Set(Array.isArray(doc.policy.protectedRepos) ? doc.policy.protectedRepos : [])
    for (const req of ['dsh-claude-move', 'dsh-data-quality', 'dsh-mask']) {
      if (!declaredProtected.has(req)) {
        errors.push(`policy.protectedRepos must explicitly list ${req}`)
      }
    }
  }

  if (!Array.isArray(doc.entries) || doc.entries.length === 0) {
    errors.push('entries must be a non-empty array')
  } else {
    const seen = new Set()
    /** @type {string|null} */
    let prevRepo = null
    doc.entries.forEach((entry, idx) => {
      if (!entry || typeof entry !== 'object') {
        errors.push(`entries[${idx}] must be an object`)
        return
      }
      const repo = entry.from_repo
      if (typeof repo !== 'string' || !repo.startsWith('dsh-')) {
        errors.push(`entries[${idx}].from_repo must be a dsh-* repo name`)
      } else {
        if (PROTECTED_WHITELIST_31.has(repo)) {
          errors.push(`entries[${idx}].from_repo "${repo}" is in the 31-repo protected whitelist and MUST NOT be archived`)
        }
        if (seen.has(repo)) {
          errors.push(`entries[${idx}].from_repo "${repo}" is duplicated`)
        }
        seen.add(repo)
        if (prevRepo !== null && prevRepo.localeCompare(repo) > 0) {
          errors.push(`entries[${idx}].from_repo "${repo}" is out of alphabetical order after "${prevRepo}"`)
        }
        prevRepo = repo
      }

      if (typeof entry.to_target !== 'string' || entry.to_target.trim().length === 0) {
        errors.push(`entries[${idx}].to_target must be a non-empty string`)
      }
      if (!VALID_CATEGORIES.has(entry.category)) {
        errors.push(`entries[${idx}].category must be FROZEN, RETIRED, or MOVED`)
      }
      if (!VALID_STATUSES.has(entry.status)) {
        errors.push(`entries[${idx}].status must be pending_archive, archived, or deprecated_only`)
      }
      if (typeof entry.reason !== 'string' || entry.reason.trim().length === 0) {
        errors.push(`entries[${idx}].reason must be a non-empty string`)
      }
    })
  }

  return { ok: errors.length === 0, errors, count: Array.isArray(doc.entries) ? doc.entries.length : 0 }
}

function main() {
  const target = process.argv[2]
    ? path.resolve(process.argv[2])
    : path.resolve(__dirname, '..', 'migrations.json')
  const doc = JSON.parse(fs.readFileSync(target, 'utf8'))
  const res = validateMigrationsDoc(doc)
  if (!res.ok) {
    console.error(`FAIL ${target}: ${res.errors.length} error(s)`)
    for (const err of res.errors) console.error(`  - ${err}`)
    process.exit(1)
  }
  console.log(`PASS ${target}: ${res.count} migration entries valid, 0 protected whitelist conflicts.`)
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  main()
}
