const { Router } = require('express')

const routes = Router()

routes.use('/auth', require('./auth'))
routes.use('/user', require('./user'))
routes.use('/post', require('./post'))
routes.use('/file', require('./file'))

module.exports = routes
