import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText, CheckCircle2, FileEdit, FolderTree, Eye, MousePointerClick, PlusCircle, UserPlus, Search, TrendingUp, ArrowUpRight } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { StatCard, StatusBadge, SectionCard } from "@/components/admin/ui";
import { getDashboardMetrics, getAllReviews } from "@/lib/db";
import { requireAdminAuth } from "@/lib/auth";

export const Route = createFileRoute("/admin/")({
  beforeLoad: () => requireAdminAuth(),
  loader: async () => {
    const [metrics, reviews] = await Promise.all([
      getDashboardMetrics(),
      getAllReviews(),
    ]);
    return { metrics, reviews: reviews ?? [] };
  },
  head: () => ({ meta: [{ title: "Painel — Reviews Brasil Admin" }, { name: "robots", content: "noindex" }] }),
  component: AdminHome,
});

function AdminHome() {
  const { metrics, reviews } = Route.useLoaderData();
  const recent = reviews.slice(0, 5);
  return (
    <AdminLayout title="Painel">
      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
        <StatCard label="Total de Análises" value={metrics.totalReviews} icon={<FileText className="h-5 w-5" />} accent="blue" />
        <StatCard label="Publicadas" value={metrics.published} icon={<CheckCircle2 className="h-5 w-5" />} accent="green" />
        <StatCard label="Rascunhos" value={metrics.drafts} icon={<FileEdit className="h-5 w-5" />} accent="amber" />
        <StatCard label="Categorias" value={metrics.categories} icon={<FolderTree className="h-5 w-5" />} accent="slate" />
        <StatCard label="Visualizações Mensais" value={metrics.monthlyViews.toLocaleString()} icon={<Eye className="h-5 w-5" />} accent="blue" />
        <StatCard label="Cliques de Afiliados" value={metrics.affiliateClicks.toLocaleString()} icon={<MousePointerClick className="h-5 w-5" />} accent="green" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          <SectionCard
            title="Análises Recentes"
            description="Atividade editorial mais recente da equipe"
            actions={<Link to="/admin/reviews" className="text-sm font-medium text-blue-600 inline-flex items-center gap-1">Ver todas <ArrowUpRight className="h-3.5 w-3.5" /></Link>}
          >
            <div className="overflow-x-auto -mx-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-wider text-slate-500 border-b border-slate-200">
                    <th className="px-6 py-3 font-medium">Título</th>
                    <th className="px-3 py-3 font-medium">Categoria</th>
                    <th className="px-3 py-3 font-medium">Status</th>
                    <th className="px-3 py-3 font-medium">Autor</th>
                    <th className="px-3 py-3 font-medium">Atualizado em</th>
                    <th className="px-6 py-3 font-medium text-right">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {recent.map((r) => (
                    <tr key={r.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="px-6 py-3 max-w-xs">
                        <p className="font-medium text-slate-900 truncate">{r.title}</p>
                        <p className="text-xs text-slate-500">/{r.slug}</p>
                      </td>
                      <td className="px-3 py-3 text-slate-600">{(r.categories as { name?: string } | null)?.name ?? "—"}</td>
                      <td className="px-3 py-3"><StatusBadge status={r.status} /></td>
                      <td className="px-3 py-3 text-slate-600">{(r.authors as { name?: string } | null)?.name ?? "—"}</td>
                      <td className="px-3 py-3 text-slate-500 text-xs">{r.updated_at ? new Date(r.updated_at).toLocaleDateString() : "—"}</td>
                      <td className="px-6 py-3 text-right">
                        <Link to="/admin/reviews/$id" params={{ id: r.id }} className="text-blue-600 text-xs font-medium hover:underline">Editar</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </SectionCard>

          <SectionCard title="Visão Geral de Desempenho" description="Métricas recentes">
            <div className="grid sm:grid-cols-4 gap-4 mb-6">
              <Metric label="Visualizações" value={metrics.monthlyViews.toLocaleString()} />
              <Metric label="Cliques" value={metrics.affiliateClicks.toLocaleString()} />
              <Metric label="Análise Principal" value={metrics.topReview} small />
            </div>
            {/* Mock chart */}
            <div className="h-48 rounded-lg bg-gradient-to-b from-blue-50/60 to-transparent border border-slate-100 relative overflow-hidden">
              <svg viewBox="0 0 400 180" className="w-full h-full" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="grad" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0,140 C40,120 70,80 110,90 C150,100 180,60 220,55 C260,50 290,90 330,70 C360,55 380,40 400,30 L400,180 L0,180 Z" fill="url(#grad)" />
                <path d="M0,140 C40,120 70,80 110,90 C150,100 180,60 220,55 C260,50 290,90 330,70 C360,55 380,40 400,30" fill="none" stroke="#2563eb" strokeWidth="2" />
              </svg>
              <TrendingUp className="absolute top-3 right-3 h-4 w-4 text-blue-500" />
            </div>
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard title="Ações Rápidas">
            <div className="space-y-2">
              <QuickAction to="/admin/reviews/new" icon={<PlusCircle className="h-4 w-4" />} label="Criar Nova Análise" />
              <QuickAction to="/admin/categories" icon={<FolderTree className="h-4 w-4" />} label="Adicionar Categoria" />
              <QuickAction to="/admin/authors" icon={<UserPlus className="h-4 w-4" />} label="Adicionar Autor" />
              <QuickAction to="/admin/seo" icon={<Search className="h-4 w-4" />} label="Editar Configurações de SEO" />
            </div>
          </SectionCard>

          <SectionCard title="Notas Editoriais">
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2"><span className="text-blue-600">•</span><span className="text-slate-700">3 análises com mais de 12 meses agendadas para reteste.</span></li>
              <li className="flex gap-2"><span className="text-blue-600">•</span><span className="text-slate-700">Divulgação de afiliados atualizada em 12 de maio.</span></li>
              <li className="flex gap-2"><span className="text-blue-600">•</span><span className="text-slate-700">2 novas candidaturas de autor aguardando revisão.</span></li>
            </ul>
          </SectionCard>
        </div>
      </div>
    </AdminLayout>
  );
}

function Metric({ label, value, small }: { label: string; value: string; small?: boolean }) {
  return (
    <div>
      <p className="text-xs uppercase tracking-wider text-slate-500 font-medium">{label}</p>
      <p className={`mt-1 font-serif font-semibold text-slate-900 ${small ? "text-base leading-tight" : "text-2xl"}`}>{value}</p>
    </div>
  );
}

function QuickAction({ to, icon, label }: { to: "/admin/reviews/new" | "/admin/categories" | "/admin/authors" | "/admin/seo"; icon: React.ReactNode; label: string }) {
  return (
    <Link to={to} className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-700 hover:border-blue-300 hover:bg-blue-50 transition">
      <span className="flex items-center gap-2"><span className="text-blue-600">{icon}</span>{label}</span>
      <ArrowUpRight className="h-4 w-4 text-slate-400" />
    </Link>
  );
}
