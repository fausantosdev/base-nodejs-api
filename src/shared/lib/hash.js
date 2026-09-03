const crypto = require('node:crypto')
const bcrypt = require('bcrypt')

const hash = async (text) => {
  return await bcrypt.hash(process.env.APP_KEY + text, Number(process.env.SALT_ROUNDS))
}

const compare = async  (text, hash) => {
  return await bcrypt.compare(process.env.APP_KEY + text, hash)
}

const randomBytes = (size) => {
  return crypto.randomBytes(size).toString('hex')
}

const hashResetToken = (token) => {
  return crypto.createHash('sha256').update(token).digest('hex')
}

module.exports = {
  hash,
  compare,
  randomBytes,
  hashResetToken
}
