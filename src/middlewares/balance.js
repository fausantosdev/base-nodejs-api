const { createClient } = require('redis')

const balance = (resource = null, limit = 5) => async (req, res, next) => {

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

    await client.set(key, requestCount, { EX: limit })

    if (requestCount > 5) {
        return res.status(401).json({
            status: false,
            data: null,
            message: 'Uh-oh! Parece que alguém está com pressa! 🤣 Estamos recebendo muitas requisições suas muito rapidamente. Que tal fazer uma pausinha de 1 minuto para dar uma respirada? Assim garantimos a melhor experiência para todos. Muito obrigado pela compreensão e paciência!'
        })
    }

    await client.disconnect()
   
    next()
}

module.exports = {
    balance
}