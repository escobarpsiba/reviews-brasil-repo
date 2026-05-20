import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { redirect } from "@tanstack/react-router";
import { signOut as serverSignOut } from "./db";

export type UserProfile = {
  id: string;
  email: string;
  name: string;
  role: "admin" | "editor" | "author";
  avatar_url?: string;
  bio?: string;
};

type AuthContext = {
  user: UserProfile | null;
  loading: boolean;
  signOut: () => Promise<void>;
  setUser: (user: UserProfile | null) => void;
};

const ctx = createContext<AuthContext>({
  user: null,
  loading: true,
  signOut: async () => {},
  setUser: () => {},
});

/**
 * Call this inside a route's `beforeLoad` to protect admin routes.
 * Redirects to /admin/login if no Supabase session exists.
 */
export async function requireAdminAuth() {
  const { getSession } = await import("./db");
  try {
    const session = await getSession();
    if (!session) {
      throw redirect({ to: "/admin/login" });
    }
  } catch (err) {
    // re-throw redirects; swallow network errors (avoids crashing the loader)
    if (err && typeof err === "object" && "to" in err) throw err;
    throw redirect({ to: "/admin/login" });
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { getSession, getProfile } = await import("./db");
        const [session, profile] = await Promise.all([getSession(), getProfile()]);
        if (session?.user && profile) {
          setUser({
            id: profile.id,
            email: session.user.email ?? "",
            name: profile.name,
            role: profile.role,
            avatar_url: profile.avatar_url,
            bio: profile.bio,
          });
        }
      } catch {
        // no-op
      }
      setLoading(false);
    })();
  }, []);

  const handleSignOut = async () => {
    try {
      await serverSignOut();
    } catch {
      // no-op
    }
    setUser(null);
    if (typeof window !== "undefined") window.location.href = "/admin/login";
  };

  return (
    <ctx.Provider value={{ user, loading, signOut: handleSignOut, setUser }}>
      {children}
    </ctx.Provider>
  );
}

export function useAuth() {
  return useContext(ctx);
}
