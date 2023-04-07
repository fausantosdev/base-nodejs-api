const Yup = require('yup')

const AuthService = require('../services/AuthService')
//const RecoverPasswordService = require('../services/auth/RecoverPasswordService')

class AuthController {
    async login(req, res) {
        // Validação dos dados
        try {
            const schema = Yup.object().shape({
                email: Yup.string().email().required('E-mail é obrigatório'),
                password: Yup.string().required('Senha é obrigatória')
            })
            
            await schema.validate(req.body, { abortEarly: false })
        } catch (error) {
            return res.status(400).json({
                status: false,
                data: null,
                message: error.errors
            })
        }

        // Login
        try {
            const result = await AuthService.login(req.body)

            return res.json({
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
        try {
            const schema = Yup.object().shape({
                email: Yup.string().email().required('Você precisa fornecer um email para recuperar sua senha')
            })

            await schema.validate(req.body, { abortEarly: false })
        } catch (error) {
            return res.status(400).json({
                status: false,
                data: null,
                message: error.errors
            })
        }

        const { email } = req.body

        try {
            const result = await AuthService.forgotPassword(email)

            return res.status(200).json({
                status: true,
                data: null,
                message: 'Você receberá em seu e-mail um link para recuperar sua senha',
            })
        } catch (error) {
            return res.status(error.code || 500).json({
                status: false,
                data: null,
                message: error.message,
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
        try {
            const schema = Yup.object().shape({
                email: Yup.string().email().required('Email é obrigatório'),
                token: Yup.string().required('Token é obrigatório'),
                password: Yup.string().required('Nova senha é obrigatória')
            })

            await schema.validate(req.body, { abortEarly: false })
        } catch (error) {
            return res.status(400).json({
                status: false,
                data: null,
                message: error.errors
            })
        }

        const { token, email, password } = req.body

        try {
            const result = await AuthService.resetPassword(token, email, password)

            return res.status(200).json({
                status: true,
                data: null,
                message: 'Senha atualizada! Faça seu login com sua nova senha.',
            })
        } catch (error) {
            return res.status(error.code || 500).json({
                status: false,
                data: null,
                message: error.message,
            })
        }
    }
}

module.exports = new AuthController()