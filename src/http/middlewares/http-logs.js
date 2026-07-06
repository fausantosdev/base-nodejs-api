const rfs = require('rotating-file-stream')
const path = require('node:path')
const morgan = require('morgan')

function httpLogs(server) {
  if(process.env.NODE_ENV === 'production')
  {
    let accessLogStream = rfs.createStream('request.log', {
      interval: '1d', // rotate daily
      path: path.join(path.resolve(__dirname, '..', '..', '..', '..', 'storage'), 'logs')
    })

    server.use(morgan('combined', { stream: accessLogStream }))
  }
  else
  {
    server.use(morgan('dev'))
  }
}

module.exports = { httpLogs }
