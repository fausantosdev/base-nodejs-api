const createPaths = require('./create')
const getPaths = require('./get')
const commentsPaths = require('./comments')
const updatePaths = require('./update')
const deletePaths = require('./delete')
const likePaths = require('./like')

const mergePaths = (...parts) => {
  const merged = {}
  for (const part of parts) {
    for (const [path, operations] of Object.entries(part)) {
      merged[path] = { ...merged[path], ...operations }
    }
  }
  return merged
}

module.exports = mergePaths(createPaths, getPaths, commentsPaths, updatePaths, deletePaths, likePaths)
