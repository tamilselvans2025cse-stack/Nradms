import { createContext, useContext, useEffect, useState } from "react";
import * as api from "../mock/api";

const AuthContext = createContext(null);
const SESSION_KEY = "nradms_session_v1";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw) {
      try {
        setUser(JSON.parse(raw));
      } catch {
        localStorage.removeItem(SESSION_KEY);
      }
    }
    setReady(true);
  }, []);

  async function signIn(email, password) {
    const { user: u } = await api.login(email, password);
    localStorage.setItem(SESSION_KEY, JSON.stringify(u));
    setUser(u);
    return u;
  }

  async function signUp(fields) {
    const { user: u } = await api.register(fields);
    localStorage.setItem(SESSION_KEY, JSON.stringify(u));
    setUser(u);
    return u;
  }

  function signOut() {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  }

  const value = { user, ready, signIn, signUp, signOut };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export const ROLE_LABELS = {
  ROLE_FARMER: "Farmer",
  ROLE_OFFICER: "Agricultural Officer",
  ROLE_ADMIN: "Administrator",
};
