const { Router } = require('express')

const authRoutes = require('./auth')
const userRoutes = require('./user')

const { balance } = require('../middlewares/balance')

const routes = Router()

routes.use(balance())

routes.use('/auth',authRoutes)
routes.use('/user',userRoutes)
//routes.use('/teste',testesRoutes)

module.exports = routes