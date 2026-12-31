module.exports = {
  "/auth/token-refresh": {
    "post": {
      "tags": [
        "Auth"
      ],
      "summary": "Renovar o token de acesso",
      "description": "Usa o Bearer token válido atual e emite um novo token. Rate limit: 60 requisições/minuto.",
      "security": [
        {
          "bearerAuth": []
        }
      ],
      "responses": {
        "200": {
          "description": "Novo token gerado",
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
                    "$ref": "#/components/schemas/TokenResponse"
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
  }
}
