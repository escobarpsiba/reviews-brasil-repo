import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { SectionCard, Field, inputCls } from "@/components/admin/ui";
import { getSettings, updateSetting } from "@/lib/db";
import { requireAdminAuth } from "@/lib/auth";

export const Route = createFileRoute("/admin/settings")({
  beforeLoad: () => requireAdminAuth(),
  loader: async () => {
    const settings = await getSettings();
    return { settings: settings ?? {} };
  },
  head: () => ({ meta: [{ title: "Configurações — Admin" }, { name: "robots", content: "noindex" }] }),
  component: SettingsPage,
});

function SettingsPage() {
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
      title="Configurações"
      actions={
        <button onClick={handleSave} disabled={saving} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50">
          {saving ? "Salvando…" : "Salvar Alterações"}
        </button>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SectionCard title="Geral">
          <div className="space-y-4">
            <Field label="Nome do Site"><input data-setting-key="site_name" className={inputCls} defaultValue={s("site_name")} /></Field>
            <Field label="URL do Logo do Site"><input data-setting-key="site_logo_url" className={inputCls} defaultValue={s("site_logo_url")} /></Field>
            <Field label="URL do Favicon"><input data-setting-key="favicon_url" className={inputCls} defaultValue={s("favicon_url")} /></Field>
            <Field label="E-mail de Contato"><input data-setting-key="contact_email" type="email" className={inputCls} defaultValue={s("contact_email")} /></Field>
          </div>
        </SectionCard>

        <SectionCard title="Redes Sociais">
          <div className="space-y-4">
            <Field label="Twitter / X"><input data-setting-key="social_twitter" className={inputCls} defaultValue={s("social_twitter")} /></Field>
            <Field label="Instagram"><input data-setting-key="social_instagram" className={inputCls} defaultValue={s("social_instagram")} /></Field>
            <Field label="YouTube"><input data-setting-key="social_youtube" className={inputCls} defaultValue={s("social_youtube")} /></Field>
            <Field label="LinkedIn"><input data-setting-key="social_linkedin" className={inputCls} defaultValue={s("social_linkedin")} /></Field>
          </div>
        </SectionCard>

        <SectionCard title="Divulgações">
          <div className="space-y-4">
            <Field label="Texto de Divulgação de Afiliados" hint="Exibido no final de cada análise">
              <textarea data-setting-key="affiliate_disclosure_text" rows={4} className={inputCls} defaultValue={s("affiliate_disclosure_text")} />
            </Field>
            <Field label="Texto do Aviso Médico">
              <textarea data-setting-key="medical_disclaimer_text" rows={4} className={inputCls} defaultValue={s("medical_disclaimer_text")} />
            </Field>
          </div>
        </SectionCard>

        <SectionCard title="Rodapé">
          <div className="space-y-4">
            <Field label="Frase do Rodapé"><input data-setting-key="footer_tagline" className={inputCls} defaultValue={s("footer_tagline")} /></Field>
            <Field label="Texto de Copyright"><input data-setting-key="copyright_text" className={inputCls} defaultValue={s("copyright_text")} /></Field>
          </div>
        </SectionCard>
      </div>
    </AdminLayout>
  );
}
