const morgan = require('morgan')

function httpLogs(server) {
  if(process.env.PRODUCTION)
  {
    let accessLogStream = rfs.createStream('request.log', {
      interval: '1d', // rotate daily
      path: path.join(path.resolve(__dirname, '..'), 'log')
    })

    server.use(morgan('combined', { stream: accessLogStream }))
  }
  else
  {
    server.use(morgan('dev'))
  }  
}

module.exports = { httpLogs }