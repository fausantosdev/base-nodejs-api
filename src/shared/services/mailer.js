const nodemailer = require('nodemailer')
const hbs = require('nodemailer-express-handlebars')
const { resolve } = require('path')

const { host, port, auth } = require('../../config/nodemailer') 

const transport = nodemailer.createTransport({
    host, port, auth
})

transport.use('compile', hbs({
    viewEngine: {
        extname: '.handlebars',
        partialsDir: resolve(__dirname, '..', 'resources', 'mail'),
        defaultLayout: false
    },
    viewPath: resolve(__dirname, '..', 'resources', 'mail'),
    extName: '.handlebars'
}))

module.exports = transport