const test = require('node:test')
const assert = require('node:assert/strict')
const jwt = require('jsonwebtoken')

const { checkUserOrIsAdmin } = require('../../src/http/middlewares/auth')

const makeResponse = () => {
  const response = { statusCode: null, body: null }
  response.status = (statusCode) => {
    response.statusCode = statusCode
    return response
  }
  response.json = (body) => {
    response.body = body
    return response
  }
  return response
}

test('current-user routes authorize an authenticated non-admin without an id parameter', async () => {
  const originalSecret = process.env.JWT_SECRET
  process.env.JWT_SECRET = 'test-secret'
  const token = jwt.sign({ user: { id: 7, type: 'user' } }, process.env.JWT_SECRET)
  const req = { headers: { authorization: `Bearer ${token}` }, params: {} }
  const res = makeResponse()
  let nextCalled = false

  await checkUserOrIsAdmin(req, res, () => { nextCalled = true })

  assert.equal(nextCalled, true)
  assert.equal(res.statusCode, null)
  process.env.JWT_SECRET = originalSecret
})

test('malformed authorization headers are rejected', async () => {
  const req = { headers: { authorization: 'Token abc' }, params: {} }
  const res = makeResponse()

  await checkUserOrIsAdmin(req, res, () => assert.fail('next must not be called'))

  assert.equal(res.statusCode, 401)
  assert.equal(res.body.status, false)
})
