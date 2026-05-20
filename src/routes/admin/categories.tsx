import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { PlusCircle, Edit, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Field, inputCls } from "@/components/admin/ui";
import { getCategories, createCategory, updateCategory, deleteCategory } from "@/lib/db";
import { requireAdminAuth } from "@/lib/auth";

export const Route = createFileRoute("/admin/categories")({
  beforeLoad: () => requireAdminAuth(),
  loader: async () => {
    const cats = await getCategories();
    return { categories: cats ?? [] };
  },
  head: () => ({ meta: [{ title: "Categories — Admin" }, { name: "robots", content: "noindex" }] }),
  component: CategoriesPage,
});

function CategoriesPage() {
  const { categories: initialCategories } = Route.useLoaderData();
  const [editing, setEditing] = useState<any | "new" | null>(null);
  const router = useRouter();

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Excluir categoria "${name}"?`)) return;
    try {
      await deleteCategory({ data: id });
      toast.success("Categoria excluída");
      router.invalidate();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Falha ao excluir categoria";
      toast.error(msg);
    }
  };

  return (
    <AdminLayout
      title="Categorias"
      actions={
        <button onClick={() => setEditing("new")} className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
          <PlusCircle className="h-4 w-4" /> Adicionar Categoria
        </button>
      }
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {initialCategories.map((c: any) => (
          <div key={c.id} className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition">
            {c.image_url && <img src={c.image_url} alt="" className="w-full h-32 object-cover" />}
            <div className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-slate-900">{c.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">/{c.slug}</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-slate-600 line-clamp-2">{c.description}</p>
              <div className="mt-4 flex gap-2">
                <button onClick={() => setEditing(c)} className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700"><Edit className="h-3.5 w-3.5" /> Editar</button>
                <button onClick={() => handleDelete(c.id, c.name)} className="inline-flex items-center gap-1 text-xs font-medium text-red-500 hover:text-red-600 ml-auto"><Trash2 className="h-3.5 w-3.5" /> Excluir</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing && <CategoryDrawer category={editing === "new" ? null : editing} onClose={() => setEditing(null)} />}
    </AdminLayout>
  );
}

function CategoryDrawer({ category, onClose }: { category: any | null; onClose: () => void }) {
  const [name, setName] = useState(category?.name ?? "");
  const [slug, setSlug] = useState(category?.slug ?? "");
  const [description, setDescription] = useState(category?.description ?? "");
  const [imageUrl, setImageUrl] = useState(category?.image_url ?? "");
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  const handleSave = async () => {
    if (!name.trim() || !slug.trim()) {
      toast.error("Nome e slug são obrigatórios");
      return;
    }
    setSaving(true);
    try {
      const values = { name: name.trim(), slug: slug.trim().toLowerCase().replace(/\s+/g, "-"), description: description.trim(), image_url: imageUrl.trim() || undefined };
      if (category) {
        await updateCategory({ data: { id: category.id, values } });
        toast.success("Categoria atualizada");
      } else {
        await createCategory({ data: values });
        toast.success("Categoria criada");
      }
      router.invalidate();
      onClose();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to save category";
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="flex-1 bg-slate-900/50" onClick={onClose} />
      <div className="w-full max-w-md bg-white border-l border-slate-200 shadow-xl flex flex-col">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="font-serif text-lg font-semibold">{category ? "Editar Categoria" : "Nova Categoria"}</h2>
          <button onClick={onClose}><X className="h-5 w-5 text-slate-500" /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <Field label="Nome" required>
            <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} />
          </Field>
          <Field label="Slug" required>
            <input className={inputCls} value={slug} onChange={(e) => setSlug(e.target.value)} />
          </Field>
          <Field label="Descrição">
            <textarea rows={4} className={inputCls} value={description} onChange={(e) => setDescription(e.target.value)} />
          </Field>
          <Field label="Imagem de Capa">
            <input className={inputCls} placeholder="URL da Imagem" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
          </Field>
        </div>
        <div className="px-6 py-4 border-t border-slate-200 flex gap-2">
          <button onClick={onClose} className="flex-1 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium hover:bg-slate-50">Cancelar</button>
          <button onClick={handleSave} disabled={saving} className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50">
            {saving ? "Salvando…" : "Salvar"}
          </button>
        </div>
      </div>
    </div>
  );
}
