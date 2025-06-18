const { redisHelper } = require('../../../data/redis/redis-helper')
const { AppError } = require('../../../shared/utils/app-error')

const rateLimiter = (resource = null, limit = 5) => async (req, res, next) => {
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress

  const url = resource || req.originalUrl
  let key = `rate-limit-${url}-${ip}`

  try {
    const requestCount = Number(await redisHelper.get(key) || 0) + 1

    await redisHelper.set(key, String(requestCount), 60)

    if (requestCount > limit) throw new AppError('Aguarde 1 minuto antes de tentar novamente. Obrigado!', 401)

    next()
  } catch (error) {
    return res.status(error.code).json({
      status: false,
      data: null,
      message: error.message
    })
  }
}

module.exports = {
  rateLimiter
}
