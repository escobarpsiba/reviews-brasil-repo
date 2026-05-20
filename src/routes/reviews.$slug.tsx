import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Check, X, Star, AlertTriangle } from "lucide-react";
import { getReviewBySlug } from "@/lib/db";
import { Breadcrumb } from "@/components/site/Breadcrumb";
import { SidebarProductCard } from "@/components/site/SidebarProductCard";
import { FAQAccordion } from "@/components/site/FAQAccordion";
import { AuthorBox } from "@/components/site/AuthorBox";
import { CTAButton } from "@/components/site/CTAButton";

export const Route = createFileRoute("/reviews/$slug")({
  loader: async ({ params }) => {
    const data = await getReviewBySlug({ data: params.slug });
    if (!data) throw notFound();
    return { review: data };
  },
  head: ({ loaderData }) => {
    const review = loaderData?.review;
    return {
      meta: [
        { title: review ? `${review.title} — Reviews Blog` : "Review — Reviews Blog" },
        { name: "description", content: review?.excerpt ?? "" },
        { property: "og:type", content: "article" },
        { property: "og:title", content: review?.title ?? "Review" },
        { property: "og:description", content: review?.excerpt ?? "" },
        { property: "og:url", content: `/reviews/${review?.slug}` },
      ],
      links: [{ rel: "canonical", href: `/reviews/${review?.slug}` }],
    };
  },
  notFoundComponent: () => (
    <div className="container-prose py-24 text-center">
      <h1 className="font-serif text-4xl text-primary">Análise não encontrada</h1>
      <Link to="/reviews" className="mt-6 inline-block editorial-link text-cta font-semibold">
        Ver todas as análises
      </Link>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="container-prose py-24 text-center">
      <p className="text-muted-foreground">{error.message}</p>
    </div>
  ),
  component: ReviewPage,
});

const sections = [
  { id: "introduction", label: "Introdução" },
  { id: "ingredients", label: "Ingredientes" },
  { id: "pros-cons", label: "Prós e Contras" },
  { id: "who-its-for", label: "Para Quem É" },
  { id: "complaints", label: "Reclamações de Clientes" },
  { id: "verdict", label: "Veredito Final" },
  { id: "faq", label: "FAQ" },
];

function ReviewPage() {
  const { review } = Route.useLoaderData();
  const categoryName = (review.categories as { name?: string } | null)?.name ?? "";
  const categorySlug = (review.categories as { slug?: string } | null)?.slug ?? "";
  const authorData = review.authors as {
    name?: string;
    photo_url?: string;
    expertise?: string;
    bio?: string;
    twitter_handle?: string;
    linkedin_handle?: string;
  } | null;
  const pros = (review.review_pros ?? []).sort(
    (a: { sort_order: number }, b: { sort_order: number }) => a.sort_order - b.sort_order,
  );
  const cons = (review.review_cons ?? []).sort(
    (a: { sort_order: number }, b: { sort_order: number }) => a.sort_order - b.sort_order,
  );
  const faqs = (review.review_faqs ?? []).sort(
    (a: { sort_order: number }, b: { sort_order: number }) => a.sort_order - b.sort_order,
  );

  const formatDate = (d: string) => {
    if (!d) return "";
    return new Date(d).toLocaleDateString("pt-BR", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <article>
      <header className="container-prose pt-10 pb-12 max-w-4xl">
        <Breadcrumb
          items={[
            { label: "Início", to: "/" },
            { label: "Análises", to: "/reviews" },
            { label: categoryName },
          ]}
        />
        <p className="mt-6 text-xs uppercase tracking-[0.22em] text-cta font-semibold">
          {categoryName}
        </p>
        <h1 className="mt-3 font-serif text-4xl md:text-6xl font-semibold text-primary leading-[1.05]">
          {review.title}
        </h1>
        <p className="mt-6 text-xl text-muted-foreground leading-relaxed">{review.excerpt}</p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          {authorData?.name && (
            <span>
              Por <span className="font-semibold text-foreground">{authorData.name}</span>
            </span>
          )}
          {review.published_at && <span>Publicado em {formatDate(review.published_at)}</span>}
          {review.rating && (
            <span className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${i < Math.round(review.rating) ? "fill-cta text-cta" : "text-border"}`}
                />
              ))}
              <span className="ml-1 font-semibold text-foreground">
                {Number(review.rating).toFixed(1)} / 5
              </span>
            </span>
          )}
        </div>
      </header>

      {review.featured_image_url && (
        <div className="container-prose">
          <img
            src={review.featured_image_url}
            alt={review.title}
            className="w-full aspect-[16/9] object-cover rounded-xl"
          />
          <p className="mt-3 text-xs text-muted-foreground italic">
            Produto fotografado em nosso estúdio editorial.
          </p>
        </div>
      )}

      <div className="container-prose mt-10">
        <div className="rounded-lg border border-border bg-muted/40 px-5 py-4 flex items-start gap-3 text-sm">
          <AlertTriangle className="h-5 w-5 text-cta shrink-0 mt-0.5" />
          <p className="text-foreground/80">
            <strong className="text-foreground">Divulgação de afiliados:</strong> Esta análise contém
            links de afiliados. Podemos ganhar uma comissão quando você compra através deles — sem custo para você.
            Nossa equipe editorial decide sobre cada produto, todas as vezes.
          </p>
        </div>
      </div>

      <div className="container-prose mt-12 grid lg:grid-cols-12 gap-12 pb-20">
        <div className="lg:col-span-8">
          <Section id="quick-verdict" title="Veredito Rápido">
            <p>{review.excerpt || "Nenhum resumo disponível."}</p>
          </Section>

          {review.content && (
            <Section id="full-review" title="Análise Completa">
              <div
                className="prose prose-neutral max-w-none"
                dangerouslySetInnerHTML={{ __html: review.content }}
              />
            </Section>
          )}

          {(pros.length > 0 || cons.length > 0) && (
            <Section id="pros-cons" title="Prós e Contras">
              <div className="grid md:grid-cols-2 gap-5 not-prose my-8">
                {pros.length > 0 && (
                  <div className="rounded-xl border border-cta/30 bg-cta/5 p-6">
                    <h4 className="font-serif text-lg text-primary flex items-center gap-2">
                      <Check className="h-5 w-5 text-cta" /> Prós
                    </h4>
                    <ul className="mt-4 space-y-2 text-sm">
                      {pros.map((p: { text: string }, i: number) => (
                        <li key={i} className="flex gap-2">
                          <Check className="h-4 w-4 text-cta mt-0.5 shrink-0" />
                          <span>{p.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {cons.length > 0 && (
                  <div className="rounded-xl border border-border bg-muted/40 p-6">
                    <h4 className="font-serif text-lg text-primary flex items-center gap-2">
                      <X className="h-5 w-5 text-destructive" /> Contras
                    </h4>
                    <ul className="mt-4 space-y-2 text-sm">
                      {cons.map((c: { text: string }, i: number) => (
                        <li key={i} className="flex gap-2">
                          <X className="h-4 w-4 text-destructive mt-0.5 shrink-0" />
                          <span>{c.text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </Section>
          )}

          {review.rating && (
            <Section id="verdict" title="Veredito Final">
              <div className="my-8 rounded-xl bg-primary text-primary-foreground p-8">
                <p className="text-xs uppercase tracking-[0.22em] opacity-70">Nota do editor</p>
                <p className="mt-2 font-serif text-6xl font-semibold">
                  {Number(review.rating).toFixed(1)}
                  <span className="text-2xl opacity-60">/5</span>
                </p>
                <p className="mt-3 text-sm opacity-80 max-w-md">
                  {review.excerpt
                    ? `${review.excerpt.substring(0, 150)}...`
                    : "Revisado por nossa equipe editorial."}
                </p>
              </div>
            </Section>
          )}

          {faqs.length > 0 && (
            <Section id="faq" title="Perguntas Frequentes">
              <FAQAccordion
                items={faqs.map((f: { question: string; answer: string }) => ({
                  q: f.question,
                  a: f.answer,
                }))}
              />
            </Section>
          )}

          <div className="mt-12 rounded-lg border border-border bg-muted/40 px-5 py-4 text-xs text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Aviso médico:</strong> O conteúdo do Reviews
            Brasil é apenas para fins informativos e não se destina a ser aconselhamento médico. Consulte um
            profissional de saúde licenciado antes de iniciar qualquer suplemento, especialmente se você toma
            medicamentos prescritos ou tem uma condição diagnosticada.
          </div>

          {authorData?.name && (
            <AuthorBox
              author={authorData.name}
              role={authorData.expertise || "Editor"}
              bio={authorData.bio || ""}
            />
          )}
        </div>

        <div className="lg:col-span-4">
          <div className="sticky top-24 space-y-6">
            {review.product_name && (
              <SidebarProductCard
                name={review.product_name}
                image={review.featured_image_url || ""}
                rating={Number(review.rating) || 0}
                verdict={review.excerpt || ""}
                highlights={[
                  ...(review.price ? [{ label: "Price", value: `$${review.price}` }] : []),
                  ...(review.affiliate_link ? [{ label: "Link", value: "Affiliate" }] : []),
                ]}
              />
            )}
            <div className="rounded-xl border border-border p-5 bg-card">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Veredito rápido
              </p>
              <p className="mt-2 font-serif text-lg text-primary leading-snug">
                {review.excerpt
                  ? review.excerpt.substring(0, 120) + "..."
                  : "Leia a análise completa acima."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 mb-14">
      <h2 className="font-serif text-3xl md:text-4xl font-semibold text-primary leading-tight">
        {title}
      </h2>
      <div className="prose prose-neutral mt-5 max-w-none text-base leading-[1.75] text-foreground/85 [&>p]:mb-4">
        {children}
      </div>
    </section>
  );
}
