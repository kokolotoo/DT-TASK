import test from 'node:test';
import assert from 'node:assert/strict';
import { deleteTaskBatches } from '../utils/deleteTaskBatches.js';

test('deletes all task references in batches and reports committed progress', async () => {
  const refs = Array.from({ length: 501 }, (_, index) => index);
  const commits = [];
  let deleted = 0;
  await deleteTaskBatches(refs, () => {
    const batch = [];
    return {
      delete: (ref) => batch.push(ref),
      commit: async () => commits.push(batch),
    };
  }, (count) => { deleted += count; });

  assert.deepEqual(commits.map((batch) => batch.length), [500, 1]);
  assert.deepEqual(commits.flat(), refs);
  assert.equal(deleted, 501);
});

test('stops after a failed batch and reports only confirmed deletions', async () => {
  let attempts = 0;
  let deleted = 0;
  await assert.rejects(deleteTaskBatches(Array.from({ length: 1001 }), () => ({
    delete: () => {},
    commit: async () => {
      attempts += 1;
      if (attempts === 2) throw new Error('Commit failed');
    },
  }), (count) => { deleted += count; }), /Commit failed/);

  assert.equal(attempts, 2);
  assert.equal(deleted, 500);
});
