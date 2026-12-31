module.exports = {
  "/file/pending/delete": {
    "delete": {
      "tags": [
        "Files"
      ],
      "summary": "Remover arquivos pending (admin)",
      "description": "Rota administrativa: exige usuário do tipo admin. Remove os arquivos com status `pending`. Rate limit: 5 requisições/minuto.",
      "security": [
        {
          "bearerAuth": []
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
        }
      }
    }
  }
};
