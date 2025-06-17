const express = require('express')
const cors = require('cors')
const path = require('path')

const logger = require('./shared/lib/logger')
const { IO } = require('./shared/lib/socket-io-server')
const { GlobalErrorHandler } = require('./shared/utils/global-error-handler')
const { httpLogs } = require('./app/http/middlewares/http-logs')

const routes = require('./app/http/routes')
const { error } = require('console')

class Server {
  #server

  constructor() {
    this.#server = express()

    this.#middlewares()
    this.#routes()
  }

  #middlewares = () => {
    this.#server.use(express.json())

    httpLogs(this.#server)

    this.#server.use(cors())

    // Rota para os arquivos estáticos(imagens) dos posts.
    this.#server.use('/files', express.static(path.resolve(__dirname, '..', 'tmp', 'uploads')))

    this.#server.use(GlobalErrorHandler)
  }

  #routes = () => {
    this.#server.use('/',routes)
  }

  start = async (port) => {
    IO
      .start(this.#server)
      .listen({
        port,
        host: '0.0.0.0'
      }, () => {
        logger.info(`~ server running on port ${port}`)
      })
  }
}

module.exports = { Server: new Server() }
