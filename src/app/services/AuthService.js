const { sign, verify } = require('jsonwebtoken')
const crypto = require('crypto')

const authConfig = require('../../config/auth')

const CustomException = require('../../shared/utils/CustomException')

const UserRepository = require('../repositories/UserRepository')

const mailer = require('../../shared/services/mailer')

class AuthService {
    async signIn ({ email, password }) {
                    
        const user = await UserRepository.readOne({ email })

        if(!user) throw new CustomException('Email não cadastrado no sistema')

        if(!(await user.checkPassword(password))) throw new CustomException('Senha incorreta')

        const { id, username, type } = user

        const token = this.generateToken({ user: { id, username, email, type } })

        return {
            user: {
                id,
                username
            },
            token
        }
    }

    async signUp ({ name, username, email, password }) {

        const usernameExixts = await UserRepository.readOne({ username })

        if (usernameExixts) throw new CustomException('Username já está sendo utilizado')

        const emailExixts = await UserRepository.readOne({ email })

        if (emailExixts) throw new CustomException('E-mail já está sendo utilizado')

        const result = await UserRepository.create({
            name,
            username,
            email,
            password
        })

        const token = this.generateToken({ 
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

    async refreshToken (token) {
        const decoded = this.decodeToken(token)

        const { user } = decoded

        const userExists = await UserRepository.readOne({ id: user.id })

        if (!userExists) throw new CustomException('Token inválido [rt]')

        const { id, username, email, type } = userExists

        const newToken = this.generateToken({ 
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

    async forgotPassword(email) {
        const user = await UserRepository.readOne({ email })

        if(!user) throw new CustomException('E-mail não cadastrado no sistema')
        
        const token = crypto.randomBytes(20).toString('hex')// Gera o token

        const now = new Date()// Data de expiração do token

        now.setHours(now.getHours() + 1)// Expira em 1 hora

        const updated = await UserRepository.update({ password_reset_token: token, password_reset_expires: now }, { id: user.id })

        if(!updated) throw new CustomException('Ocorreu um erro ao redefinir sua senha, por favor tente mais tarde. [1]')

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

    async resetPassword (token, email, newPassword) {
        const user = await UserRepository.readOne({ email })

        if (!user) throw new CustomException('Email não cadastrado no sistema')
        
        // Verificar se o token for nulo?
        if (token !== user.password_reset_token) throw new CustomException('Token inválido')
        
        const now = new Date()
 
        if (now > user.passwordResetExpires) throw new CustomException('Token expirado, solicite um novo')
    
        const result = await UserRepository.update({
            password: newPassword,
            password_reset_token: null,
            password_reset_expires: null
        }, { id: user.id })

        if (!result) throw new CustomException('Ocorreu um erro ao atualizar sua senha, por favor, tente novamente')

        return true
    }

    generateToken (payload) {
        return sign(payload, authConfig.secret, { expiresIn: authConfig.expiresIn })
    }

    decodeToken (token) {
        return verify(token, authConfig.secret)
    }
}

module.exports = new AuthService()

