const { createServer } = require('http')
const { Server } = require('socket.io')

const logger = require('../src/shared/utils/logger')

class SocketIo {
    static start(server) {
        const httpServer = createServer(server)

        const io = new Server(httpServer, {
            cors: {
                origin: '*'
            }
        })

        io.on('connection', (socket) => {
          logger.info(`socket id: ${socket.id}`)
        })

        server.use((req, res, next) => {
            req.io = io

            return next()
        })

        logger.info('~ start socket.io server')

        return httpServer
    }
}

module.exports = { SocketIo }