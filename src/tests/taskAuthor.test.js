import test from 'node:test';
import assert from 'node:assert/strict';
import { authorNameFromClaims } from '../utils/taskAuthor.js';

test('uses the name from the authenticated token without modifying it', () => {
  assert.equal(authorNameFromClaims({ name: 'Иван Иванов' }), 'Иван Иванов');
  assert.equal(authorNameFromClaims({ name: '  Анна  ' }), '  Анна  ');
});

test('uses a fallback when the token name is missing, invalid or too long', () => {
  assert.equal(authorNameFromClaims({}), 'Потребител');
  assert.equal(authorNameFromClaims({ name: '' }), 'Потребител');
  assert.equal(authorNameFromClaims({ name: 123 }), 'Потребител');
  assert.equal(authorNameFromClaims({ name: 'а'.repeat(161) }), 'Потребител');
});
