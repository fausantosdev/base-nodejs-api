function GlobalErrorHandler (err, req, res, next) {
  let errStatus = err.statusCode || 500
  let errMessage = err.message || 'Something went wrong'

  // Erro do Multer
  if (err.code === 'LIMIT_FILE_SIZE') {
    errStatus = 400
    errMessage = 'A imagem excede o tamanho máximo permitido. (2MB)'
  }

  res.status(errStatus).json({
    status: false,
    data: null,
    message: errMessage,
    stack: process.env.NODE_ENV === 'development' ? err.stack : {}
  })
}

module.exports = { GlobalErrorHandler }
