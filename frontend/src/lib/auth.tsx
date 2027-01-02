"use client";

import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { api, ApiError, getToken, setToken } from "./api";
import type { Role, User } from "./types";
import { clearCache } from "./cache";

// The signed-in person's basic details, kept in this browser so pages can draw before the server answers.
// The server still checks the login on every request.
const USER_KEY = "lh_user";

function storedUser(): User | null {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY) ?? "null");
  } catch {
    return null;
  }
}

function storeUser(user: User | null) {
  try {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  } catch {
    /* storage unavailable */
  }
}

interface AuthState {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<User>;
  logout: () => void;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!getToken()) {
      storeUser(null);
      setUser(null);
      setLoading(false);
      return;
    }
    const saved = storedUser();
    if (saved) {
      setUser((now) => now ?? saved);
      setLoading(false);
    }
    try {
      const me = await api.me();
      storeUser(me);
      // Keep the same object when nothing changed, so pages don't load their data twice.
      setUser((now) => (JSON.stringify(now) === JSON.stringify(me) ? now : me));
    } catch (e) {
      // A brief connection problem shouldn't sign out someone we already know.
      if (!saved || (e instanceof ApiError && e.status === 401)) {
        storeUser(null);
        setUser(null);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const login = async (email: string, password: string) => {
    const { access_token } = await api.login(email, password);
    setToken(access_token);
    const me = await api.me();
    storeUser(me);
    setUser(me);
    return me;
  };

  const logout = () => {
    clearCache();
    storeUser(null);
    setToken(null);
    setUser(null);
    window.location.href = "/login";
  };

  return <AuthContext.Provider value={{ user, loading, login, logout, refresh }}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

/** Redirects to /login when signed out, or to /dashboard when the role isn't allowed. */
export function useRequireAuth(roles?: Role[]) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const allowed = !!user && (!roles || roles.includes(user.role));
  useEffect(() => {
    if (loading) return;
    if (!user) router.replace("/login");
    else if (!allowed) router.replace("/dashboard");
  }, [loading, user, allowed, router]);
  return { user: allowed ? user : null, loading };
}
