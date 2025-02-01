const { sign, verify } = require('jsonwebtoken')

const generateToken = (payload) => {
  return sign(payload,
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRATION_TIME
    })
}

const decodeToken = (token) => {
  return verify(token, process.env.JWT_SECRET)
}

module.exports = {
  generateToken,
  decodeToken
}
