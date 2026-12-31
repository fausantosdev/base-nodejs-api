const createPaths = require('./create')
const getPaths = require('./get')
const deletePaths = require('./delete')
const delete_pendingPaths = require('./delete-pending')

const mergePaths = (...parts) => {
  const merged = {}
  for (const part of parts) {
    for (const [path, operations] of Object.entries(part)) {
      merged[path] = { ...merged[path], ...operations }
    }
  }
  return merged
}

module.exports = mergePaths(createPaths, getPaths, deletePaths, delete_pendingPaths)
