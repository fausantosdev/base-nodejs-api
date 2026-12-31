module.exports = {
  openapi: '3.0.3',
  info: {
    title: 'Base NodeJS API',
    description:
      'Template/base de API REST em Node.js com autenticação JWT, usuários, posts/comentários/reações e upload de arquivos. Documentação manual em arquivos separados (pasta docs), desacoplada do código das rotas.',
    version: '1.0.0',
    contact: {
      name: 'Flávio Santos',
      url: 'https://github.com/fausantosdev',
    },
    license: {
      name: 'MIT',
    },
  },
  servers: [
    {
      url: 'http://localhost:3337',
      description: 'Local server',
    },
  ],
  tags: [
    { name: 'Auth', description: 'Cadastro, login, recuperação de senha e sessão' },
    { name: 'Users', description: 'Usuários e perfil' },
    { name: 'Posts', description: 'Posts, comentários e reações' },
    { name: 'Files', description: 'Upload e gerenciamento de arquivos' },
  ],
}
