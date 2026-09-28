const { redisHelper } = require('../../data/redis/redis-helper')
const { AppError } = require('../../shared/utils/app-error')

const rateLimiter = (resource = null, limit = 5) => async (req, res, next) => {
  const forwardedFor = req.headers['x-forwarded-for']
  const ip = Array.isArray(forwardedFor)
    ? forwardedFor[0]
    : forwardedFor?.split(',')[0].trim() || req.socket.remoteAddress

  const url = resource || req.originalUrl
  let key = `rate-limit-${url}-${ip}`

  try {
    const requestCount = await redisHelper.incrementWithExpiry(key, 60)

    if (requestCount > limit) throw new AppError('Aguarde 1 minuto antes de tentar novamente. Obrigado!', 429)

    next()
  } catch (error) {
    return res.status(error.statusCode || 503).json({
      status: false,
      data: null,
      message: error.message
    })
  }
}

module.exports = {
  rateLimiter
}
