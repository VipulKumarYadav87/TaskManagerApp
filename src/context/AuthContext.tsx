import React, { createContext, useEffect, useState } from "react";
import { API } from "../api/api";
import { saveData, getData, removeData } from "../utils/storage";

interface AuthContextType {
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const loadToken = async () => {
      const storedToken = await getData("token");
      if (storedToken) setToken(storedToken);
    };
    loadToken();
  }, []);

  const login = async (email: string, password: string) => {
    const res = await API.post("/login", {
      email,
      password,
    });

    setToken(res.data.token);
    await saveData("token", res.data.token);
  };

  const logout = async () => {
    setToken(null);
    await removeData("token");
  };

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
