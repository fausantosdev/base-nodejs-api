const { User } = require('../../../data/sequelize/models/user')

/**
 * Acesso ao banco de dados
 */

class UserRepository {
    #user

    constructor () {
        this.#user = User
    }

    create = async ({ name, username, email, password }) => {
        const user = await this.#user.create({
            name,
            username,
            email,
            password
        })

        return user
    }

    read = async (where = {}) => {
        const user = where ?
            await this.#user.findAll({ where }) :
            await this.#user.findAll()

        if (!user) return false

        return user
    }

    readOne = async (where) => {
        const user = await this.#user.findOne({ where })

        if (!user) return false

        return user
    }

    update = async (data, where) => {
        const user = await this.#user.findOne({ where })

        if (!user) return false

        const updated = await user.update(data)

        return updated
    }

    delete = async (where) => {
        const user = await this.#user.findOne({ where })

        if (!user) return false // Retorna false caso não exista

        const deleted = user.destroy()

        return deleted
    }
}

module.exports = { UserRepository }
