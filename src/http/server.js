const express = require('express')
const cors = require('cors')
const path = require('path')
const swaggerUi = require('swagger-ui-express');

const logger = require('../shared/lib/logger')
const { GlobalErrorHandler } = require('../shared/utils/global-error-handler')
const { httpLogs } = require('./middlewares/http-logs')

const routes = require('./routes')

const swaggerDocument = require('./../../docs');

class Server {
  #server

  constructor() {
    this.#server = express()

    this.#middlewares()
    this.#routes()

    this.#server.use(GlobalErrorHandler)
  }

  #middlewares = () => {
    this.#server.use(express.json())

    httpLogs(this.#server)

    this.#server.use(cors())

    // Rota para os arquivos estáticos(imagens) dos posts.
    this.#server.use('/files', express.static(path.resolve(__dirname, '..', '..', 'storage', 'uploads')))

    this.#server.use('/docs', swaggerUi.serve);
    this.#server.get('/docs', swaggerUi.setup(swaggerDocument));
  }

  #routes = () => {
    this.#server.use('/',routes)
  }

  start = async (port) => {
    this.#server
      .listen({
        port,
        host: '0.0.0.0'
      }, () => {
        logger.info(`~ server running on port ${port}`)
      })
  }
}

module.exports = { Server: new Server() }
