const dbConfig = require('../../config/sequelize')
const logger = require('../lib/logger')

module.exports = {
    convertErrorCode: function (errCode) {
        return errCode && errCode <= 500 ? errCode : 500
    },
    makeHash(tm){
        var characters = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXTZabcdefghiklmnopqrstuvwxyz'
        var random = ''
        for (var i = 0; i < tm; i++) {
            var rnum = Math.floor(Math.random() * characters.length)
            random += characters.substring(rnum, rnum + 1)
        }
        return random
    },
    toSlug(texto) {
        // Remove caracteres especiais usando uma expressão regular e substitui acentos
        var textoSemEspeciais = texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '')

        // Converte para letras minúsculas
        textoSemEspeciais = textoSemEspeciais.toLowerCase()

        // Substitui espaços por hífens
        var textoComHifens = textoSemEspeciais.replace(/\s+/g, '-')

        // Remove hífens duplicados
        var textoFinal = textoComHifens.replace(/-+/g, '-')

        // Remove hífens no início ou no fim do texto
        textoFinal = textoFinal.trim('-')

        return textoFinal
    },
    returnsBbSettings() {
      switch(process.env.NODE_ENV) {
        case 'production':
          logger.info(`~ loads production database settings`)
          return dbConfig.production
        default:
          logger.info(`~ loads development database settings`)
          return dbConfig.development
      }
    }
}
