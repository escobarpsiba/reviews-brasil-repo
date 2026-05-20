import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Lock, ArrowRight, AlertCircle } from "lucide-react";
import { signIn } from "@/lib/db";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/admin/login")({
  head: () => ({
    meta: [{ title: "Login Administrativo — Reviews Brasil" }, { name: "robots", content: "noindex" }],
  }),
  component: AdminLogin,
});

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await signIn({ data: { email, password } });
      // result.user comes directly from signIn — no need for a separate getProfile call
      // (which can fail with persistSession:false before the session cookie is set).
      // We still try getProfile as a best-effort to get the role/name from the profiles table.
      let profileName = result.user?.user_metadata?.name ?? email.split("@")[0];
      let profileRole: "admin" | "editor" | "author" = "editor";
      let profileAvatarUrl: string | undefined;
      let profileBio: string | undefined;

      try {
        const { getProfile } = await import("@/lib/db");
        const profile = await getProfile();
        if (profile) {
          profileName = profile.name ?? profileName;
          profileRole = profile.role ?? profileRole;
          profileAvatarUrl = profile.avatar_url;
          profileBio = profile.bio;
        }
      } catch {
        // getProfile may fail if session isn't persisted yet — that's OK,
        // the user still gets in with whatever we have from signIn.
      }

      if (result.user) {
        setUser({
          id: result.user.id,
          email: result.user.email ?? email,
          name: profileName,
          role: profileRole,
          avatar_url: profileAvatarUrl,
          bio: profileBio,
        });
      }

      navigate({ to: "/admin" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-baseline gap-2">
            <span className="font-serif text-2xl font-semibold text-slate-900">Reviews</span>
            <span className="text-[11px] uppercase tracking-[0.22em] text-slate-500">
              Brasil Admin
            </span>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50 p-8">
          <h1 className="font-serif text-2xl font-semibold text-slate-900">Login Administrativo</h1>
          <p className="text-sm text-slate-500 mt-1">Entre para gerenciar o espaço de trabalho editorial.</p>

          {error && (
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {error}
            </div>
          )}

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <label className="block">
                  <span className="block text-sm font-medium text-slate-700 mb-1.5">E-mail</span>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="voce@reviewsbrasil.com"
                  className="w-full rounded-lg border border-slate-200 bg-white pl-10 pr-3 py-2.5 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </label>
            <label className="block">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-medium text-slate-700">Senha</span>
                <button
                  type="button"
                  className="text-xs font-medium text-blue-600 hover:text-blue-700"
                >
                  Esqueceu a senha?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-slate-200 bg-white pl-10 pr-3 py-2.5 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </label>
            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50 transition"
            >
              {loading ? "Entrando…" : "Entrar"} <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-500">
            Precisa de acesso?{" "}
            <Link to="/contact" className="text-blue-600 font-medium">
              Contate seu administrador
            </Link>
          </p>
        </div>
        <p className="text-center text-xs text-slate-400 mt-6">
          © 2026 Reviews Brasil. Espaço de trabalho editorial.
        </p>
      </div>
    </div>
  );
}
