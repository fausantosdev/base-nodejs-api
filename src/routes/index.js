const { Router } = require('express')

const { balance } = require('../middlewares/balance')

const authRoutes = require('./auth')
const userRoutes = require('./user')

const routes = Router()

routes.use(balance(null, 60))

routes.use('/auth',authRoutes)
routes.use('/user',userRoutes)

module.exports = routes