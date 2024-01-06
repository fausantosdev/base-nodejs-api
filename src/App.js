const express = require('express')
const morgan = require('morgan')
const cors = require('cors')
const path = require('path')
const rfs = require('rotating-file-stream')
const { createServer } = require('http')
const { Server } = require('socket.io')

const routes = require('./app/routes')

const logger = require('./shared/utils/logger')

require('./database')

class App {
    #port
    #server
    #httpServer

    constructor() {
        this.#port = process.env.PORT || 5000
        this.#server = express()

        this.#socket()
        this.#middlewares()
        this.#routes()
    }

    #socket() {
        const httpServer = createServer(this.#server)

        const io = new Server(httpServer, {
            cors: {
                origin: '*'
            }
        })

        io.on('connection', (socket) => {
          logger.info(`socket id: ${socket.id}`)
        })

        this.#server.use((req, res, next) => {
            req.io = io

            return next()
        })

        this.#httpServer = httpServer
    }

    #middlewares() {
        //this.#server.set('port', process.env.PORT || 5000)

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
        this.#httpServer.listen(this.#port, () => {
            logger.info(`~ server running on port ${this.#port}`)
        })
    }
}

module.exports = new App()