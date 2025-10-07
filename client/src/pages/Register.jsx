// cambios en client/src/pages/Register.jsx
import React, { useState } from "react";
import api from "../api";

export default function Register() {
  const [form, setForm] = useState({
    username: "", email: "", password: "", role: "user" // <- agregado
  });
  const [msg, setMsg] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.username || !form.email || !form.password) return setMsg("Completa todos los campos.");
    if (!/\S+@\S+\.\S+/.test(form.email)) return setMsg("Email no válido.");
    if (form.password.length < 6) return setMsg("La contraseña debe tener al menos 6 caracteres.");

    try {
      // IMPORTANTE: enviar roles como array con el nombre del rol
      await api.post("/api/auth/signup", {
        username: form.username,
        email: form.email,
        password: form.password,
        roles: [form.role],        // <- aquí
      });
      setMsg("Registrado. Ahora inicia sesión.");
    } catch (err) {
      setMsg(err?.response?.data?.message || err?.message || "Error al registrar.");
    }
  };

  return (
    <form onSubmit={onSubmit} style={{ display: "grid", gap: 8, maxWidth: 360, margin: "24px auto" }}>
      <h2>Registrarse</h2>
      <input name="username" placeholder="Usuario" value={form.username} onChange={onChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={onChange} />
      <input type="password" name="password" placeholder="Contraseña" value={form.password} onChange={onChange} />

      {/* Selector de rol para la DEMO */}
      <select name="role" value={form.role} onChange={onChange}>
        <option value="user">Usuario</option>
        <option value="moderator">Moderador</option>
        <option value="admin">Administrador</option>
      </select>

      <button>Crear cuenta</button>
      <p>{msg}</p>
    </form>
  );
}
