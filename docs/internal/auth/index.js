const sign_upPaths = require('./sign-up')
const sign_inPaths = require('./sign-in')
const forgot_passwordPaths = require('./forgot-password')
const reset_passwordPaths = require('./reset-password')
const token_refreshPaths = require('./token-refresh')
const logoutPaths = require('./logout')

const mergePaths = (...parts) => {
  const merged = {}
  for (const part of parts) {
    for (const [path, operations] of Object.entries(part)) {
      merged[path] = { ...merged[path], ...operations }
    }
  }
  return merged
}

module.exports = mergePaths(sign_upPaths, sign_inPaths, forgot_passwordPaths, reset_passwordPaths, token_refreshPaths, logoutPaths)
