// Vercel serverless entry for /v1/stats (WP-06a single source of truth stats).
import { existsSync, readFileSync } from 'node:fs'

const root = new URL('../artifacts/v1/plugins.json', import.meta.url)
const fallback = new URL('../deploy/artifacts/v1/plugins.json', import.meta.url)
const payload = JSON.parse(readFileSync(existsSync(root) ? root : fallback, 'utf8'))

/** @param {any} data */
function computeStats(data) {
  const list = Array.isArray(data) ? data : Array.isArray(data?.plugins) ? data.plugins : []
  /** @type {Record<string, number>} */
  const byStatus = {}
  /** @type {Record<string, number>} */
  const byGroup = {}
  for (const item of list) {
    const status = String(item?.status ?? 'active')
    const group = String(item?.group ?? item?.category ?? 'other')
    byStatus[status] = (byStatus[status] ?? 0) + 1
    byGroup[group] = (byGroup[group] ?? 0) + 1
  }
  return {
    schema: 'perrylink.catalog.stats/v1',
    generatedAt: data?.generatedAt ?? new Date().toISOString(),
    total: list.length,
    active: byStatus.active ?? list.length,
    byStatus,
    byGroup,
  }
}

const stats = computeStats(payload)

/** @param {any} _req @param {any} res */
export default function handler(_req, res) {
  res.statusCode = 200
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('access-control-allow-origin', '*')
  res.setHeader('cache-control', 'public, max-age=300, s-maxage=3600')
  res.end(JSON.stringify(stats))
}
