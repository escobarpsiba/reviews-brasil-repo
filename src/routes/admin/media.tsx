import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Upload, Search, Copy, X } from "lucide-react";
import { toast } from "sonner";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { inputCls } from "@/components/admin/ui";
import { getMedia, uploadMedia } from "@/lib/db";
import { requireAdminAuth } from "@/lib/auth";

export const Route = createFileRoute("/admin/media")({
  beforeLoad: () => requireAdminAuth(),
  loader: async () => {
    const media = await getMedia();
    return { media: media ?? [] };
  },
  head: () => ({ meta: [{ title: "Media Library — Admin" }, { name: "robots", content: "noindex" }] }),
  component: MediaPage,
});

function MediaPage() {
  const { media: initialMedia } = Route.useLoaderData();
  const [selected, setSelected] = useState<any | null>(null);
  const [q, setQ] = useState("");
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const items = initialMedia.filter((m: any) => m.name.includes(q));

  const handleFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Only image files are allowed");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size must be less than 5 MB");
      return;
    }
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      await uploadMedia({ data: formData });
      toast.success("Image uploaded successfully");
      router.invalidate();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to upload image";
      toast.error(msg);
    } finally {
      setUploading(false);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
      <AdminLayout title="Biblioteca de Mídia">
      <button
        type="button"
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          const file = e.dataTransfer.files[0];
          if (file) handleFile(file);
        }}
        onClick={triggerUpload}
        className={`relative w-full mb-6 rounded-xl border-2 border-dashed p-8 text-center cursor-pointer transition ${
          dragOver ? "border-blue-500 bg-blue-50" : "border-slate-300 bg-white"
        }`}
      >
        {uploading ? (
          <div className="flex flex-col items-center gap-2">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-500 border-t-transparent" />
            <p className="text-sm font-medium text-slate-700">Enviando…</p>
          </div>
        ) : (
          <>
            <Upload className="h-8 w-8 text-blue-500 mx-auto" />
            <p className="mt-2 text-sm font-medium text-slate-700">Arraste imagens aqui ou clique para enviar</p>
            <p className="text-xs text-slate-500 mt-1">PNG, JPG, WEBP até 5 MB</p>
          </>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="absolute left-0 top-0 w-px h-px opacity-0 overflow-hidden -z-10"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
            e.target.value = "";
          }}
        />
      </button>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="relative flex-1 min-w-[220px] max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar mídia…" className={`${inputCls} pl-10`} />
        </div>
          <select className={`${inputCls} max-w-[160px]`}>
            <option>Todos os tipos</option><option>Imagens</option><option>Vídeos</option>
        </select>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {items.map((m) => (
          <button key={m.id} onClick={() => setSelected(m)} className="group relative aspect-square overflow-hidden rounded-lg bg-slate-100 border border-slate-200 hover:border-blue-400 transition">
            <img src={m.url} alt={m.name} className="h-full w-full object-cover group-hover:scale-105 transition" />
          </button>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-slate-900/60" onClick={() => setSelected(null)} />
          <div className="w-full max-w-md bg-white border-l border-slate-200 flex flex-col">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <h2 className="font-serif text-lg font-semibold">Detalhes da imagem</h2>
              <button onClick={() => setSelected(null)}><X className="h-5 w-5 text-slate-500" /></button>
            </div>
            <div className="p-6 space-y-4">
              <img src={selected.url} alt="" className="w-full rounded-lg" />
              <dl className="text-sm space-y-2">
                <div className="flex justify-between"><dt className="text-slate-500">Nome</dt><dd>{selected.name}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Tamanho</dt><dd>{selected.size}</dd></div>
                <div className="flex justify-between"><dt className="text-slate-500">Enviado em</dt><dd>{selected.uploadedAt}</dd></div>
              </dl>
              <div>
                <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">URL</label>
                <div className="mt-1 flex gap-2">
                  <input readOnly value={selected.url} className={inputCls} />
                  <button onClick={() => { navigator.clipboard.writeText(selected.url); toast.success("URL copiada"); }} className="rounded-lg bg-blue-600 px-3 text-white hover:bg-blue-700"><Copy className="h-4 w-4" /></button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
