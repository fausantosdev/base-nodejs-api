const auth = require('./auth')
const users = require('./users')
const posts = require('./posts')
const files = require('./files')
const common = require('./common')

module.exports = {
  components: {
    schemas: {
      ...auth,
      ...users,
      ...posts,
      ...files,
      ...common.schemas,
    },
    responses: {
      ...common.responses,
    },
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Token JWT retornado no sign-in, enviado no header Authorization: Bearer <token>',
      },
    },
  },
}
