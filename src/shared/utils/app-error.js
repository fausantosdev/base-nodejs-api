class AppError extends Error {
  constructor (message, statusCode = 400, details = undefined) {
    super(message)
    this.name = 'AppError'
    this.statusCode = statusCode
    // `code` is kept while controllers are migrated to `statusCode`.
    this.code = statusCode
    this.details = details
  }
}

module.exports = { AppError }
