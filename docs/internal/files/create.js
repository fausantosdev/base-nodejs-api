module.exports = {
  "/file": {
    "post": {
      "tags": [
        "Files"
      ],
      "summary": "Enviar arquivo (upload)",
      "description": "Upload via multipart/form-data, campo `file`. O arquivo nasce com status `pending` até ser anexado a um post. Rate limit: 30 requisições/minuto.",
      "security": [
        {
          "bearerAuth": []
        }
      ],
      "requestBody": {
        "required": true,
        "content": {
          "multipart/form-data": {
            "schema": {
              "type": "object",
              "required": [
                "file"
              ],
              "properties": {
                "file": {
                  "type": "string",
                  "format": "binary",
                  "description": "Arquivo a enviar"
                }
              }
            }
          }
        }
      },
      "responses": {
        "201": {
          "description": "Arquivo enviado (status pending)",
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
