import axios from "axios";
import { setAccessTokenFromOutside, logoutFromOutside, getAccessToken } from "./auth/AuthContext";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
});

// Adjunta Authorization si hay accessToken en memoria
api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Reintento con refresh cuando el access expira
let isRefreshing = false;
let queue = [];

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    const status = error?.response?.status;

    if ((status === 401 || status === 403) && !original._retry) {
      original._retry = true;

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          queue.push({ resolve, reject });
        }).then((token) => {
          original.headers.Authorization = `Bearer ${token}`;
          return api(original);
        });
      }

      isRefreshing = true;
      try {
        const refreshToken = localStorage.getItem("refreshToken");
        if (!refreshToken) throw new Error("No hay refreshToken");

        const { data } = await axios.post(
          `${import.meta.env.VITE_API_URL || "http://localhost:3000"}/api/auth/refreshtoken`,
          { refreshToken }
        );

        setAccessTokenFromOutside(data.accessToken);
        queue.forEach((p) => p.resolve(data.accessToken));
        queue = [];
        return api(original);
      } catch (e) {
        queue.forEach((p) => p.reject(e));
        queue = [];
        logoutFromOutside();
        return Promise.reject(e);
      } finally {
        isRefreshing = false;
      }
    }
    return Promise.reject(error);
  }
);

export default api;
