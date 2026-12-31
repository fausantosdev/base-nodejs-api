module.exports = {
  "/auth/logout": {
    "post": {
      "tags": [
        "Auth"
      ],
      "summary": "Encerrar a sessão (invalida o token)",
      "description": "O token é invalidado via blacklist no Redis.",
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
        }
      }
    }
  }
}
