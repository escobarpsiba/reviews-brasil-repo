import { Link, useRouterState } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  LayoutDashboard, FileText, PlusCircle, FolderTree, Users, Image as ImageIcon,
  Search, Settings, ExternalLink, Bell, Menu, X, ChevronDown, LogOut,
} from "lucide-react";
import { useAuth } from "@/lib/auth";

const nav = [
  { to: "/admin" as const, label: "Painel", icon: LayoutDashboard, exact: true },
  { to: "/admin/reviews" as const, label: "Análises", icon: FileText, exact: false },
  { to: "/admin/reviews/new" as const, label: "Nova Análise", icon: PlusCircle, exact: false },
  { to: "/admin/categories" as const, label: "Categorias", icon: FolderTree, exact: false },
  { to: "/admin/authors" as const, label: "Autores", icon: Users, exact: false },
  { to: "/admin/media" as const, label: "Mídia", icon: ImageIcon, exact: false },
  { to: "/admin/seo" as const, label: "SEO", icon: Search, exact: false },
  { to: "/admin/settings" as const, label: "Configurações", icon: Settings, exact: false },
];

export function AdminLayout({ children, title, actions }: { children: ReactNode; title?: string; actions?: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { user, signOut } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 transform border-r border-slate-200 bg-[#0b1a36] text-slate-100 transition-transform lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-5 border-b border-white/10">
          <Link to="/admin" className="flex items-baseline gap-2">
            <span className="font-serif text-lg font-semibold text-white">Reviews</span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-slate-400">Admin</span>
          </Link>
          <button onClick={() => setMobileOpen(false)} className="lg:hidden text-slate-300">
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="px-3 py-5 space-y-1">
          {nav.map((n) => {
            const active = n.exact ? pathname === n.to : pathname.startsWith(n.to);
            const Icon = n.icon;
            return (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-white/10 text-white"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {n.label}
              </Link>
            );
          })}
          <div className="pt-4 mt-4 border-t border-white/10">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white"
            >
              <ExternalLink className="h-4 w-4" />
              Ver Site
            </a>
          </div>
        </nav>
        <div className="absolute bottom-0 w-full p-4 border-t border-white/10">
          <div className="flex items-center gap-3">
            <img src={user?.avatar_url || "https://i.pravatar.cc/64?img=12"} alt="" className="h-9 w-9 rounded-full" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{user?.name || "Admin"}</p>
              <p className="text-xs text-slate-400 truncate capitalize">{user?.role || "Usuário"}</p>
            </div>
            <button onClick={signOut} className="text-slate-400 hover:text-white"><LogOut className="h-4 w-4" /></button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="lg:pl-64">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-slate-200 bg-white px-4 md:px-6">
          <button onClick={() => setMobileOpen(true)} className="lg:hidden text-slate-700">
            <Menu className="h-5 w-5" />
          </button>
          <div className="relative hidden md:block flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="search"
              placeholder="Buscar análises, autores, categorias…"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-3 py-2 text-sm placeholder:text-slate-400 focus:bg-white focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div className="flex-1 md:hidden" />
          <Link
            to="/admin/reviews/new"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <PlusCircle className="h-4 w-4" /> Nova Análise
          </Link>
          <button className="relative h-9 w-9 inline-flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500" />
          </button>
          <button className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-slate-100">
            <img src={user?.avatar_url || "https://i.pravatar.cc/64?img=12"} alt="" className="h-8 w-8 rounded-full" />
            <span className="text-sm font-medium text-slate-700 hidden sm:block">{user?.name}</span>
            <ChevronDown className="h-4 w-4 text-slate-500 hidden sm:block" />
          </button>
        </header>

        {/* Page header */}
        {title && (
          <div className="border-b border-slate-200 bg-white px-4 md:px-8 py-6 flex flex-wrap items-center justify-between gap-4">
            <h1 className="font-serif text-2xl md:text-3xl font-semibold text-slate-900">{title}</h1>
            {actions}
          </div>
        )}

        <div className="p-4 md:p-8">{children}</div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-30 bg-slate-900/50 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}
    </div>
  );
}
