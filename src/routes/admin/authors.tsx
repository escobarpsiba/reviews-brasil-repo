import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PlusCircle, Twitter, Linkedin, Edit, Trash2, X } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Field, inputCls } from "@/components/admin/ui";
import { getAuthors } from "@/lib/db";
import { requireAdminAuth } from "@/lib/auth";

export const Route = createFileRoute("/admin/authors")({
  beforeLoad: () => requireAdminAuth(),
  loader: async () => {
    const authors = await getAuthors();
    return { authors: authors ?? [] };
  },
  head: () => ({ meta: [{ title: "Authors — Admin" }, { name: "robots", content: "noindex" }] }),
  component: AuthorsPage,
});

function AuthorsPage() {
  const { authors: initialAuthors } = Route.useLoaderData();
  const [editing, setEditing] = useState<any | "new" | null>(null);
  return (
    <AdminLayout
      title="Autores"
      actions={
        <button onClick={() => setEditing("new")} className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
          <PlusCircle className="h-4 w-4" /> Adicionar Autor
        </button>
      }
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {initialAuthors.map((a: any) => (
          <div key={a.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md transition">
            <div className="flex items-start gap-4">
              {a.photo_url && <img src={a.photo_url} alt="" className="h-16 w-16 rounded-full object-cover" />}
              <div className="flex-1 min-w-0">
                <h3 className="font-serif text-base font-semibold text-slate-900">{a.name}</h3>
                <p className="text-xs text-blue-600 font-medium">{a.expertise}</p>
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-600 line-clamp-3">{a.bio}</p>
            <div className="mt-4 flex items-center justify-between">
              <div className="flex gap-2 text-slate-400">
                {a.twitter_handle && <Twitter className="h-4 w-4" />}
                {a.linkedin_handle && <Linkedin className="h-4 w-4" />}
              </div>
              <div className="flex gap-3">
                <button onClick={() => setEditing(a)} className="text-blue-600 hover:text-blue-700"><Edit className="h-4 w-4" /></button>
                <button className="text-red-500 hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing && <AuthorDrawer author={editing === "new" ? null : editing} onClose={() => setEditing(null)} />}
    </AdminLayout>
  );
}

function AuthorDrawer({ author, onClose }: { author: any | null; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="flex-1 bg-slate-900/50" onClick={onClose} />
      <div className="w-full max-w-md bg-white border-l border-slate-200 shadow-xl flex flex-col">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="font-serif text-lg font-semibold">{author ? "Editar Autor" : "Novo Autor"}</h2>
          <button onClick={onClose}><X className="h-5 w-5 text-slate-500" /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <Field label="Nome" required><input className={inputCls} defaultValue={author?.name ?? ""} /></Field>
          <Field label="URL da Foto"><input className={inputCls} defaultValue={author?.photo ?? ""} /></Field>
          <Field label="Especialidade"><input className={inputCls} defaultValue={author?.expertise ?? ""} /></Field>
          <Field label="Biografia"><textarea rows={4} className={inputCls} defaultValue={author?.bio ?? ""} /></Field>
          <Field label="Texto de revisão por" hint="Exibido abaixo dos títulos das análises"><input className={inputCls} defaultValue={`Revisado por ${author?.name ?? ""}`} /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Usuário do Twitter"><input className={inputCls} defaultValue={author?.twitter ?? ""} /></Field>
            <Field label="Usuário do LinkedIn"><input className={inputCls} defaultValue={author?.linkedin ?? ""} /></Field>
          </div>
        </div>
        <div className="px-6 py-4 border-t border-slate-200 flex gap-2">
          <button onClick={onClose} className="flex-1 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium hover:bg-slate-50">Cancelar</button>
          <button onClick={onClose} className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">Salvar</button>
        </div>
      </div>
    </div>
  );
}
