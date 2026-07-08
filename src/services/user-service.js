const { raw } = require('express')
const { AppError } = require('../shared/utils/app-error')
const { removeFile } = require('../shared/utils/remove-file')
const { StorageProviderFactory } = require('../shared/utils/storage')

/**
 * Regras de negócio
 */

class UserService {
  #userRepository
  #fileService

  constructor (userRepository, fileService) {
    this.#userRepository = userRepository,
    this.#fileService = fileService
  }

  create = async ({ name, username, email, password }) => {
    const usernameExixts = await this.#userRepository.readOne({ username })

    if (usernameExixts) throw new AppError('Username já está sendo utilizado')

    const emailExixts = await this.#userRepository.readOne({ email })

    if (emailExixts) throw new AppError('E-mail já está sendo utilizado')

    const result = await this.#userRepository.create({
      name,
      username,
      email,
      password
    })

    return result
  }

  read = async (where) => {
    const result = await this.#userRepository.read({
      where,
      exclude: [
        'id',
        'password_hash',
        'password_reset_token',
        'password_reset_expires',
        'updated_at'
      ],
      raw: true
    })

    if ( !result ) throw new AppError('Usuário não encontrado')

    return result.map(user => ({
      ...user,
      avatar: user.avatar && `${process.env.STORAGE_URL}/${user.avatar}`
    }))
  }

  getUser = async (id) => {
    const result = await this.#userRepository.readOne({
      where: { id },
      exclude: [
        'id',
        'password_hash',
        'password_reset_token',
        'password_reset_expires'
      ],
      raw: true
    })

    return {
      ...result,
      avatar: result.avatar && `${process.env.STORAGE_URL}/${result.avatar}`
    }
  }

  readOne = async (where) => {
    const result = await this.#userRepository.readOne({
      where,
      exclude: [
        'id',
        'password_hash',
        'password_reset_token',
        'password_reset_expires',
        'updatedAt'
      ],
      raw: true
    })// <- { where: { name: name }, exclude: [ 'password_hash', 'any_field' ] }

    if ( !result ) throw new AppError('Usuário não encontrado')

    return {
      ...result,
      avatar: result.avatar && `${process.env.STORAGE_URL}/${result.avatar}`
    }
  }

  update = async (data, where) => {
    if ( Object.keys(data).length === 0 ) throw new AppError('Nenhum dado enviado', 400)

    /*
        LEMBRAR: validar campos unicos para evitar que atualize com mesmo nome dos outros
    */

    const result = await this.#userRepository.update(data, where)// -> { name: Maria }, { id: 332 }

    if (!result) throw new AppError('Usuário não encontrado')

    return result
  }

  updateAvatar = async ({ userId, avatar }) => {
    const userExists = await this.#userRepository.readOne({
      where: { id: userId }
    })

    if (!userExists) throw new AppError('Usuário não encontrado')

    if (userExists.avatar) await this.#fileService.delete({ name: userExists.avatar })

    const updatedUser = await this.#userRepository.update(
      { avatar },
      { id: userId }
    )

    return {
      id: updatedUser.id,
      avatar: updatedUser.avatar
    }
  }

  delete = async (where) => {
    const result = await this.#userRepository.delete(where)// -> { name: Maria } or { id: 21 }

    if (!result) throw new AppError('Usuário não encontrado')

    return true
  }
}

module.exports = { UserService }
