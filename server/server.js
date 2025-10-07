// server.js

import express from "express";
import cors from "cors";

// Importamos modelos (Sequelize)
import db from "./app/models/index.js";

// Importamos rutas
import authRoutes from "./app/routes/auth.routes.js";
import userRoutes from "./app/routes/user.routes.js";

// Inicializar Express
const app = express();

// Configurar CORS (ejemplo: frontend en puerto 8080)
const corsOptions = {
  origin: ["http://localhost:5173", "http://localhost:3000"]
};
app.use(cors(corsOptions));

// Middleware para parsear JSON y formularios
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta raíz simple
app.get("/", (req, res) => {
  res.json({ message: "Welcome to the Node.js JWT Authentication API." });
});

// Rutas de autenticación
app.use("/api/auth", authRoutes);

// Rutas protegidas (según rol)
app.use("/api/test", userRoutes);

// Puerto
const PORT = process.env.PORT || 3000;

// Sincronizar DB y arrancar servidor
db.sequelize.sync({ force: false }).then(() => {
  console.log("Database synchronized");

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}.`);
  });
});

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 🟣 Servir archivos estáticos del frontend
app.use(express.static(path.join(__dirname, '../client/dist')));

// 🟣 Para cualquier ruta no API, devolver index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});
