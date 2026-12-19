import test from 'node:test';
import assert from 'node:assert/strict';
import { applyReleaseWebhookEvent, applyKillSwitchYank } from './v2-webhook-and-yank.mjs';

test('applyReleaseWebhookEvent updates version and clears stale Frozen status', () => {
  const catalog = {
    packages: [{ name: 'dsh-memento', version: '0.2.0', status: 'frozen' }],
    yanked: /** @type {unknown[]} */ ([]),
  };
  const updated = applyReleaseWebhookEvent(catalog, {
    packageName: 'dsh-memento',
    version: '0.3.1',
    publishedAt: '2026-12-18T00:00:00Z',
  });
  assert.equal(updated.packages[0].version, '0.3.1');
  assert.equal(updated.packages[0].status, 'active');
});

test('applyKillSwitchYank marks compromised version as yanked', () => {
  const catalog = {
    packages: [{ name: 'dsh-example', version: '1.0.0', status: 'active' }],
    yanked: /** @type {unknown[]} */ ([]),
  };
  const next = applyKillSwitchYank(catalog, {
    packageName: 'dsh-example',
    version: '1.0.0',
    reason: 'CVE-2026-9999',
  });
  assert.equal(next.packages[0].status, 'yanked');
  assert.equal(next.yanked.length, 1);
});
