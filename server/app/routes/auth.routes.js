// app/routes/auth.routes.js
import express from "express";

// Importa TODAS las funciones que usas del controlador
import { signup, signin, refreshtoken, signout } from "../controllers/auth.controller.js";

// Importa las funciones de validación directamente (no como "verifySignUp")
import { checkDuplicateUsernameOrEmail, checkRolesExisted } from "../middlewares/index.js";

const router = express.Router();

// Registro
router.post(
  "/signup",
  [checkDuplicateUsernameOrEmail, checkRolesExisted],
  signup
);

// Login
router.post("/signin", signin);

// NUEVOS endpoints
router.post("/refreshtoken", refreshtoken);
router.post("/signout", signout);

export default router;
