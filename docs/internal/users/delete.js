module.exports = {
  "/user": {
    "delete": {
      "tags": [
        "Users"
      ],
      "summary": "Excluir a própria conta",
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
