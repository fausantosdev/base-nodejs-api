module.exports = {
  "/auth/reset-password": {
    "post": {
      "tags": [
        "Auth"
      ],
      "summary": "Redefinir senha com o token de recuperação",
      "requestBody": {
        "required": true,
        "content": {
          "application/json": {
            "schema": {
              "$ref": "#/components/schemas/ResetPasswordRequest"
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
        }
      }
    }
  }
}
