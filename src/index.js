require('dotenv').config()

const logger = require('../src/shared/utils/logger')

const app = require('./App')

const port = app.get('port')
const server = app.get('server')

server.listen(port, () => {
    logger.info(`server running on port ${port}`)
})