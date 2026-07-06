require('dotenv').config()

const { Database } = require('./data/sequelize')
const { redisHelper } = require('./data/redis/redis-helper')
const logger = require('./shared/lib/logger')

Database
  .init()
  .then(async () => {
    logger.info(`~ database connection has been established successfully`)

    await redisHelper.connect()

    require('./http/server')
      .Server
      .start(process.env.PORT || 3337)
  })
  .catch((error) => {
    logger.error(`x Oops! An error occurred:\n${error}`)
  })
