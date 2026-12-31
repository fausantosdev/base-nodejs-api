module.exports = {
  "/post/{id}": {
    "delete": {
      "tags": [
        "Posts"
      ],
      "summary": "Excluir post (autor)",
      "description": "Rate limit: 10 requisições/minuto.",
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
          "description": "ID do post",
          "schema": {
            "type": "integer"
          }
        }
      ],
      "responses": {
        "200": {
          "description": "Sucesso",
          "content": {
            "application/json": {
              "schema": {
                "$ref": "#/components/schemas/MessageResponse"
              }
            }
          }
        },
        "401": {
          "$ref": "#/components/responses/Unauthorized"
        },
        "403": {
          "$ref": "#/components/responses/Forbidden"
        },
        "404": {
          "$ref": "#/components/responses/NotFound"
        }
      }
    }
  }
}
