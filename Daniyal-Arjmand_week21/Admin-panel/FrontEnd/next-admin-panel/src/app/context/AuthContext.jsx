"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

const AuthCtx = createContext(null);

export function AuthProvider({ children }) {
  const router = useRouter();
  const [token, setToken] = useState(() => Cookies.get("authToken") || null);
  const [username, setUsername] = useState(() => Cookies.get("username") || "");

  useEffect(() => {
    if (token) Cookies.set("authToken", token, { expires: 7, secure: true });
    else Cookies.remove("authToken");
  }, [token]);

  useEffect(() => {
    if (username)
      Cookies.set("username", username, { expires: 7, secure: true });
    else Cookies.remove("authToken");
  }, [username]);

  const login = ({ token, username }) => {
    setToken(token);
    setUsername(username);
  };

  const logout = () => {
    Cookies.remove("authToken");
    Cookies.remove("username");
    setToken(null);
    setUsername("");
    router.push("/");
  };

  return (
    <AuthCtx.Provider value={{ token, username, login, logout }}>
      {children}
    </AuthCtx.Provider>
  );
}

export const useAuth = () => useContext(AuthCtx);
