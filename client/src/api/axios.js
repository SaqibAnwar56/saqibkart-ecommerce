import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({ baseURL: API_URL });

// Each browser tab has its own customer/admin session. This lets a customer
// and an administrator stay signed in at the same time in different tabs.
api.interceptors.request.use((config) => {
  const adminInfo = sessionStorage.getItem("adminInfo");
  const userInfo = sessionStorage.getItem("userInfo");
  let active = null;
  try {
    active = adminInfo ? JSON.parse(adminInfo) : (userInfo ? JSON.parse(userInfo) : null);
  } catch {
    sessionStorage.removeItem("adminInfo");
    sessionStorage.removeItem("userInfo");
  }
  if (active?.token) config.headers.Authorization = `Bearer ${active.token}`;
  return config;
});

export default api;
