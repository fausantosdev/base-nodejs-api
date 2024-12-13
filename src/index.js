require('dotenv').config()

const { App } = require('./app')

App.start(process.env.PORT || 3337)
