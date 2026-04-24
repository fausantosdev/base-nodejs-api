const { Router } = require('express')

const { rateLimiter } = require('../middlewares/rate-limiter')

const authRoutes = require('./auth')
const userRoutes = require('./user')
const postRoutes = require('./post')

const routes = Router()

//routes.use(rateLimiter('app', 10))

routes.use('/auth', authRoutes)
routes.use('/user', userRoutes)
routes.use('/post', postRoutes)

module.exports = routes
