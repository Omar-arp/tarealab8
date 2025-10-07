// app/routes/user.routes.js
import express from "express";
import {
  allAccess,
  userBoard,
  adminBoard,
  moderatorBoard,
} from "../controllers/user.controller.js";
import {
  verifyToken,
  isAdmin,
  isModerator,
} from "../middlewares/authJwt.js";

const router = express.Router();

// Ruta pública (sin autenticación)
router.get("/all", allAccess);

// Ruta para usuarios autenticados (JWT válido)
router.get("/user", [verifyToken], userBoard);

// Ruta solo para moderadores
router.get("/mod", [verifyToken, isModerator], moderatorBoard);

// Ruta solo para administradores
router.get("/admin", [verifyToken, isAdmin], adminBoard);

export default router;
