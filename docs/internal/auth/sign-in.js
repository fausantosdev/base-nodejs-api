module.exports = {
  "/auth/sign-in": {
    "post": {
      "tags": [
        "Auth"
      ],
      "summary": "Fazer login",
      "description": "Rate limit: 10 requisições/minuto.",
      "requestBody": {
        "required": true,
        "content": {
          "application/json": {
            "schema": {
              "$ref": "#/components/schemas/SignInRequest"
            }
          }
        }
      },
      "responses": {
        "200": {
          "description": "Login realizado",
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
                    "$ref": "#/components/schemas/AuthResponse"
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
        "401": {
          "$ref": "#/components/responses/Unauthorized"
        }
      }
    }
  }
}
