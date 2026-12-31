module.exports = {
  "/user": {
    "post": {
      "tags": [
        "Users"
      ],
      "summary": "Criar usuário",
      "requestBody": {
        "required": true,
        "content": {
          "application/json": {
            "schema": {
              "$ref": "#/components/schemas/SignUpRequest"
            }
          }
        }
      },
      "responses": {
        "201": {
          "description": "Usuário criado",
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
                    "$ref": "#/components/schemas/User"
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
        "400": {
          "$ref": "#/components/responses/BadRequest"
        },
        "409": {
          "$ref": "#/components/responses/Conflict"
        }
      }
    }
  }
}
