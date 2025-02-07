require('dotenv').config()

const { Database } = require('./data/sequelize')
const logger = require('./shared/lib/logger')

Database
  .init()
  .then(() => {
    logger.info(`~ database connection has been established successfully`)

    require('./server')
      .Server
      .start(process.env.PORT || 3337)
    })
  .catch((error) => {
    logger.error(`x Oops! An error occurred:\n${error}`)
  })
