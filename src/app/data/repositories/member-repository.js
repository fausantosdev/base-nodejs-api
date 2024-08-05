const { Member }= require('../../../data/sequelize/models/member')

class MemberRepository {
    #member

    constructor () {
        this.#member = Member
    }

    create = async ({ user_id, chat_id }) => {
        const member = await this.#member.create({
            user_id,
            chat_id
        })

        return member
    }

    read = async (where = {}) => {
        const member = where ?
            await this.#member.findAll({ where }) :
            await this.#member.findAll()

        if (!member) return false

        return member
    }

    readOne = async (where) => {
        const member = await this.#member.findOne({ where })

        if (!member) return false

        return member
    }

    update = async (data, where) => {
        const member = await this.#member.findOne({ where })

        if (!member) return false

        const updated = await member.update(data)

        return updated
    }

    delete = async (where) => {
        const member = await this.#member.findOne({ where })

        if (!member) return false // Retorna false caso não exista

        const deleted = member.destroy()

        return deleted
    }
}

module.exports = { MemberRepository }
