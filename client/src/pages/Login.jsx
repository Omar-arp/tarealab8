import React, { useState } from "react";
import api from "../api";
import { useAuth } from "../auth/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const [form, setForm] = useState({ username: "", password: "" });
  const [msg, setMsg] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password) return setMsg("Completa usuario y contraseña.");

    try {
      const { data } = await api.post("/api/auth/signin", form);
      login({
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
        id: data.id,
        username: data.username,
        email: data.email,
        roles: data.roles || [],
      });
      setMsg("Ingreso correcto.");
    } catch (err) {
      setMsg(err?.response?.data?.message || "Error de inicio de sesión.");
    }
  };

  return (
    <form onSubmit={onSubmit} style={{ display: "grid", gap: 8, maxWidth: 320, margin: "24px auto" }}>
      <h2>Iniciar sesión</h2>
      <input name="username" placeholder="Usuario" value={form.username} onChange={onChange} />
      <input type="password" name="password" placeholder="Contraseña" value={form.password} onChange={onChange} />
      <button>Entrar</button>
      <p>{msg}</p>
    </form>
  );
}
