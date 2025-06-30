class AppError extends Error {
  constructor (message, code = 200) {
    super(message)
    this.code = code
  }
}

module.exports = { AppError }

