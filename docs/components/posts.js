module.exports = {
  "Post": {
    "type": "object",
    "properties": {
      "id": {
        "type": "integer",
        "example": 1
      },
      "content": {
        "type": "string",
        "description": "Conteúdo do post/comentário",
        "example": "Meu primeiro post"
      },
      "user_id": {
        "type": "integer",
        "description": "ID do autor",
        "example": 1
      },
      "reference_post": {
        "type": "integer",
        "nullable": true,
        "description": "ID do post pai, quando é comentário",
        "example": null
      },
      "comments_count": {
        "type": "integer",
        "description": "Quantidade de comentários (calculada na leitura)",
        "example": 3
      },
      "likes_count": {
        "type": "integer",
        "description": "Quantidade de curtidas (calculada na leitura)",
        "example": 10
      },
      "liked_by_me": {
        "type": "boolean",
        "description": "Se o usuário logado curtiu o post",
        "example": false
      },
      "author": {
        "type": "object",
        "properties": {
          "id": {
            "type": "integer",
            "example": 1
          },
          "name": {
            "type": "string",
            "example": "Flávio Santos"
          }
        }
      },
      "files": {
        "type": "array",
        "items": {
          "$ref": "#/components/schemas/File"
        },
        "description": "Arquivos anexados ao post"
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
  "PostCreateRequest": {
    "type": "object",
    "required": [
      "content"
    ],
    "properties": {
      "content": {
        "type": "string",
        "example": "Meu primeiro post"
      },
      "file_id": {
        "type": "integer",
        "description": "ID de um arquivo pending para anexar ao post",
        "example": 1
      }
    }
  },
  "PostUpdateRequest": {
    "type": "object",
    "required": [
      "content"
    ],
    "properties": {
      "content": {
        "type": "string",
        "example": "Conteúdo atualizado do post"
      }
    }
  },
  "LikeResponse": {
    "type": "object",
    "description": "Resultado do toggle de curtida",
    "properties": {
      "liked": {
        "type": "boolean",
        "example": true
      },
      "likes_count": {
        "type": "integer",
        "example": 11
      }
    },
    "additionalProperties": true
  }
}
