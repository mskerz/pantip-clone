// hooks/useAuth.ts
"use client";
import { userStore } from "@/store/userStore";
import { authLogin, authLogout } from "@/action/auth";
import { useState } from "react";

export const useAuth = () => {
  const { user, isLoading, error, setUser, setLoading, setError } = userStore();
  const login = async (id: string) => {
    setLoading(true);
    setError?.("");
    try {
      const loggedInUser = await authLogin(id);
      setUser(loggedInUser);
    } catch (err: any) {
      setError?.(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await authLogout();
    setUser(null);
  };

  return { user, login, logout, isLoading, error };
};
