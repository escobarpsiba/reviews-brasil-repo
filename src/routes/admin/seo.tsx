import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { SectionCard, Field, inputCls } from "@/components/admin/ui";
import { getSettings, updateSetting } from "@/lib/db";
import { requireAdminAuth } from "@/lib/auth";

export const Route = createFileRoute("/admin/seo")({
  beforeLoad: () => requireAdminAuth(),
  loader: async () => {
    const settings = await getSettings();
    return { settings: settings ?? {} };
  },
  head: () => ({ meta: [{ title: "Configurações de SEO — Admin" }, { name: "robots", content: "noindex" }] }),
  component: SEOPage,
});

const checks = [
  { ok: true, label: "Meta títulos configurados" },
  { ok: true, label: "Sitemap ativo" },
  { ok: true, label: "Robots.txt ativo" },
  { ok: true, label: "Open Graph pronto" },
  { ok: false, label: "Schema ativado (Organização com campos ausentes)" },
];

function SEOPage() {
  const { settings } = Route.useLoaderData();
  const [saving, setSaving] = useState(false);

  const s = (key: string, fallback = "") => settings[key] ?? fallback;

  const handleSave = async () => {
    setSaving(true);
    const inputs = document.querySelectorAll("[data-setting-key]");
    for (const el of inputs) {
      const key = (el as HTMLElement).getAttribute("data-setting-key")!;
      const value = (el as HTMLInputElement).value;
      try { await updateSetting({ data: { key, value } }); } catch {}
    }
    setSaving(false);
  };

  return (
    <AdminLayout
      title="Configurações de SEO"
      actions={
        <button onClick={handleSave} disabled={saving} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50">
          {saving ? "Salvando…" : "Salvar Alterações"}
        </button>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <SectionCard title="Padrões do Site">
            <div className="space-y-4">
              <Field label="Título do Site"><input data-setting-key="default_meta_title" className={inputCls} defaultValue={s("default_meta_title")} /></Field>
              <Field label="Meta Descrição Padrão"><textarea data-setting-key="default_meta_description" rows={3} className={inputCls} defaultValue={s("default_meta_description")} /></Field>
              <Field label="URL da Imagem OG Padrão"><input data-setting-key="default_og_image" className={inputCls} defaultValue={s("default_og_image")} /></Field>
            </div>
          </SectionCard>

          <SectionCard title="Schema da Organização">
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Nome da Organização"><input data-setting-key="organization_name" className={inputCls} defaultValue={s("organization_name")} /></Field>
              <Field label="URL do Logo"><input data-setting-key="organization_logo" className={inputCls} defaultValue={s("organization_logo")} /></Field>
              <Field label="Usuário do Twitter"><input data-setting-key="twitter_handle" className={inputCls} defaultValue={s("twitter_handle")} /></Field>
              <Field label="Ano de Fundação"><input data-setting-key="founding_year" className={inputCls} defaultValue={s("founding_year")} /></Field>
            </div>
          </SectionCard>
        </div>
      </div>
    </AdminLayout>
  );
}
