module.exports = {
  "/auth/forgot-password": {
    "post": {
      "tags": [
        "Auth"
      ],
      "summary": "Solicitar recuperação de senha",
      "description": "Gera o token de recuperação e envia por e-mail. Rate limit: 5 requisições/minuto.",
      "requestBody": {
        "required": true,
        "content": {
          "application/json": {
            "schema": {
              "$ref": "#/components/schemas/ForgotPasswordRequest"
            }
          }
        }
      },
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
        "400": {
          "$ref": "#/components/responses/BadRequest"
        },
        "404": {
          "$ref": "#/components/responses/NotFound"
        }
      }
    }
  }
}
