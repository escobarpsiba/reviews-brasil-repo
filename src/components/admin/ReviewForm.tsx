import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Bold,
  Italic,
  List,
  Link as LinkIcon,
  Heading2,
  Image as ImageIcon,
  Plus,
  Trash2,
  Save,
  Eye,
  Send,
  Star,
  Loader2,
} from "lucide-react";
import { Field, inputCls, SectionCard, StatusBadge } from "@/components/admin/ui";
import { saveFullReview, type FormOptions } from "@/lib/db";

type ReviewData = Record<string, unknown> & {
  id?: string;
  title?: string;
  slug?: string;
  category_id?: string;
  author_id?: string;
  featured_image_url?: string;
  product_name?: string;
  affiliate_link?: string;
  cta_button_text?: string;
  price?: number | null;
  discount?: string;
  rating?: number | null;
  status?: string;
  meta_title?: string;
  meta_description?: string;
  canonical_url?: string;
  focus_keyword?: string;
  content?: string;
  excerpt?: string;
  review_pros?: { text: string; sort_order: number }[];
  review_cons?: { text: string; sort_order: number }[];
  review_faqs?: { question: string; answer: string; sort_order: number }[];
};

type Props = { review?: ReviewData; options: FormOptions };

function extractPros(r?: ReviewData): string[] {
  return (r?.review_pros ?? [])
    .slice()
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((p) => p.text);
}

function extractCons(r?: ReviewData): string[] {
  return (r?.review_cons ?? [])
    .slice()
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((c) => c.text);
}

function extractFaqs(r?: ReviewData): { q: string; a: string }[] {
  return (r?.review_faqs ?? [])
    .slice()
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((f) => ({ q: f.question, a: f.answer }));
}

export function ReviewForm({ review, options }: Props) {
  const navigate = useNavigate();
  const [tab, setTab] = useState<"basic" | "seo" | "product" | "summary" | "content" | "faq">(
    "basic",
  );
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const [title, setTitle] = useState(review?.title ?? "");
  const [slug, setSlug] = useState(review?.slug ?? "");
  const [categoryId, setCategoryId] = useState(review?.category_id ?? "");
  const [authorId, setAuthorId] = useState(review?.author_id ?? "");
  const [status, setStatus] = useState(review?.status ?? "draft");
  const [featuredImage, setFeaturedImage] = useState(review?.featured_image_url ?? "");
  const [excerpt, setExcerpt] = useState(review?.excerpt ?? "");
  const [content, setContent] = useState(review?.content ?? "");

  const [metaTitle, setMetaTitle] = useState(review?.meta_title ?? review?.title ?? "");
  const [metaDesc, setMetaDesc] = useState(review?.meta_description ?? "");
  const [canonicalUrl, setCanonicalUrl] = useState(review?.canonical_url ?? "");
  const [focusKeyword, setFocusKeyword] = useState(review?.focus_keyword ?? "");

  const [rating, setRating] = useState(review?.rating ?? 4.5);
  const [productName, setProductName] = useState(review?.product_name ?? "");
  const [affiliateLink, setAffiliateLink] = useState(review?.affiliate_link ?? "");
  const [ctaText, setCtaText] = useState(review?.cta_button_text ?? "Ver Preço Atual");
  const [price, setPrice] = useState(review?.price ? String(review.price) : "");
  const [discount, setDiscount] = useState(review?.discount ?? "");

  const [pros, setPros] = useState<string[]>(() => extractPros(review));
  const [cons, setCons] = useState<string[]>(() => extractCons(review));
  const [faqs, setFaqs] = useState<{ q: string; a: string }[]>(() => extractFaqs(review));

  // options are now passed as a prop from the route loader — no useEffect needed

  const handleSave = async (newStatus?: string) => {
    setSaving(true);
    setSaved(false);
    try {
      const payload = {
        id: review?.id as string | undefined,
        title,
        slug,
        excerpt,
        content,
        category_id: categoryId,
        author_id: authorId,
        featured_image_url: featuredImage || undefined,
        product_name: productName || undefined,
        affiliate_link: affiliateLink || undefined,
        cta_button_text: ctaText,
        price: price ? Number(price) : null,
        discount: discount || undefined,
        rating: rating ?? null,
        status: (newStatus ?? status) as "draft" | "published" | "scheduled" | "archived",
        meta_title: metaTitle || undefined,
        meta_description: metaDesc || undefined,
        canonical_url: canonicalUrl || undefined,
        focus_keyword: focusKeyword || undefined,
        pros,
        cons,
        faqs: faqs.map((f) => ({ question: f.q, answer: f.a })),
      };
      const result = await saveFullReview({ data: payload });
      setSaved(true);
      if (!review?.id) {
        navigate({ to: "/admin/reviews/$id", params: { id: result.id } });
      }
    } catch (err) {
      console.error("Save failed", err);
      alert("Failed to save review. Check console for details.");
    } finally {
      setSaving(false);
    }
  };

  const tabs = [
    { id: "basic", label: "Informações Básicas" },
    { id: "seo", label: "SEO" },
    { id: "product", label: "Produto" },
    { id: "summary", label: "Resumo" },
    { id: "content", label: "Conteúdo" },
    { id: "faq", label: "FAQ" },
  ] as const;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-6">
      <div>
        {/* Tabs */}
        <div className="bg-white border border-slate-200 rounded-t-xl px-2 pt-2 flex flex-wrap gap-1 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-2.5 text-sm font-medium rounded-t-lg transition ${
                tab === t.id
                  ? "bg-slate-50 text-blue-600 border-b-2 border-blue-600"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="bg-white border border-t-0 border-slate-200 rounded-b-xl p-6 space-y-5">
          {tab === "basic" && (
            <>
              <Field label="Título da Análise" required>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className={inputCls}
                  placeholder="ex.: Análise ProstaVive 2026: Ingredientes e Veredito"
                />
              </Field>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Slug" hint="Usado na URL pública" required>
                  <input
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    className={inputCls}
                    placeholder="prostavive-analise-2026"
                  />
                </Field>
                <Field label="Status">
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className={inputCls}
                  >
                    <option value="draft">Rascunho</option>
                    <option value="published">Publicado</option>
                    <option value="scheduled">Agendado</option>
                  </select>
                </Field>
                <Field label="Categoria">
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className={inputCls}
                  >
                    <option value="">Selecionar categoria</option>
                    {options.categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Autor">
                  <select
                    value={authorId}
                    onChange={(e) => setAuthorId(e.target.value)}
                    className={inputCls}
                  >
                    <option value="">Selecionar autor</option>
                    {options.authors.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.name}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
              <Field label="Resumo" hint="Resumo curto exibido nos cards">
                <textarea
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  rows={2}
                  className={inputCls}
                  placeholder="Um resumo conciso da análise..."
                />
              </Field>
              <Field label="URL da Imagem em Destaque">
                <input
                  value={featuredImage}
                  onChange={(e) => setFeaturedImage(e.target.value)}
                  className={inputCls}
                  placeholder="https://..."
                />
              </Field>
            </>
          )}

          {tab === "seo" && (
            <>
              <Field label="Meta Título" hint={`${metaTitle.length}/60 caracteres`}>
                <input
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                  className={inputCls}
                  maxLength={70}
                />
              </Field>
              <Field label="Meta Descrição" hint={`${metaDesc.length}/160 caracteres`}>
                <textarea
                  value={metaDesc}
                  onChange={(e) => setMetaDesc(e.target.value)}
                  rows={3}
                  className={inputCls}
                  maxLength={180}
                />
              </Field>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="URL Canônica">
                  <input
                    value={canonicalUrl}
                    onChange={(e) => setCanonicalUrl(e.target.value)}
                    className={inputCls}
                    placeholder="https://reviewsbrasil.com/..."
                  />
                </Field>
                <Field label="Palavra-chave Foco">
                  <input
                    value={focusKeyword}
                    onChange={(e) => setFocusKeyword(e.target.value)}
                    className={inputCls}
                    placeholder="análise prostavive"
                  />
                </Field>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-700 mb-2">Prévia de SEO</p>
                <div className="rounded-lg border border-slate-200 p-4 bg-white max-w-2xl">
                  <p className="text-xs text-slate-500">
                    reviewsbrasil.com › análises › {slug || "seu-slug"}
                  </p>
                  <p className="text-blue-700 text-lg leading-snug mt-0.5 hover:underline cursor-pointer">
                    {metaTitle || title || "Seu título de SEO aparecerá aqui"}
                  </p>
                  <p className="text-sm text-slate-600 mt-1">
                    {metaDesc ||
                      "Sua meta descrição aparecerá aqui. Escreva 150–160 caracteres que resumam a análise e incentivem o clique."}
                  </p>
                </div>
              </div>
            </>
          )}

          {tab === "product" && (
            <>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Nome do Produto" required>
                  <input
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    className={inputCls}
                  />
                </Field>
                <Field label="Link de Afiliado" required>
                  <input
                    value={affiliateLink}
                    onChange={(e) => setAffiliateLink(e.target.value)}
                    className={inputCls}
                    placeholder="https://..."
                  />
                </Field>
                <Field label="Texto do Botão CTA">
                  <input
                    value={ctaText}
                    onChange={(e) => setCtaText(e.target.value)}
                    className={inputCls}
                  />
                </Field>
                <Field label="Preço (opcional)">
                  <input
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className={inputCls}
                    placeholder="R$ 69,00"
                  />
                </Field>
                <Field label="Desconto (opcional)">
                  <input
                    value={discount}
                    onChange={(e) => setDiscount(e.target.value)}
                    className={inputCls}
                    placeholder="Economize 20%"
                  />
                </Field>
                <Field label="Avaliação (1–5)">
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      min={1}
                      max={5}
                      step={0.1}
                      value={rating}
                      onChange={(e) => setRating(Number(e.target.value))}
                      className={`${inputCls} max-w-[120px]`}
                    />
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star
                          key={i}
                          className={`h-5 w-5 ${i <= Math.round(rating) ? "fill-amber-400 text-amber-400" : "text-slate-300"}`}
                        />
                      ))}
                    </div>
                  </div>
                </Field>
              </div>
              <Field label="Imagem do Produto">
                <div className="rounded-lg border-2 border-dashed border-slate-300 p-8 text-center bg-slate-50">
                  <ImageIcon className="h-7 w-7 text-slate-400 mx-auto" />
                  <p className="mt-2 text-sm text-slate-600">
                    Arraste a imagem ou <span className="text-blue-600 font-medium">procure</span>
                  </p>
                </div>
              </Field>
            </>
          )}

          {tab === "summary" && (
            <>
              <Field label="Veredito Rápido" hint="Um parágrafo que o leitor vê primeiro">
                <textarea
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  rows={3}
                  className={inputCls}
                  placeholder="Uma fórmula focada e baseada em evidências que entrega o básico — sem o exagero de marketing."
                />
              </Field>
              <div className="grid md:grid-cols-2 gap-4">
                <ListEditor label="Prós" items={pros} setItems={setPros} accent="emerald" />
                <ListEditor label="Contras" items={cons} setItems={setCons} accent="red" />
              </div>
            </>
          )}

          {tab === "content" && (
            <Field label="Corpo do Artigo">
              <div className="rounded-lg border border-slate-200 overflow-hidden">
                <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 bg-slate-50 px-2 py-1.5">
                  <ToolbarBtn icon={<Heading2 className="h-4 w-4" />} />
                  <ToolbarBtn icon={<Bold className="h-4 w-4" />} />
                  <ToolbarBtn icon={<Italic className="h-4 w-4" />} />
                  <ToolbarBtn icon={<List className="h-4 w-4" />} />
                  <ToolbarBtn icon={<LinkIcon className="h-4 w-4" />} />
                  <ToolbarBtn icon={<ImageIcon className="h-4 w-4" />} />
                  <div className="ml-auto text-xs text-slate-500 px-2">Markdown suportado</div>
                </div>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={16}
                  className="w-full px-4 py-3 text-sm font-mono focus:outline-none"
                  placeholder="Escreva o conteúdo da sua análise aqui..."
                />
              </div>
            </Field>
          )}

          {tab === "faq" && (
            <div className="space-y-4">
              {faqs.map((f, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-slate-200 p-4 bg-slate-50 space-y-2"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs uppercase tracking-wider text-slate-500 font-medium">
                      Pergunta #{i + 1}
                    </span>
                    <button
                      onClick={() => setFaqs(faqs.filter((_, x) => x !== i))}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <input
                    value={f.q}
                    onChange={(e) =>
                      setFaqs(faqs.map((x, k) => (k === i ? { ...x, q: e.target.value } : x)))
                    }
                    placeholder="Pergunta"
                    className={inputCls}
                  />
                  <textarea
                    value={f.a}
                    onChange={(e) =>
                      setFaqs(faqs.map((x, k) => (k === i ? { ...x, a: e.target.value } : x)))
                    }
                    placeholder="Resposta"
                    rows={2}
                    className={inputCls}
                  />
                </div>
              ))}
              <button
                onClick={() => setFaqs([...faqs, { q: "", a: "" }])}
                className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                <Plus className="h-4 w-4" /> Adicionar Pergunta
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Publishing panel */}
      <aside className="space-y-4">
        <SectionCard title="Publicar">
          <div className="space-y-2">
            <button
              onClick={() => handleSave("published")}
              disabled={saving}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              Publicar
            </button>
            {review?.id ? (
              <Link
                to="/admin/reviews/$id/preview"
                params={{ id: review.id }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Eye className="h-4 w-4" /> Visualizar
              </Link>
            ) : (
              <button
                type="button"
                disabled
                title="Salve a análise primeiro para habilitar a visualização"
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-400 cursor-not-allowed opacity-50"
              >
                <Eye className="h-4 w-4" /> Visualizar
              </button>
            )}
            <button
              onClick={() => handleSave("draft")}
              disabled={saving}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Salvar Rascunho
            </button>
            {saved && <p className="text-xs text-emerald-600 text-center">Salvo com sucesso!</p>}
          </div>
        </SectionCard>

        <SectionCard title="Detalhes">
          <dl className="text-sm space-y-3">
            <Row label="Status">
              <StatusBadge status={status} />
            </Row>
            <Row label="Autor">{options.authors.find((a) => a.id === authorId)?.name ?? "—"}</Row>
            <Row label="Categoria">
              {options.categories.find((c) => c.id === categoryId)?.name ?? "—"}
            </Row>
            <Row label="Avaliação">{rating} / 5</Row>
          </dl>
        </SectionCard>
      </aside>
    </div>
  );
}

function ToolbarBtn({ icon }: { icon: React.ReactNode }) {
  return (
    <button
      type="button"
      className="h-8 w-8 inline-flex items-center justify-center rounded text-slate-600 hover:bg-white hover:text-blue-600"
    >
      {icon}
    </button>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex justify-between items-center gap-3">
      <dt className="text-slate-500">{label}</dt>
      <dd className="text-slate-900 text-right">{children}</dd>
    </div>
  );
}

function ListEditor({
  label,
  items,
  setItems,
  accent,
}: {
  label: string;
  items: string[];
  setItems: (v: string[]) => void;
  accent: "emerald" | "red";
}) {
  const color = accent === "emerald" ? "text-emerald-600" : "text-red-600";
  return (
    <div>
      <p className="text-sm font-medium text-slate-700 mb-2">{label}</p>
      <div className="space-y-2">
        {items.map((it, i) => (
          <div key={i} className="flex gap-2">
            <span className={`mt-2 ${color}`}>{accent === "emerald" ? "+" : "−"}</span>
            <input
              value={it}
              onChange={(e) => setItems(items.map((x, k) => (k === i ? e.target.value : x)))}
              className={inputCls}
            />
            <button
              onClick={() => setItems(items.filter((_, k) => k !== i))}
              className="text-slate-400 hover:text-red-500"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
        <button
          onClick={() => setItems([...items, ""])}
          className="inline-flex items-center gap-1 text-sm font-medium text-blue-600"
        >
          <Plus className="h-4 w-4" /> Adicionar {label.slice(0, -1)}
        </button>
      </div>
    </div>
  );
}
