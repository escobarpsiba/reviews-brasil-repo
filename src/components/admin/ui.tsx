import type { ReactNode } from "react";

export function StatCard({
  label, value, delta, icon, accent,
}: { label: string; value: string | number; delta?: string; icon: ReactNode; accent?: "blue" | "green" | "amber" | "slate" }) {
  const accents: Record<string, string> = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
    slate: "bg-slate-100 text-slate-600",
  };
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs uppercase tracking-wider text-slate-500 font-medium">{label}</p>
          <p className="mt-2 font-serif text-3xl font-semibold text-slate-900">{value}</p>
          {delta && <p className="mt-1 text-xs text-emerald-600 font-medium">{delta}</p>}
        </div>
        <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${accents[accent ?? "blue"]}`}>{icon}</div>
      </div>
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  // Normalize to Titlecase so it works with both DB values ("published") and display values ("Published")
  const normalized = status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
  const map: Record<string, string> = {
    Published: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Draft: "bg-slate-100 text-slate-700 border-slate-200",
    Scheduled: "bg-amber-50 text-amber-700 border-amber-200",
    Archived: "bg-red-50 text-red-700 border-red-200",
  };
  const dotColor =
    normalized === "Published"
      ? "bg-emerald-500"
      : normalized === "Scheduled"
        ? "bg-amber-500"
        : normalized === "Archived"
          ? "bg-red-400"
          : "bg-slate-400";
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border ${map[normalized] ?? map.Draft}`}>
      <span className={`h-1.5 w-1.5 rounded-full mr-1.5 ${dotColor}`} />
      {normalized}
    </span>
  );
}

export function EmptyState({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
      <p className="font-serif text-xl text-slate-900">{title}</p>
      {description && <p className="mt-2 text-sm text-slate-500 max-w-md mx-auto">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Field({ label, hint, children, required }: { label: string; hint?: string; children: ReactNode; required?: boolean }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-slate-700 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </span>
      {children}
      {hint && <span className="block text-xs text-slate-500 mt-1">{hint}</span>}
    </label>
  );
}

export const inputCls =
  "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100";

export function SectionCard({ title, description, children, actions }: { title: string; description?: string; children: ReactNode; actions?: ReactNode }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <header className="flex items-start justify-between px-6 py-4 border-b border-slate-200">
        <div>
          <h2 className="font-serif text-lg font-semibold text-slate-900">{title}</h2>
          {description && <p className="text-sm text-slate-500 mt-0.5">{description}</p>}
        </div>
        {actions}
      </header>
      <div className="p-6">{children}</div>
    </section>
  );
}
