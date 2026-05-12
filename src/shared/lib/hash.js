const crypto = require('node:crypto')
const bcrypt = require('bcrypt')

const hash = async (text, salt) => {
  return await bcrypt.hash(text, salt)
}

const compare = async  (text, hash) => {
  return await bcrypt.compare(text, hash)
}

const randomBytes = (size) => {
  return crypto.randomBytes(size).toString('hex')
}

module.exports = {
  hash,
  compare,
  randomBytes
}
