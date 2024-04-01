const Member = require('../models/Member')

class MemberRepository {
    #member

    constructor () {
        this.#member = Member
    }

    async create ({ user_id, chat_id }) {  
        const member = await this.#member.create({
            user_id,
            chat_id
        })

        return member
    }

    async read (where = {}) {
        const member = where ? 
            await this.#member.findAll({ where }) :
            await this.#member.findAll()

        if (!member) return false

        return member
    }

    async readOne (where) {
        const member = await this.#member.findOne({ where })

        if (!member) return false

        return member
    }

    async update (data, where) {
        const member = await this.#member.findOne({ where })

        if (!member) return false

        const updated = await member.update(data)

        return updated
    }

    async delete (where) {
        const member = await this.#member.findOne({ where })

        if (!member) return false // Retorna false caso não exista

        const deleted = member.destroy()

        return deleted
    }
}

module.exports = new MemberRepository()