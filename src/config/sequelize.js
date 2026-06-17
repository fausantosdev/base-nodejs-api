require('dotenv').config()

module.exports = {
    development: {
        dialect: process.env.DB_DIALECT,
        host: process.env.DB_HOST,
        database: process.env.DB_DATABASE,
        username: process.env.DB_USERNAME,
        password: process.env.DB_PASSWORD,
        define: {
            timestamps: true,
            underscored: true,
        },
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
        /*replication: {
          read: [
            {
              host: '8.8.8.8',
              username: 'read-1-username',
              password: process.env.READ_DB_1_PW,
            },
            {
              host: '9.9.9.9',
              username: 'read-2-username',
              password: process.env.READ_DB_2_PW,
            },
          ],
          write: {
            host: '1.1.1.1',
            username: 'write-username',
            password: process.env.WRITE_DB_PW,
          }
        }*/
    }
  }
