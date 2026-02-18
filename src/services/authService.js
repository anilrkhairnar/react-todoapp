import { supabase } from "@/src/services/supabase";
import {
  clearSecureItems,
  setSecureItem,
  STORAGE_KEYS,
} from "@/src/utils/secureStorage";

// Email/Password Sign Up
export const signUpWithEmail = async (email, password) => {
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) throw error;

    if (data.user) {
      await setSecureItem(STORAGE_KEYS.USER, JSON.stringify(data.user));
    }

    return { data, error: null };
  } catch (error) {
    console.error("Sign up error:", error);
    return { data: null, error };
  }
};

// Email/Password Sign In
export const signInWithEmail = async (email, password) => {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;

    if (data.user) {
      await setSecureItem(STORAGE_KEYS.USER, JSON.stringify(data.user));
    }

    return { data, error: null };
  } catch (error) {
    console.error("Sign in error:", error);
    return { data: null, error };
  }
};

// Password Reset
export const resetUserPassword = async (email) => {
  try {
    const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: "todoapp://reset-password",
    });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error("Reset password error:", error);
    return { data: null, error };
  }
};

// Update Password
export const updateUserPassword = async (newPassword) => {
  try {
    const { data, error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (error) throw error;
    return { data, error: null };
  } catch (error) {
    console.error("Update password error:", error);
    return { data: null, error };
  }
};

export const signOutUser = async () => {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    await clearSecureItems();
  } catch (error) {
    console.error("Sign out error:", error);
    throw error;
  }
};

export const getUserSession = async () => {
  try {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    return data.session;
  } catch (error) {
    console.error("Get session error:", error);
    return null;
  }
};

export const refreshUserSession = async () => {
  try {
    const { data, error } = await supabase.auth.refreshSession();
    if (error) throw error;
    return data.session;
  } catch (error) {
    console.error("Refresh session error:", error);
    return null;
  }
};

export const onAuthStateChange = (callback) => {
  return supabase.auth.onAuthStateChange((_event, session) => {
    callback(session);
  });
};
