module.exports = {
  "File": {
    "type": "object",
    "properties": {
      "id": {
        "type": "integer",
        "example": 1
      },
      "user_id": {
        "type": "integer",
        "description": "ID do dono do arquivo",
        "example": 1
      },
      "post_id": {
        "type": "integer",
        "nullable": true,
        "description": "ID do post ao qual o arquivo está anexado",
        "example": null
      },
      "name": {
        "type": "string",
        "description": "Nome do arquivo",
        "example": "foto.png"
      },
      "mime_type": {
        "type": "string",
        "description": "Tipo MIME do arquivo",
        "example": "image/png"
      },
      "size": {
        "type": "integer",
        "description": "Tamanho do arquivo em bytes",
        "example": 102400
      },
      "status": {
        "type": "string",
        "enum": [
          "pending",
          "attached"
        ],
        "description": "pending = enviado e ainda não anexado attached = anexado a um post",
        "example": "pending"
      },
      "created_at": {
        "type": "string",
        "format": "date-time",
        "example": "2026-01-01T00:00:00.000Z"
      },
      "updated_at": {
        "type": "string",
        "format": "date-time",
        "example": "2026-01-01T00:00:00.000Z"
      }
    }
  }
}
