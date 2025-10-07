// app/middlewares/index.js

// Importa todo lo exportado desde authJwt.js
import * as authJwt from "./authJwt.js";

// Importa directamente funciones desde verifySignUp.js
import {
  checkDuplicateUsernameOrEmail,
  checkRolesExisted,
} from "./verifySignUp.js";

// Reexporta para uso sencillo en otros módulos
export { authJwt, checkDuplicateUsernameOrEmail, checkRolesExisted };
