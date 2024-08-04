const { sign, verify } = require('jsonwebtoken')

const authConfig = require('../../config/auth')

const generateToken = (payload) => {
  return sign(payload, authConfig.secret, { expiresIn: authConfig.expiresIn })
}

const decodeToken = (token) => {
  return verify(token, authConfig.secret)
}

module.exports = {
  generateToken,
  decodeToken
}
