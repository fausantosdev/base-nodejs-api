const { createServer } = require('http')
const { Server } = require('socket.io')

const logger = require('./logger')

class SocketIo {
  //#io
  //#server

  //constructor (server) {
  //  this.#server = server
  //}

  start(server) {
    const httpServer = createServer(server)

    const io = new Server(httpServer, {
      cors: {
        origin: '*'
      }
    })

    io.on('connection', (socket) => {
      logger.info(`socket id: ${socket.id}`)
      server.request.io = socket
    })

    return httpServer
  }
}

module.exports = { IO: new SocketIo() }
