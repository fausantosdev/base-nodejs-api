module.exports = {
    development: {
        dialect: 'mysql',
        host: 'localhost',
        database: 'nodejsbaseapi_db',
        username: 'root',
        password: '',
        define: {
            timestamps: true,
            underscored: true
        }
    },
    production: {
        dialect: process.env.DB_DIALECT,
        host: process.env.DB_HOST,
        database: process.env.DB_DATABASE,
        username: process.env.DB_USERNAME,
        password: process.env.DB_PASSWORD,
        define: {
            timestamps: true,
            underscored: true,
        },
        dialectOptions: {
            ssl: {
                require: true,
                rejectUnauthorized: false
            }
        },
    }
  }