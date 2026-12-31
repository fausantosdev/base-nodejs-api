module.exports = {
  "schemas": {
    "ErrorResponse": {
      "type": "object",
      "properties": {
        "status": {
          "type": "boolean",
          "example": false
        },
        "data": {
          "nullable": true,
          "example": null
        },
        "message": {
          "type": "string",
          "example": "Error message"
        }
      }
    },
    "MessageResponse": {
      "type": "object",
      "properties": {
        "status": {
          "type": "boolean",
          "example": true
        },
        "data": {
          "nullable": true,
          "example": null
        },
        "message": {
          "type": "string",
          "example": "Success"
        }
      }
    }
  },
  "responses": {
    "BadRequest": {
      "description": "Requisição inválida (validação ou regra de negócio)",
      "content": {
        "application/json": {
          "schema": {
            "$ref": "#/components/schemas/ErrorResponse"
          }
        }
      }
    },
    "Unauthorized": {
      "description": "Token não informado, inválido ou expirado",
      "content": {
        "application/json": {
          "schema": {
            "$ref": "#/components/schemas/ErrorResponse"
          }
        }
      }
    },
    "Forbidden": {
      "description": "Acesso restrito",
      "content": {
        "application/json": {
          "schema": {
            "$ref": "#/components/schemas/ErrorResponse"
          }
        }
      }
    },
    "NotFound": {
      "description": "Recurso não encontrado",
      "content": {
        "application/json": {
          "schema": {
            "$ref": "#/components/schemas/ErrorResponse"
          }
        }
      }
    },
    "Conflict": {
      "description": "Conflito (e-mail ou username já cadastrado)",
      "content": {
        "application/json": {
          "schema": {
            "$ref": "#/components/schemas/ErrorResponse"
          }
        }
      }
    }
  }
}
