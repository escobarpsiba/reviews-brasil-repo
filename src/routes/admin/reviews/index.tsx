import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PlusCircle, Search, Star, Edit, Eye } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { StatusBadge, EmptyState, inputCls } from "@/components/admin/ui";
import { getAllReviews, getCategories } from "@/lib/db";
import { requireAdminAuth } from "@/lib/auth";

export const Route = createFileRoute("/admin/reviews/")({
  beforeLoad: () => requireAdminAuth(),
  loader: async () => {
    const [reviews, categories] = await Promise.all([getAllReviews(), getCategories()]);
    return { reviews: reviews ?? [], categories: categories ?? [] };
  },
  head: () => ({ meta: [{ title: "Análises — Admin" }, { name: "robots", content: "noindex" }] }),
  component: ReviewsList,
});

function ReviewsList() {
  const { reviews: initialReviews, categories } = Route.useLoaderData();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [status, setStatus] = useState("all");

  type ReviewRow = {
    id: string;
    title: string;
    slug: string;
    status: string;
    product_name?: string;
    rating?: number | null;
    featured_image_url?: string;
    updated_at?: string;
    categories?: { name?: string };
  };

  const filtered = useMemo(
    () =>
      initialReviews.filter(
        (r: ReviewRow) =>
          (q === "" ||
            r.title.toLowerCase().includes(q.toLowerCase()) ||
            (r.product_name ?? "").toLowerCase().includes(q.toLowerCase())) &&
          (cat === "all" || r.categories?.name === cat) &&
          (status === "all" || r.status === status),
      ),
    [q, cat, status, initialReviews],
  );

  return (
    <AdminLayout
      title="Análises"
      actions={
        <Link
          to="/admin/reviews/new"
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          <PlusCircle className="h-4 w-4" /> Nova Análise
        </Link>
      }
    >
      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="p-4 border-b border-slate-200 flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar análises…"
              className={`${inputCls} pl-10`}
            />
          </div>
          <select
            value={cat}
            onChange={(e) => setCat(e.target.value)}
            className={`${inputCls} max-w-[200px]`}
          >
            <option value="all">Todas as categorias</option>
            {categories.map((c: { id: string; name: string }) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
            <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className={`${inputCls} max-w-[180px]`}
          >
            <option value="all">Todos os status</option>
            <option value="published">Publicado</option>
            <option value="draft">Rascunho</option>
            <option value="scheduled">Agendado</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="p-8">
            <EmptyState
              title="Nenhuma análise encontrada"
              description="Tente ajustar os filtros ou criar uma nova análise."
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50">
                <tr className="text-left text-xs uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-3 font-medium">Análise</th>
                  <th className="px-3 py-3 font-medium">Categoria</th>
                  <th className="px-3 py-3 font-medium">Avaliação</th>
                  <th className="px-3 py-3 font-medium">Status</th>
                  <th className="px-3 py-3 font-medium">Atualizado em</th>
                  <th className="px-6 py-3 font-medium text-right">Ações</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r: ReviewRow) => (
                  <tr key={r.id} className="border-t border-slate-100 hover:bg-slate-50">
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-3">
                        {r.featured_image_url && (
                          <img
                            src={r.featured_image_url}
                            alt=""
                            className="h-12 w-16 rounded-md object-cover bg-slate-100"
                          />
                        )}
                        <div className="min-w-0">
                          <p className="font-medium text-slate-900 truncate max-w-[360px]">
                            {r.title}
                          </p>
                          <p className="text-xs text-slate-500">
                            /{r.slug} · {r.product_name ?? ""}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3 text-slate-600">{r.categories?.name ?? ""}</td>
                    <td className="px-3 py-3">
                      {r.rating && (
                        <span className="inline-flex items-center gap-1 text-slate-700">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          {r.rating}
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-3">
                      <StatusBadge status={r.status} />
                    </td>
                    <td className="px-3 py-3 text-xs text-slate-500">
                      {r.updated_at ? new Date(r.updated_at).toLocaleDateString() : ""}
                    </td>
                    <td className="px-6 py-3">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          to="/admin/reviews/$id"
                          params={{ id: r.id }}
                          className="h-8 w-8 inline-flex items-center justify-center rounded-md text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                          title="Editar"
                        >
                          <Edit className="h-4 w-4" />
                        </Link>
                        <Link
                          to="/admin/reviews/$id/preview"
                          params={{ id: r.id }}
                          className="h-8 w-8 inline-flex items-center justify-center rounded-md text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                          title="Visualizar"
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
