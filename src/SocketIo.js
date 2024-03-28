const { createServer } = require('http')
const { Server } = require('socket.io')

const logger = require('../src/shared/utils/logger')

class SocketIo {
    #io

    static start(server) {
        const httpServer = createServer(server)

        this.io = new Server(httpServer, {
            cors: {
                origin: '*'
            }
        })

        this.io.on('connection', (socket) => {
          logger.info(`socket id: ${socket.id}`)
        })

        logger.info('~ start socket.io server')

        return httpServer
    }
}

module.exports = { SocketIo }