// app/middlewares/verifySignUp.js

// Importamos el objeto db con los modelos
import db from "../models/index.js";

const { ROLES, user: User } = db;

/**
 * Middleware para verificar si el nombre de usuario o el correo ya están en uso.
 */
export const checkDuplicateUsernameOrEmail = async (req, res, next) => {
  try {
    // Buscar si existe usuario con el mismo username
    const userByUsername = await User.findOne({
      where: { username: req.body.username },
    });

    if (userByUsername) {
      return res.status(400).json({ message: "¡El nombre de usuario ya está en uso!" });
    }

    // Buscar si existe usuario con el mismo email
    const userByEmail = await User.findOne({
      where: { email: req.body.email },
    });

    if (userByEmail) {
      return res.status(400).json({ message: "¡El correo electrónico ya está en uso!" });
    }

    // Si no hay duplicados, continuar
    next();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Middleware para verificar si los roles proporcionados existen.
 */
export const checkRolesExisted = (req, res, next) => {
  if (req.body.roles) {
    for (const role of req.body.roles) {
      if (!ROLES.includes(role)) {
        return res.status(400).json({
          message: `¡El rol ${role} no existe!`,
        });
      }
    }
  }
  next();
};
