const logger = require('pino')({
    transport: {
        target: 'pino-pretty',
        options: {
            ignore: 'pid,hostname'
        }
    },
})

module.exports = logger