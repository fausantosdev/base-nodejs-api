const CustomError = require('../../shared/utils/CustomError')
const { UserRepository } = require('../repositories/UserRepository')

/**
 * Regras de negócio
 */

class UserService {
    #userRepository

    constructor () {
        this.#userRepository = new UserRepository()
    }

    create = async ({ name, username, email, password }) => {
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

        return result
    }

    read = async (where) => {
        const result = await this.#userRepository.read(where)// <- { name: name }

        if ( !result ) throw new CustomError('Usuário não encontrado')

        return result
    }

    readOne = async (where) => {
        const result = await this.#userRepository.readOne(where)

        if ( !result ) throw new CustomError('Usuário não encontrado')

        return result
    }

    update = async (data, where) => {
        if ( Object.keys(data).length === 0 ) throw new CustomError('Nenhum dado enviado', 400)

        /*
            LEMBRAR: validar campos unicos para evitar que atualize com mesmo nome dos outros
        */

        const result = await this.#userRepository.update(data, where)// -> { name: Maria }, { id: 332 }

        if (!result) throw new CustomError('Usuário não encontrado') 

        return result
    }

    delete = async (where) => {
        const result = await this.#userRepository.delete(where)// -> { name: Maria } or { id: 21 }
        
        if (!result) throw new CustomError('Usuário não encontrado') 

        return true
    }
}

module.exports = { UserService }