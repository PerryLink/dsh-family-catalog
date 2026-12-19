/**
 * @typedef {object} CatalogPackage
 * @property {string} name
 * @property {string} [version]
 * @property {string} [status]
 * @property {string} [updatedAt]
 * @property {string} [yankReason]
 */
/**
 * @typedef {object} CatalogLike
 * @property {CatalogPackage[]} [packages]
 * @property {unknown[]} [yanked]
 */
/**
 * Applies a real-time Release Webhook event to the catalog index,
 * eliminating multi-day version lag and correcting stale `Frozen` labels on active releases.
 * @param {CatalogLike} catalog
 * @param {{ packageName: string, version: string, publishedAt?: string }} event
 * @returns {CatalogLike & { packages: CatalogPackage[] }}
 */
export function applyReleaseWebhookEvent(catalog, event) {
  const packages = Array.isArray(catalog?.packages) ? catalog.packages.map((p) => ({ ...p })) : [];
  const idx = packages.findIndex((p) => p.name === event.packageName);
  const nextEntry = {
    ...(idx >= 0 ? packages[idx] : { name: event.packageName }),
    version: event.version,
    status: 'active',
    updatedAt: event.publishedAt || new Date().toISOString(),
  };
  if (idx >= 0) {
    packages[idx] = nextEntry;
  } else {
    packages.push(nextEntry);
  }
  return { ...catalog, packages };
}

/**
 * Kill-Switch emergency Yank: immediately marks a compromised package version as yanked
 * so DSH Market clients block installation within minutes.
 * @param {CatalogLike} catalog
 * @param {{ packageName: string, version: string, reason?: string, yankedAt?: string }} event
 * @returns {CatalogLike & { packages: CatalogPackage[], yanked: unknown[] }}
 */
export function applyKillSwitchYank(catalog, { packageName, version, reason, yankedAt = new Date().toISOString() }) {
  const yanked = Array.isArray(catalog?.yanked) ? [...catalog.yanked] : [];
  yanked.push({ packageName, version, reason, yankedAt });
  const packages = (catalog?.packages || []).map((p) =>
    p.name === packageName && p.version === version
      ? { ...p, status: 'yanked', yankReason: reason }
      : p,
  );
  return { ...catalog, packages, yanked };
}
