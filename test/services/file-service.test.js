const test = require('node:test')
const assert = require('node:assert/strict')

const { FileService } = require('../../src/services/file-service')

test('attachToPost scopes a pending attachment to its owner', async () => {
  let lookup
  let update
  const repository = {
    readOne: async (criteria) => {
      lookup = criteria
      return { id: 12 }
    },
    update: async (data, criteria) => {
      update = { data, criteria }
      return { id: 12, ...data }
    }
  }
  const service = new FileService(repository)

  await service.attachToPost({ file_id: 12, post_id: 99, user_id: 7 })

  assert.deepEqual(lookup, { id: 12, user_id: 7, status: 'pending' })
  assert.deepEqual(update, {
    data: { post_id: 99, status: 'attached' },
    criteria: { id: 12 }
  })
})

test('attachToPost rejects a file that is not a pending file of the owner', async () => {
  const service = new FileService({ readOne: async () => false })

  await assert.rejects(
    service.attachToPost({ file_id: 12, post_id: 99, user_id: 7 }),
    { statusCode: 404 }
  )
})
