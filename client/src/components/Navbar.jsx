import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import axios from "axios";

export default function Navbar() {
  const { user, accessToken, logout } = useAuth();
  const navigate = useNavigate();

  const isAdmin = user?.roles?.includes("ROLE_ADMIN");
  const isMod = user?.roles?.includes("ROLE_MODERATOR");

  const handleLogout = async () => {
    try {
      const refreshToken = localStorage.getItem("refreshToken");
      if (refreshToken) {
        await axios.post(`${import.meta.env.VITE_API_URL || "http://localhost:3000"}/api/auth/signout`, { refreshToken });
      }
    } catch (_) {}
    logout();
    navigate("/");
  };

  return (
    <nav style={{ display: "flex", gap: 12, padding: 12, borderBottom: "1px solid #eee" }}>
      <Link to="/">Inicio</Link>

      {!accessToken && (
        <>
          <Link to="/login">Login</Link>
          <Link to="/register">Registro</Link>
        </>
      )}

      {accessToken && (
        <>
          <Link to="/profile">Perfil</Link>
          {isMod && <Link to="/moderator">Moderador</Link>}
          {isAdmin && <Link to="/admin">Admin</Link>}
          <button onClick={handleLogout}>Cerrar sesión</button>
        </>
      )}
    </nav>
  );
}
