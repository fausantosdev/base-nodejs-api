function GlobalErrorHandler (err, req, res, next) {
  const errStatusCode = typeof err.statusCode === 'number'
    ? err.statusCode
    : typeof err.code === 'number' ? err.code : 500
  let errMessage = err.message || 'Something went wrong'

  res.status(errStatusCode).json({
    status: false,
    data: null,
    message: errMessage,
    details: err.details,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  })
}

module.exports = { GlobalErrorHandler }
