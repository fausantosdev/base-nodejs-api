function GlobalErrorHandler (err, req, res, next) {
  let errStatusCode = typeof err.code === 'number' ? err.code : 500
  let errMessage = err.message || 'Something went wrong'

  res.status(errStatusCode).json({
    status: false,
    data: null,
    message: errMessage,
    stack: process.env.NODE_ENV === 'development' ? err.stack : {}
  })
}

module.exports = { GlobalErrorHandler }
