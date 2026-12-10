import React, { createContext, useContext, useState, useCallback, useMemo } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isLoadingAuth] = useState(false);
  const [authChecked] = useState(true);
  const [user] = useState(null);

  const navigateToLogin = useCallback(() => {
    if (typeof window !== "undefined") {
      window.location.href = "/login";
    }
  }, []);

  const checkUserAuth = useCallback(async () => true, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      isLoadingAuth,
      isLoadingPublicSettings: false,
      authChecked,
      authError: null,
      navigateToLogin,
      checkUserAuth,
    }),
    [user, isLoadingAuth, authChecked, navigateToLogin, checkUserAuth]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
