const { User } = require('../models/user')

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

        const {
          password: _password,
          password_hash,
          password_reset_token,
          password_reset_expires,
          ...safeUser } = user.toJSON()

        return safeUser
    }

    read = async ({ where = {}, exclude = [], raw = false }) => {
        const user = where ?
            await this.#user.findAll({
              where,
              attributes: {
                exclude
              },
              raw
            }) :
            await this.#user.findAll({ attributes: { exclude } })

        return user
    }

    readOne = async ({ where, exclude = [], raw = false, ...criteria }) => {
        const user = await this.#user.findOne({
          // Accept the repository's original shorthand while keeping a
          // conventional `{ where }` API for new use cases.
          where: where || criteria,
          attributes: {
            exclude
          },
          raw
        })

        if (!user) return false

        return user
    }

    update = async (data, where) => {
        const user = await this.#user.findOne({ where })

        if (!user) return false

        const updated = await user.update(data)

        const {
          password,
          password_hash,
          password_reset_token,
          password_reset_expires,
          ...safeUser } = updated.toJSON()

        return safeUser
    }

    delete = async (where) => {
        const user = await this.#user.findOne({ where })

        if (!user) return false // Retorna false caso não exista

        const deleted = user.destroy()

        return deleted
    }
}

module.exports = { UserRepository }
