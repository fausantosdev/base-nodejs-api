const { Router } = require('express')

const authRoutes = require('./auth')
const userRoutes = require('./user')

const routes = Router()

routes.use('/auth',authRoutes)
routes.use('/user',userRoutes)

module.exports = routes