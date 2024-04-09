const { sign, verify } = require('jsonwebtoken')
const crypto = require('crypto')

const authConfig = require('../../config/auth')

const CustomError = require('../../shared/utils/CustomError')

const { UserRepository } = require('../repositories/UserRepository')

const mailer = require('../../shared/lib/mailer')

class AuthService {
    #userRepository

    constructor (  ) {
        this.#userRepository = new UserRepository()
    }

    signIn = async ({ email, password }) => {                    
        const user = await this.#userRepository.readOne({ email })

        if(!user) throw new CustomError('Email não cadastrado no sistema')

        if(!(await user.checkPassword(password))) throw new CustomError('Senha incorreta')

        const { id, username, type } = user

        const token = this.#generateToken({ user: { id, username, email, type } })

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

        if (usernameExixts) throw new CustomError('Username já está sendo utilizado')

        const emailExixts = await this.#userRepository.readOne({ email })

        if (emailExixts) throw new CustomError('E-mail já está sendo utilizado')

        const result = await this.#userRepository.create({
            name,
            username,
            email,
            password
        })

        const token = this.#generateToken({ 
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
/*
        const { id, username, type } = user

        const token = this.generateToken({ user: { id, username, email, type } })
*/
        return result
    }

    refreshToken = async (token) => {
        const decoded = this.#decodeToken(token)

        const { user } = decoded

        const userExists = await this.#userRepository.readOne({ id: user.id })

        if (!userExists) throw new CustomError('Token inválido [rt]')

        const { id, username, email, type } = userExists

        const newToken = this.#generateToken({ 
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

        if(!user) throw new CustomError('E-mail não cadastrado no sistema')
        
        const token = crypto.randomBytes(20).toString('hex')// Gera o token

        const now = new Date()// Data de expiração do token

        now.setHours(now.getHours() + 1)// Expira em 1 hora

        const updated = await this.#userRepository.update({ password_reset_token: token, password_reset_expires: now }, { id: user.id })

        if(!updated) throw new CustomError('Ocorreu um erro ao redefinir sua senha, por favor tente mais tarde. [1]')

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
        const user = await this.#userRepository.readOne({ email })

        if (!user) throw new CustomError('Email não cadastrado no sistema')
        
        // Verificar se o token for nulo?
        if (token !== user.password_reset_token) throw new CustomError('Token inválido')
        
        const now = new Date()
 
        if (now > user.passwordResetExpires) throw new CustomError('Token expirado, solicite um novo')
    
        const result = await this.#userRepository.update({
            password: newPassword,
            password_reset_token: null,
            password_reset_expires: null
        }, { id: user.id })

        if (!result) throw new CustomError('Ocorreu um erro ao atualizar sua senha, por favor, tente novamente')

        return true
    }

    #generateToken = (payload) => {
        return sign(payload, authConfig.secret, { expiresIn: authConfig.expiresIn })
    }

    #decodeToken = (token) => {
        return verify(token, authConfig.secret)
    }
}

module.exports = { AuthService }

