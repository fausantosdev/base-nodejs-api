const Yup = require('yup')

const { convertErrorCode } = require('../../shared/utils/functions')

const AuthService = require('../services/AuthService')

//const RecoverPasswordService = require('../services/auth/RecoverPasswordService')

class AuthController {
    async signIn(req, res) {
        try {
            const schema = Yup.object().shape({
                email: Yup.string().email().required('E-mail é obrigatório'),
                password: Yup.string().required('Senha é obrigatória')
            })
            
            await schema.validate(req.body, { abortEarly: false })

            const result = await AuthService.signIn(req.body)

            return res.json({
                status: true,
                data: result,
                message: ''
            })
        } catch (error) {
            const err = {
                code: error instanceof Yup.ValidationError ? 400 : convertErrorCode(error.code),
                message: error instanceof Yup.ValidationError ? error.errors : error.message
            }

            return res.status(err.code).json({
                status: false,
                data: null,
                message: err.message
            })
        }     
    }

    async signUp(req, res){   
        try {
            const schema = Yup.object().shape({
                name: Yup.string().required('Nome é obrigatório'),
                username: Yup.string().required('Username é obrigatório'),
                email: Yup.string().email().required('E-mail é obrigatório'),
                password: Yup.string().min(8, 'Sua senha precisa ter no mínimo oito caracteres').max(100).required('Senha é obrigatória')
            })
    
            await schema.validate(req.body, { abortEarly: false })

            const result = await AuthService.signUp(req.body)

            return res.status(201).json({
                status: true,
                data: result,
                message: 'Usuário criado com sucesso'
            })

        } catch (error) {
            const err = {
                code: error instanceof Yup.ValidationError ? 400 : convertErrorCode(error.code),
                message: error instanceof Yup.ValidationError ? error.errors : error.message
            }

            return res.status(err.code).json({
                status: false,
                data: null,
                message: err.message
            })
        }
    }

    async tokenRefresh (req, res) {
        const token = req.headers.authorization.split(' ')[1]

        try {
            const result = await AuthService.refreshToken(token)

            return res.status(200).json({
                status: true,
                data: result,
                message: ''
            })
        } catch (error) {
            return res.status(error.code || 500).json({
                status: false,
                data: null,
                message: error.message
            })
        }
    }

    async forgotPassword (req, res) {
        const { email } = req.body

        try {
            const schema = Yup.object().shape({
                email: Yup.string().email().required('Você precisa fornecer um email para recuperar sua senha')
            })

            await schema.validate(req.body, { abortEarly: false })

            const result = await AuthService.forgotPassword(email)

            return res.status(200).json({
                status: true,
                data: null,
                message: 'Você receberá em seu e-mail um link para recuperar sua senha',
            })
        } catch (error) {
            const err = {
                code: error instanceof Yup.ValidationError ? 400 : convertErrorCode(error.code),
                message: error instanceof Yup.ValidationError ? error.errors : error.message
            }

            return res.status(err.code).json({
                status: false,
                data: null,
                message: err.message
            })
        }
    }

    logout(req, res) {
        try {
            delete req.user

            return res.status(200).json({
                status: true,
                data: null,
                message: ''
            })
        } catch (error) {
            return res.status(500).json({
                status: false,
                data: null,
                message: error.message
            })
        }
    }

    async resetPassword (req, res) {
        const { token, email, password } = req.body

        try {
            const schema = Yup.object().shape({
                email: Yup.string().email().required('Email é obrigatório'),
                token: Yup.string().required('Token é obrigatório'),
                password: Yup.string().required('Nova senha é obrigatória')
            })

            await schema.validate(req.body, { abortEarly: false })

            const result = await AuthService.resetPassword(token, email, password)

            return res.status(200).json({
                status: true,
                data: null,
                message: 'Senha atualizada! Faça seu login com sua nova senha.',
            })
        } catch (error) {
            const err = {
                code: error instanceof Yup.ValidationError ? 400 : convertErrorCode(error.code),
                message: error instanceof Yup.ValidationError ? error.errors : error.message
            }

            return res.status(err.code).json({
                status: false,
                data: null,
                message: err.message
            })
        }
    }
}

module.exports = new AuthController()