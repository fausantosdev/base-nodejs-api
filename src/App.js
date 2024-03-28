const express = require('express')
const morgan = require('morgan')
const cors = require('cors')
const path = require('path')
const rfs = require('rotating-file-stream')

const logger = require('./shared/lib/logger')
const { SocketIo } = require('./shared/lib/SocketIo')

const routes = require('./app/routes')

const { Database } = require('./database/sequelize')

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

    #middlewares() {
        this.#server.use(express.json())

        if(process.env.PRODUCTION)
        {
            let accessLogStream = rfs.createStream('request.log', {
                interval: '1d', // rotate daily
                path: path.join(path.resolve(__dirname, '..'), 'log')
            })

            this.#server.use(morgan('combined', { stream: accessLogStream }))
        }
        else
        {
            this.#server.use(morgan('dev'))
        }  

        this.#server.use(cors())

        // Rota para os arquivos estáticos(imagens) dos posts.
        this.#server.use('/files', express.static(path.resolve(__dirname, '..', 'tmp', 'uploads')))
    }

    #routes() {
        this.#server.use('/',routes)
    }

    start() {
        Database.init()
            .then(() => {
                logger.info('~ database connection has been established successfully')
                
                if (this.#ioServer) {
                    this.#ioServer.start(this.#server).listen(this.#port, () => {
                        logger.info(`~ io server running on port ${this.#port}`)
                    })
                } else {
                    this.#server.listen(this.#port, () => {
                        logger.info(`~ ex server running on port ${this.#port}`)
                    })
                }
            })
            .catch(error => {
                logger.error(`~ database connection error: ${error}`)
            })
    }
}

module.exports = { App: new App() }