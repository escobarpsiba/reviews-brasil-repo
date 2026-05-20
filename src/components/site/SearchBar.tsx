import { Search } from "lucide-react";

export function SearchBar({ placeholder = "Buscar análises, produtos, marcas…" }: { placeholder?: string }) {
  return (
    <form onSubmit={(e) => e.preventDefault()} className="relative">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      <input
        type="search"
        placeholder={placeholder}
        className="w-full rounded-full border border-border bg-background pl-11 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition"
      />
    </form>
  );
}
