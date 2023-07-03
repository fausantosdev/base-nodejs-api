require('dotenv').config()

const logger = require('../src/utils/logger')

const app = require('./App')

const PORT = app.get('port')

app.listen(PORT, () => {
    logger.info(`server running on port ${PORT}`)
})