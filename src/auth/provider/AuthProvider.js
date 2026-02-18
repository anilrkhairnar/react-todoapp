import React, { createContext, useEffect, useState } from "react";

import {
  getUserSession,
  onAuthStateChange,
  refreshUserSession,
  resetUserPassword,
  signInWithEmail,
  signOutUser,
  signUpWithEmail,
} from "@/src/services/authService";

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [state, setState] = useState({
    user: null,
    session: null,
    loading: true,
    initialized: false,
  });

  useEffect(() => {
    initializeAuth();

    const { data: authListener } = onAuthStateChange(handleAuthChange);

    return () => {
      authListener?.subscription.unsubscribe();
    };
  }, []);

  const initializeAuth = async () => {
    console.log("🔄 [AUTH] Starting initialization...");
    const startTime = Date.now();

    try {
      const session = await getUserSession();

      const endTime = Date.now();

      console.log(`✅ [AUTH] Initialized in ${endTime - startTime}ms`);
      console.log("📋 [AUTH] Session:", !!session);

      setState({
        user: session?.user ?? null,
        session,
        loading: false,
        initialized: true,
      });
    } catch (error) {
      console.error("Auth initialization error:", error);
      setState({
        user: null,
        session: null,
        loading: false,
        initialized: true,
      });
    }
  };

  const handleAuthChange = (session) => {
    setState((prev) => ({
      ...prev,
      user: session?.user ?? null,
      session,
      loading: false,
    }));
  };

  // Sign Up
  const signUp = async (email, password) => {
    try {
      setState((prev) => ({ ...prev, loading: true }));

      const result = await signUpWithEmail(email, password);
      setState((prev) => ({ ...prev, loading: false }));
      return result;
    } catch (error) {
      console.error("Auth SignUp error: ", error);
      setState((prev) => ({ ...prev, loading: false }));
    }
  };

  // Sign In
  const signIn = async (email, password) => {
    try {
      setState((prev) => ({ ...prev, loading: true }));
      const result = await signInWithEmail(email, password);
      setState((prev) => ({ ...prev, loading: false }));
      return result;
    } catch (error) {
      console.error("Auth SignIn error: ", error);
      setState((prev) => ({ ...prev, loading: false }));
    }
  };

  // Password Reset
  const resetPassword = async (email) => {
    try {
      setState((prev) => ({ ...prev, loading: true }));
      const result = await resetUserPassword(email);
      setState((prev) => ({ ...prev, loading: false }));
      return result;
    } catch (error) {
      console.error("Reset password error: ", error);
      setState((prev) => ({ ...prev, loading: false }));
    }
  };

  const signOut = async () => {
    try {
      setState((prev) => ({ ...prev, loading: true }));
      await signOutUser();
      setState({
        user: null,
        session: null,
        loading: false,
        initialized: true,
      });
    } catch (error) {
      console.error("Logout error: ", error);
      setState((prev) => ({ ...prev, loading: false }));
    }
  };

  const refreshSession = async () => {
    const session = await refreshUserSession();
    setState((prev) => ({
      ...prev,
      user: session?.user ?? null,
      session,
    }));
  };

  const value = {
    ...state,
    signIn,
    signUp,
    signOut,
    resetPassword,
    refreshSession,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export { AuthContext };
