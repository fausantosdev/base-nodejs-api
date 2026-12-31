module.exports = {
  "User": {
    "type": "object",
    "properties": {
      "id": {
        "type": "integer",
        "description": "ID do usuário",
        "example": 1
      },
      "name": {
        "type": "string",
        "description": "Nome do usuário",
        "example": "Flávio Santos"
      },
      "username": {
        "type": "string",
        "description": "Nome de usuário único",
        "example": "fausantosdev"
      },
      "email": {
        "type": "string",
        "format": "email",
        "description": "E-mail do usuário",
        "example": "flavio@email.com"
      },
      "avatar": {
        "type": "string",
        "nullable": true,
        "description": "Avatar do usuário",
        "example": "avatar.png"
      },
      "type": {
        "type": "string",
        "enum": [
          "admin",
          "user"
        ],
        "description": "Tipo/perfil do usuário",
        "example": "user"
      },
      "created_at": {
        "type": "string",
        "format": "date-time",
        "example": "2026-01-01T00:00:00.000Z"
      },
      "updated_at": {
        "type": "string",
        "format": "date-time",
        "example": "2026-01-01T00:00:00.000Z"
      }
    }
  },
  "UserUpdateRequest": {
    "type": "object",
    "properties": {
      "name": {
        "type": "string",
        "example": "Flávio Santos"
      },
      "username": {
        "type": "string",
        "example": "fausantosdev"
      },
      "email": {
        "type": "string",
        "format": "email",
        "example": "flavio@email.com"
      },
      "old_password": {
        "type": "string",
        "format": "password",
        "description": "Senha atual (necessária ao trocar a senha)"
      },
      "password": {
        "type": "string",
        "format": "password",
        "description": "Nova senha"
      }
    }
  },
  "UpdateAvatarRequest": {
    "type": "object",
    "required": [
      "avatar"
    ],
    "properties": {
      "avatar": {
        "description": "Avatar do usuário (arquivo enviado previamente via POST /file)",
        "oneOf": [
          {
            "type": "string"
          },
          {
            "type": "integer"
          }
        ],
        "example": 1
      }
    }
  }
}
