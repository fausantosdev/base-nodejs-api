module.exports = {
  "/file": {
    "get": {
      "tags": [
        "Files"
      ],
      "summary": "Listar arquivos do usuário",
      "description": "Rate limit: 200 requisições/minuto.",
      "security": [
        {
          "bearerAuth": []
        }
      ],
      "responses": {
        "200": {
          "description": "Lista de arquivos",
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "status": {
                    "type": "boolean",
                    "example": true
                  },
                  "data": {
                    "type": "array",
                    "items": {
                      "$ref": "#/components/schemas/File"
                    }
                  },
                  "message": {
                    "type": "string",
                    "example": "Success"
                  }
                }
              }
            }
          }
        },
        "401": {
          "$ref": "#/components/responses/Unauthorized"
        }
      }
    }
  },
  "/file/{id}": {
    "get": {
      "tags": [
        "Files"
      ],
      "summary": "Buscar arquivo pelo ID",
      "description": "Rate limit: 200 requisições/minuto.",
      "security": [
        {
          "bearerAuth": []
        }
      ],
      "parameters": [
        {
          "name": "id",
          "in": "path",
          "required": true,
          "description": "ID do arquivo",
          "schema": {
            "type": "integer"
          }
        }
      ],
      "responses": {
        "200": {
          "description": "Arquivo encontrado",
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "status": {
                    "type": "boolean",
                    "example": true
                  },
                  "data": {
                    "$ref": "#/components/schemas/File"
                  },
                  "message": {
                    "type": "string",
                    "example": "Success"
                  }
                }
              }
            }
          }
        },
        "401": {
          "$ref": "#/components/responses/Unauthorized"
        },
        "404": {
          "$ref": "#/components/responses/NotFound"
        }
      }
    }
  }
}
