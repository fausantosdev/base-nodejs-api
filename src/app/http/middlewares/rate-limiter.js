const { createClient } = require('redis')

const rateLimiter = (resource = null, limit = 5) => async (req, res, next) => {

    const client = createClient({
        password: process.env.REDIS_PASSWORD,
        socket: {
            host: process.env.REDIS_URL,
            port: process.env.REDIS_PORT
        }
    })

    client.on('error', err => console.log('Redis Client Error: ', err))

    await client.connect()

    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress

    const url = resource || req.originalUrl
    let key = `rate-limit-${url}-${ip}`

    const requestCount = Number(await client.get(key) || 0) + 1

    await client.set(key, requestCount, { expiration: 60 })

    if (requestCount > limit) {
        return res.status(401).json({
            status: false,
            data: null,
            message: 'Aguarde 1 minuto antes de tentar novamente. Obrigado!'
        })
    }

    await client.disconnect()

    next()
}

module.exports = {
    rateLimiter
}
