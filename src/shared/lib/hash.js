const crypto = require('crypto')

const randomBytes = (size) => {
  return crypto.randomBytes(size).toString('hex')
}

module.exports = {
  randomBytes
}
