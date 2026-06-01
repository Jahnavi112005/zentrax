import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../lib/api";
import { clearAuthStorage, REMEMBER_KEY, TOKEN_KEY, USER_KEY } from "../utils/storage";

const AuthContext = createContext(null);

const readStoredUser = () => {
  const raw = localStorage.getItem(USER_KEY) || sessionStorage.getItem(USER_KEY);
  return raw ? JSON.parse(raw) : null;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(readStoredUser);
  const [loading, setLoading] = useState(false);

  const login = async (credentials) => {
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", credentials);
      const storage = credentials.rememberMe ? localStorage : sessionStorage;

      localStorage.setItem(REMEMBER_KEY, String(credentials.rememberMe));
      clearAuthStorage();
      storage.setItem(TOKEN_KEY, data.token);
      storage.setItem(USER_KEY, JSON.stringify(data));
      setUser(data);
      return data;
    } finally {
      setLoading(false);
    }
  };

  const demoLogin = (role) => {
    const demoUser = {
      _id: `demo-${role}`,
      name: role === "super-admin" ? "Demo Admin" : role === "manager" ? "Demo Manager" : "Demo Client",
      email: `${role}@zentrax.demo`,
      role,
      token: `demo-token-${role}`
    };

    clearAuthStorage();
    sessionStorage.setItem(TOKEN_KEY, demoUser.token);
    sessionStorage.setItem(USER_KEY, JSON.stringify(demoUser));
    setUser(demoUser);
    return demoUser;
  };

  const logout = () => {
    clearAuthStorage();
    localStorage.removeItem(REMEMBER_KEY);
    setUser(null);
  };

  useEffect(() => {
    setUser(readStoredUser());
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      login,
      demoLogin,
      logout,
      isAuthenticated: Boolean(user)
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
