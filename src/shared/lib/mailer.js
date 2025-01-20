const nodemailer = require('nodemailer')
const hbs = require('nodemailer-express-handlebars')
const { resolve } = require('path')

const transport = nodemailer.createTransport({
    host: process.env.MAIL_HOST,
    port: process.env.MAIL_PORT,
    auth: {
      user: process.env.MAIL_USER,
      pass: process.env.MAIL_PASS
    }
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
