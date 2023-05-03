const { createClient } = require('redis')

const balance = (resource = null, limit = 5) => async (req, res, next) => {

    const client = createClient({
        url: 'redis://127.0.0.1:6379'
    })

    client.on('error', err => console.log('Redis Client Error: ', err))

    await client.connect()

    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress

    const url = resource || req.originalUrl
    key = `rate-limit-${url}-${ip}`
   
    const requestCount = Number(await client.get(key) || 0) + 1

    await client.set(key, requestCount, { EX: limit })

    if (requestCount > 5) {
        return res.status(401).json({
            status: false,
            data: null,
            message: 'Calma, aguarde 30 segundos e tente novamente'
        })
    }

    await client.disconnect()
   
    next()
}

module.exports = {
    balance
}