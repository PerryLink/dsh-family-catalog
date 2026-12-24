import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { PROTECTED_WHITELIST_31, validateMigrationsDoc } from './validate-migrations.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const MIGRATIONS_PATH = path.resolve(__dirname, '..', 'migrations.json')

test('protected whitelist has exactly 31 deduplicated repos', () => {
  assert.equal(PROTECTED_WHITELIST_31.size, 31)
  assert.ok(PROTECTED_WHITELIST_31.has('dsh-doublecheck'))
  assert.ok(PROTECTED_WHITELIST_31.has('dsh-claude-move'))
  assert.ok(PROTECTED_WHITELIST_31.has('dsh-data-quality'))
  assert.ok(PROTECTED_WHITELIST_31.has('dsh-mask'))
})

test('live migrations.json passes all dsh-migrations/1 and whitelist checks', () => {
  const doc = JSON.parse(fs.readFileSync(MIGRATIONS_PATH, 'utf8'))
  const res = validateMigrationsDoc(doc)
  assert.equal(res.ok, true, res.errors.join('; '))
  assert.equal(res.count, 21)
})

test('rejects protected repo insertion, npmUnpublishForbidden=false, and unsorted entries', () => {
  const doc = JSON.parse(fs.readFileSync(MIGRATIONS_PATH, 'utf8'))
  doc.policy.npmUnpublishForbidden = false
  doc.entries.push({
    from_repo: 'dsh-mask',
    from_pkg: 'dsh-mask',
    to_target: 'none',
    batch: 'Batch 11',
    category: 'RETIRED',
    reason: 'illegal test entry',
    deprecated_at: null,
    status: 'pending_archive',
  })

  const res = validateMigrationsDoc(doc)
  assert.equal(res.ok, false)
  assert.ok(res.errors.some((e) => e.includes('npmUnpublishForbidden')))
  assert.ok(res.errors.some((e) => e.includes('31-repo protected whitelist')))
  assert.ok(res.errors.some((e) => e.includes('out of alphabetical order')))
})
