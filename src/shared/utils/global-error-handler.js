function GlobalErrorHandler (err, req, res, next) {
  const errStatus = err.statusCode || 500
  const errMessage = err.message || 'Something went wrong'

  res.status(errStatus).json({
    status: false,
    data: null,
    message: errMessage,
    stack: process.env.NODE_ENV === 'development' ? err.stack : {}
  })
}

module.exports = { GlobalErrorHandler }