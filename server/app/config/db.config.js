// app/config/db.config.js
export default {
  HOST: "localhost",
  USER: "labuser",     // tu usuario de MariaDB
  PASSWORD: "123",     // tu contraseña
  DB: "lab07jwt",      // tu base de datos
  PORT: 3306,
  dialect: "mysql",
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
};
