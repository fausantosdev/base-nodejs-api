const auth = require('./auth');
const users = require('./users');
const posts = require('./posts');
const files = require('./files');

const mergePaths = (...parts) => {
  const merged = {};
  for (const part of parts) {
    for (const [path, operations] of Object.entries(part)) {
      merged[path] = { ...merged[path], ...operations };
    }
  }
  return merged;
};

module.exports = mergePaths(auth, users, posts, files);
