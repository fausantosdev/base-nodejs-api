const { randomBytes, hashResetToken } = require('../shared/lib/hash')
const { generateToken, decodeToken } = require('../shared/lib/jwt')

const { AppError } = require('../shared/utils/app-error')

const mailer = require('../shared/lib/mailer')

class AuthService {
  #userRepository

  constructor (userRepository) {
    this.#userRepository = userRepository
  }

  signIn = async ({ email, password }) => {
    const user = await this.#userRepository.readOne({ where: { email } })

    if(!user) throw new AppError('Credenciais inválidas', 401)

    if(!(await user.checkPassword(password))) throw new AppError('Credenciais inválidas', 401)

    const { id, username, type } = user

    const token = generateToken({ user: { id, username, email, type } })

    return {
      user: {
        id,
        username
      },
      token
    }
  }

  signUp = async ({ name, username, email, password }) => {
    const usernameExixts = await this.#userRepository.readOne({ username })

    if (usernameExixts) throw new AppError('Username já está sendo utilizado', 409)

    const emailExixts = await this.#userRepository.readOne({ email })

    if (emailExixts) throw new AppError('E-mail já está sendo utilizado', 409)

    const result = await this.#userRepository.create({
      name,
      username,
      email,
      password
    })

    const token = generateToken({
      user: {
        id: result.id,
        username: result.username,
        email: result.email,
        type: 'user'
      }
    })

    return {
      user: {
        id: result.id,
        username: result.username
      },
      token
    }
  }

  refreshToken = async (token) => {
    const decoded = decodeToken(token)

    const { user } = decoded

    const userExists = await this.#userRepository.readOne({ id: user.id })

    if (!userExists) throw new AppError('Token inválido [rt]', 401)

    const { id, username, email, type } = userExists

    const newToken = generateToken({
      user: {
        id,
        username,
        email,
        type
      }
    })

    return {
      user: {
        id,
        username
      },
      newToken
    }
  }

  forgotPassword = async (email) => {
    const user = await this.#userRepository.readOne({ email })

    // Do not reveal whether an e-mail is registered. The controller always
    // returns a successful generic response for this use case.
    if(!user) return

    const token = randomBytes(32)

    const now = new Date()// Data de expiração do token

    now.setHours(now.getHours() + 1)// Expira em 1 hora

    const updated = await this.#userRepository.update({
      password_reset_token: hashResetToken(token),
      password_reset_expires: now
    }, { id: user.id })

    if(!updated) throw new AppError('Ocorreu um erro ao redefinir sua senha, por favor tente mais tarde. [1]')

    const mailSended = await mailer.sendMail({
      from: 'flavio-_santos@hotmail.com',
      to: user.email,
      subject: '[NodeJS Base API] - Recuperação de Senha',
      text: 'Este é p token para recuperar sua senha',
      template: 'mail',
      context: {
        token
      }
    })

    return {
      user
    }
  }

  resetPassword = async (token, email, newPassword) => {
    const user = await this.#userRepository.readOne({ where: { email } })

    if (!user) throw new AppError('Token inválido', 400)

    // Verificar se o token for nulo?
    if (hashResetToken(token) !== user.password_reset_token) throw new AppError('Token inválido', 400)

    const now = new Date()

    if (!user.password_reset_expires || now > user.password_reset_expires) {
      throw new AppError('Token expirado, solicite um novo', 400)
    }

    const result = await this.#userRepository.update({
      password: newPassword,
      password_reset_token: null,
      password_reset_expires: null
    }, { id: user.id })

    if (!result) throw new AppError('Ocorreu um erro ao atualizar sua senha, por favor, tente novamente')

    return true
  }
}

module.exports = { AuthService }
