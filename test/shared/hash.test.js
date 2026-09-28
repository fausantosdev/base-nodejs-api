const test = require('node:test')
const assert = require('node:assert/strict')

const { hashResetToken } = require('../../src/shared/lib/hash')
const { AppError } = require('../../src/shared/utils/app-error')

test('hashResetToken is deterministic and does not expose the raw token', () => {
  const token = 'a-reset-token'

  assert.equal(hashResetToken(token), hashResetToken(token))
  assert.notEqual(hashResetToken(token), token)
  assert.equal(hashResetToken(token).length, 64)
})

test('AppError defaults to a client error and preserves an explicit status', () => {
  assert.equal(new AppError('Invalid input').statusCode, 400)
  assert.equal(new AppError('Missing resource', 404).statusCode, 404)
})
