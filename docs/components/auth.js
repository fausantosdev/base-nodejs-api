module.exports = {
  "SignUpRequest": {
    "type": "object",
    "required": [
      "name",
      "username",
      "email",
      "password"
    ],
    "properties": {
      "name": {
        "type": "string",
        "example": "Flávio Santos"
      },
      "username": {
        "type": "string",
        "example": "fausantosdev"
      },
      "email": {
        "type": "string",
        "format": "email",
        "example": "flavio@email.com"
      },
      "password": {
        "type": "string",
        "format": "password",
        "example": "123456"
      }
    }
  },
  "SignInRequest": {
    "type": "object",
    "required": [
      "email",
      "password"
    ],
    "properties": {
      "email": {
        "type": "string",
        "format": "email",
        "example": "flavio@email.com"
      },
      "password": {
        "type": "string",
        "format": "password",
        "example": "123456"
      }
    }
  },
  "ForgotPasswordRequest": {
    "type": "object",
    "required": [
      "email"
    ],
    "properties": {
      "email": {
        "type": "string",
        "format": "email",
        "example": "flavio@email.com"
      }
    }
  },
  "ResetPasswordRequest": {
    "type": "object",
    "required": [
      "token",
      "password"
    ],
    "properties": {
      "token": {
        "type": "string",
        "description": "Token de recuperação enviado por e-mail",
        "example": "token-de-recuperacao"
      },
      "password": {
        "type": "string",
        "format": "password",
        "description": "Nova senha",
        "example": "nova-senha"
      }
    }
  },
  "AuthResponse": {
    "type": "object",
    "properties": {
      "user": {
        "$ref": "#/components/schemas/User"
      },
      "token": {
        "type": "string",
        "description": "Token JWT de acesso (Bearer)",
        "example": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
      }
    }
  },
  "TokenResponse": {
    "type": "object",
    "properties": {
      "token": {
        "type": "string",
        "description": "Novo token JWT de acesso (Bearer)",
        "example": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
      }
    }
  }
}
