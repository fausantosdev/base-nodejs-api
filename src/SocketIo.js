const { createServer } = require('http')
const { Server } = require('socket.io')

const logger = require('../src/shared/utils/logger')

class SocketIo {
    #io
    #socket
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
          this.#socket = socket
        })

        logger.info('~ start socket.io server')

        return httpServer
    }

    emit(event, data) {
        this.#socket.send(event, data)
    }

    on(event) {
        this.#socket.on(event, data)

        return data
    }
}

module.exports = { SocketIo }