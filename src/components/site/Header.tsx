import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Search } from "lucide-react";

const nav = [
  { to: "/", label: "Início" },
  { to: "/reviews", label: "Análises" },
  { to: "/category/supplements", label: "Suplementos" },
  { to: "/category/mens-health", label: "Saúde Masculina" },
  { to: "/category/wellness", label: "Bem-estar" },
  { to: "/category/technology", label: "Tecnologia" },
  { to: "/category/lifestyle", label: "Estilo de Vida" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="container-prose flex h-16 items-center justify-between gap-6">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="font-serif text-xl font-semibold tracking-tight text-primary">Reviews</span>
          <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Brasil</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {nav.slice(1).map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
              activeProps={{ className: "text-primary" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button aria-label="Buscar" className="hidden md:inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground hover:text-primary hover:bg-muted transition">
            <Search className="h-4 w-4" />
          </button>
          <Link
            to="/reviews"
            className="hidden md:inline-flex items-center rounded-full bg-primary px-4 py-2 text-xs font-semibold tracking-wide text-primary-foreground hover:opacity-90 transition"
          >
            Últimas Análises
          </Link>
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-md text-foreground"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <nav className="container-prose flex flex-col py-4">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="py-3 text-sm font-medium border-b border-border last:border-0"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
