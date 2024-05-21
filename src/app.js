const express = require('express')
const cors = require('cors')
const path = require('path')

const logger = require('./shared/lib/logger')
const { SocketIo } = require('./shared/lib/socket-io-server')
const { GlobalErrorHandler } = require('./shared/utils/global-error-handler')
const { httpLogs } = require('./app/http/middlewares/http-logs')

const { Database } = require('./data/sequelize')

const routes = require('./routes')

class App {
    #port
    #server
    #ioServer

    constructor() {
        this.#port = process.env.PORT || 5000
        this.#server = express()
        this.#ioServer = new SocketIo(this.#server)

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

    start = async () => {
        if ( await Database.init() ) {
            if (this.#ioServer) {
                this.#ioServer.start().listen(this.#port, () => {
                    logger.info(`~ server running on port ${this.#port}`)
                })
            } else {
                this.#server.listen(this.#port, () => {
                    logger.info(`~ server running on port ${this.#port}`)
                })
            }
        }
    }
}

module.exports = { App: new App() }