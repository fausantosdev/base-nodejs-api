const { createClient } = require('redis')
const logger = require('../../shared/lib/logger')

const client = createClient({
    password: process.env.REDIS_PASSWORD,
    socket: {
        host: process.env.REDIS_URL,
        port: process.env.REDIS_PORT
    }
})

client.on('error', (err) => {
  console.error('x redis client error', err)
})

const redisHelper = {
  connect: async () => {
    if (!client.isOpen) {
      await client.connect()
      logger.info('~ redis connected')
    }
  },

  disconnect: () => {
    if (client.isOpen) {
      client.destroy()
      logger.info('~ redis disconected')
    }
  },

  set: async (key, value, expireInSeconds) => {
    await client.set(key, value)

    if (expireInSeconds) {
      await client.expire(key, expireInSeconds)
    }
  },

  get: async (key) => {
    return await client.get(key)
  },

  delete: async (key) => {
    await client.del(key)
  },

  incrementWithExpiry: async (key, expireInSeconds) => {
    const count = await client.incr(key)

    if (count === 1) {
      await client.expire(key, expireInSeconds)
    }

    return count
  }
}

module.exports = {
  redisHelper
}
