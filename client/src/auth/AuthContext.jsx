import React, { createContext, useContext, useState } from "react";

const AuthCtx = createContext(null);

// Accesos desde api.js
let _setAccessToken = null;
let _logout = null;
let _getAccessToken = null;

export function AuthProvider({ children }) {
  const [accessToken, setAccessToken] = useState(null);
  const [user, setUser] = useState(null); 

  _setAccessToken = setAccessToken;
  _getAccessToken = () => accessToken;
  _logout = () => {
    setAccessToken(null);
    setUser(null);
    localStorage.removeItem("refreshToken");
  };

  const login = ({ accessToken, refreshToken, ...userData }) => {
    setAccessToken(accessToken);
    setUser(userData);
    localStorage.setItem("refreshToken", refreshToken);
  };

  const logout = () => _logout();

  return (
    <AuthCtx.Provider value={{ accessToken, user, login, logout, setAccessToken }}>
      {children}
    </AuthCtx.Provider>
  );
}

export const useAuth = () => useContext(AuthCtx);

// Helpers para api.js
export const setAccessTokenFromOutside = (t) => _setAccessToken && _setAccessToken(t);
export const logoutFromOutside = () => _logout && _logout();
export const getAccessToken = () => (_getAccessToken ? _getAccessToken() : null);
