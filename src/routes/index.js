const { Router } = require('express')

const { balance } = require('../app/http/middlewares/balance')

const authRoutes = require('./auth')
const userRoutes = require('./user')
const postRoutes = require('./post')

const routes = Router()

//routes.use(balance(null, 60))

routes.use('/auth', authRoutes)
routes.use('/user', userRoutes)
routes.use('/post', postRoutes)

module.exports = routes