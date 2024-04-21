const { createServer } = require('http')
const { Server } = require('socket.io')

const logger = require('./logger')

class SocketIo {
    #io
    #server

    constructor (server) {
        this.#server = server
    }

    start() {
        const httpServer = createServer(this.#server)

        this.#io = new Server(httpServer, {
            cors: {
                origin: '*'
            }
        })

        this.#io.on('connection', (socket) => {
          logger.info(`socket id: ${socket.id}`)
          this.#server.request.io = socket
        })

        return httpServer
    }
}

module.exports = { SocketIo }