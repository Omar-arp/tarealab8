// app/controllers/auth.controller.js
import db from "../models/index.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import config from "../config/auth.config.js";

const User = db.user;
const Role = db.role;
const RefreshToken = db.refreshToken;

/**
 * POST /api/auth/signup
 * Crea usuario y asigna roles (por defecto ROLE_USER).
 */
export const signup = async (req, res) => {
  try {
    const user = await User.create({
      username: req.body.username,
      email: req.body.email,
      password: bcrypt.hashSync(req.body.password, 8),
    });

    if (req.body.roles) {
      const roles = await Role.findAll({ where: { name: req.body.roles } });
      await user.setRoles(roles);
    } else {
      await user.setRoles([1]); // id 1 = "user"
    }

    res.status(201).send({ message: "Usuario registrado con éxito." });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

/**
 * POST /api/auth/signin
 * Valida credenciales, devuelve accessToken (corto) y refreshToken (largo).
 */
export const signin = async (req, res) => {
  try {
    const user = await User.findOne({
      where: { username: req.body.username },
      include: [{ model: Role, as: "roles" }],
    });

    if (!user) return res.status(404).send({ message: "Usuario no encontrado." });

    const isValid = bcrypt.compareSync(req.body.password, user.password);
    if (!isValid) return res.status(401).send({ accessToken: null, message: "Contraseña inválida." });

    // Access token (corto) -> usa config.jwtExpiration (déjalo en 60s para demo si quieres)
    const accessToken = jwt.sign({ id: user.id }, config.secret, {
      expiresIn: config.jwtExpiration || 60,
    });

    // Refresh token (largo) guardado en BD
    const refreshToken = await RefreshToken.createToken(user);

    const roles = user.roles.map((r) => "ROLE_" + r.name.toUpperCase());

    res.status(200).send({
      id: user.id,
      username: user.username,
      email: user.email,
      roles,
      accessToken,
      refreshToken,
    });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};

/**
 * POST /api/auth/refreshtoken
 * Recibe refreshToken, verifica expiración y devuelve un nuevo accessToken.
 */
export const refreshtoken = async (req, res) => {
  const { refreshToken: requestToken } = req.body;
  if (!requestToken) return res.status(403).send({ message: "Se requiere refreshToken." });

  try {
    const tokenDoc = await RefreshToken.findOne({ where: { token: requestToken } });
    if (!tokenDoc) return res.status(403).send({ message: "RefreshToken no existe en BD." });

    // ¿expiró?
    if (RefreshToken.verifyExpiration(tokenDoc)) {
      await RefreshToken.destroy({ where: { id: tokenDoc.id } });
      return res.status(403).send({ message: "RefreshToken expiró. Vuelve a iniciar sesión." });
    }

    const user = await tokenDoc.getUser();
    const newAccessToken = jwt.sign({ id: user.id }, config.secret, {
      expiresIn: config.jwtExpiration || 60,
    });

    return res.status(200).send({ accessToken: newAccessToken });
  } catch (err) {
    return res.status(500).send({ message: err.message });
  }
};

/**
 * POST /api/auth/signout
 * Invalida el refreshToken (lo elimina de BD).
 * Puedes enviar el refreshToken en el body.
 */
export const signout = async (req, res) => {
  const { refreshToken } = req.body;
  try {
    if (refreshToken) {
      await RefreshToken.destroy({ where: { token: refreshToken } });
    }
    // (opcional) si llamas con accessToken y quieres cerrar todas las sesiones del usuario:
    // await RefreshToken.destroy({ where: { userId: req.userId } });

    return res.status(200).send({ message: "Sesión cerrada. Refresh token invalidado." });
  } catch (e) {
    return res.status(500).send({ message: e.message });
  }
};
