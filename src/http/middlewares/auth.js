const jwt = require('jsonwebtoken')
const { promisify } = require('util')

const verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization

  if (!authHeader) {
      return res.status(401).json({
          status: false,
          data: null,
          message: 'Token not provided'
      })
  }

  const [scheme, token] = authHeader.split(' ')

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({
      status: false,
      data: null,
      message: 'Token inválido'
    })
  }

  try {
    const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET)

    req.user = decoded.user

    return next()
  } catch (err) {
    return res.status(401).json({
       status: false,
       data: null,
       message: err.message
    })
  }
}

const isAdmin = (req, res, next) => {
  verifyToken(req, res, () => {
    try {
      if(req.user.type === 'admin'){
        return next()
      }else{
          return res.status(403).json({
          status: false,
          data: null,
          message: 'Restricted'
        })
      }
    } catch (err) {
      return res.status(401).json({
         status: false,
         data: null,
         message: err.message
      })
    }
  })
}

const checkUserOrIsAdmin = (req, res, next) => {
  verifyToken(req, res, () => {
    try {
      // Routes for the current user do not carry an id parameter. In that case
      // authentication is sufficient; resource ownership is enforced by services.
      if(!req.params.id || req.user.id == req.params.id || req.user.type === 'admin'){
        return next()
      }else{
        return res.status(403).json({
          status: false,
          data: null,
          message: 'Restricted'
        })
      }
    } catch (err) {
      return res.status(401).json({
         status: false,
         data: null,
         message: err.message
      })
    }
  })
}

module.exports = {
  verifyToken,
  isAdmin,
  checkUserOrIsAdmin
}
