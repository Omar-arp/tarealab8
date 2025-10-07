// app/models/index.js
import { Sequelize } from "sequelize";
import dbConfig from "../config/db.config.js";
import userModel from "./user.model.js";
import roleModel from "./role.model.js";
import refreshTokenModel from "./refreshToken.model.js";

// Crear instancia de Sequelize con la configuración
const sequelize = new Sequelize(
  dbConfig.DB,
  dbConfig.USER,
  dbConfig.PASSWORD,
  {
    host: dbConfig.HOST,
    dialect: dbConfig.dialect,
    pool: dbConfig.pool,
    port: dbConfig.PORT,
  }
);

// Objeto que almacenará modelos y Sequelize
const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Inicializar modelos
db.user = userModel(sequelize, Sequelize);
db.role = roleModel(sequelize, Sequelize);

// Definir relación muchos-a-muchos entre roles y usuarios
db.role.belongsToMany(db.user, {
  through: "user_roles",      // tabla intermedia
  foreignKey: "roleId",       // FK hacia roles
  otherKey: "userId",         // FK hacia usuarios
});

db.user.belongsToMany(db.role, {
  through: "user_roles",      // tabla intermedia
  foreignKey: "userId",       // FK hacia usuarios
  otherKey: "roleId",         // FK hacia roles
  as: "roles"                 // alias para acceder a los roles del usuario
});

// Constante con los posibles roles
db.ROLES = ["user", "admin", "moderator"];


db.refreshToken = refreshTokenModel(sequelize, Sequelize, db.user);


// Exportar el objeto db
export default db;
