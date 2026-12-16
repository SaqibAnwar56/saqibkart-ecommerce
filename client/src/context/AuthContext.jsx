import { createContext, useState } from "react";
import api from "../api/axios";

export const AuthContext = createContext();

const read = (key) => {
  try {
    const stored = sessionStorage.getItem(key);
    return stored ? JSON.parse(stored) : null;
  } catch {
    sessionStorage.removeItem(key);
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [userInfo, setUserInfo] = useState(() => read("userInfo"));
  const [adminInfo, setAdminInfo] = useState(() => read("adminInfo"));

  const save = (key, data, setter) => {
    sessionStorage.setItem(key, JSON.stringify(data));
    setter(data);
  };

  const login = async (identifier, password) => {
    const { data } = await api.post("/auth/login", { identifier, password });
    saveUser(data);
    return data;
  };

  const adminLogin = async (identifier, password) => {
    const { data } = await api.post("/auth/admin-login", { identifier, password });
    saveAdmin(data);
    return data;
  };

  const register = async (name, username, email, password) => {
    const { data } = await api.post("/auth/register", { name, username, email, password });
    saveUser(data);
    return data;
  };

  const saveUser = (data) => save("userInfo", data, setUserInfo);
  const saveAdmin = (data) => save("adminInfo", data, setAdminInfo);

  const logout = async () => {
    try { await api.post("/auth/logout"); } catch {}
    sessionStorage.removeItem("userInfo");
    setUserInfo(null);
  };

  const adminLogout = async () => {
    try { await api.post("/auth/logout"); } catch {}
    sessionStorage.removeItem("adminInfo");
    setAdminInfo(null);
  };

  return <AuthContext.Provider value={{ userInfo, adminInfo, login, adminLogin, register, logout, adminLogout }}>{children}</AuthContext.Provider>;
};
