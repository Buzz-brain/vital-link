import React, { createContext, useContext, useState, useCallback } from "react";

// Mock role-based auth layered over the platform auth. Stores the demo
// session in localStorage so role-protected routes work during the demo.
const RoleAuthContext = createContext(null);
const STORAGE_KEY = "medhub_role_session";

export function RoleAuthProvider({ children }) {
  const [session, setSession] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const login = useCallback((user) => {
    const sess = { ...user, loggedAt: Date.now() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sess));
    setSession(sess);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setSession(null);
  }, []);

  const hasRole = useCallback((roles) => {
    if (!session) return false;
    if (!roles) return true;
    return Array.isArray(roles) ? roles.includes(session.role) : session.role === roles;
  }, [session]);

  return (
    <RoleAuthContext.Provider value={{ session, login, logout, hasRole, isAuthenticated: !!session }}>
      {children}
    </RoleAuthContext.Provider>
  );
}

export function useRoleAuth() {
  const ctx = useContext(RoleAuthContext);
  if (!ctx) throw new Error("useRoleAuth must be used within RoleAuthProvider");
  return ctx;
}