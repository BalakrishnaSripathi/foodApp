import { createContext, useState, useEffect } from "react";
import { getUserFromToken, setToken, clearToken } from "../utils/token";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = getUserFromToken();
    setUser(userData || null);
    setLoading(false);
  }, []);

  const login = (token) => {
    setToken(token);
    const userData = getUserFromToken();
    setUser(userData);
  };

  const logout = () => {
    clearToken();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};