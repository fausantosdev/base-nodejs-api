const createPaths = require('./create')
const getPaths = require('./get')
const profilePaths = require('./profile')
const updatePaths = require('./update')
const update_avatarPaths = require('./update-avatar')
const deletePaths = require('./delete')

const mergePaths = (...parts) => {
  const merged = {}
  for (const part of parts) {
    for (const [path, operations] of Object.entries(part)) {
      merged[path] = { ...merged[path], ...operations }
    }
  }
  return merged
}

module.exports = mergePaths(createPaths, getPaths, profilePaths, updatePaths, update_avatarPaths, deletePaths)
