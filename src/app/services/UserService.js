const CustomException = require('../../shared/utils/CustomException')
const UserRepository = require('../repositories/UserRepository')
const User = require('../models/User')

/**
 * Regras de negócio
 */

class UserService {
    async create ({ name, username, email, password }) {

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

        return result
    }

    async read (where) {
        const result = await UserRepository.read(where)// <- { name: name }

        if ( !result ) throw new CustomException('Usuário não encontrado')

        return result
    }

    async readOne (where) {
        const result = await UserRepository.readOne(where)

        if ( !result ) throw new CustomException('Usuário não encontrado')

        return result
    }

    async update (data, where) {
        if ( Object.keys(data).length === 0 ) throw new CustomException('Nenhum dado enviado', 400)

        /*
            LEMBRAR: validar campos unicos para evitar que atualize com mesmo nome dos outros
        */

        const result = await UserRepository.update(data, where)// -> { name: Maria }, { id: 332 }

        if (!result) throw new CustomException('Usuário não encontrado') 

        return result
    }

    async delete (where) {
        const result = await UserRepository.delete(where)// -> { name: Maria } or { id: 21 }
        
        if (!result) throw new CustomException('Usuário não encontrado') 

        return true
    }
}

module.exports = new UserService()