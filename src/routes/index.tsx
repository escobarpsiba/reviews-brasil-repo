import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, BookOpen, Microscope, FileCheck } from "lucide-react";
import heroImg from "@/assets/hero-editorial.jpg";
import { getPublishedReviews, getCategories } from "@/lib/db";
import { ReviewCard } from "@/components/site/ReviewCard";
import { CategoryCard } from "@/components/site/CategoryCard";
import { CTAButton } from "@/components/site/CTAButton";
import { NewsletterSection } from "@/components/site/NewsletterSection";

export const Route = createFileRoute("/")({
  loader: async () => {
    const [reviews, categories] = await Promise.all([getPublishedReviews(), getCategories()]);
    return { reviews: reviews ?? [], categories: categories ?? [] };
  },
  head: () => ({
    meta: [
      { title: "Reviews Brasil — Análises Independentes para Decisões de Compra Mais Inteligentes" },
      {
        name: "description",
        content:
          "Análises aprofundadas e imparciais de suplementos, bem-estar, tecnologia e produtos de estilo de vida — testados e avaliados por nossa equipe editorial.",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  const { reviews, categories } = Route.useLoaderData();
  const featured = reviews[0];
  const rest = reviews.slice(1, 5);

  return (
    <>
      {/* Hero */}
      <section className="container-prose pt-12 md:pt-20 pb-16">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6 fade-up">
            <p className="text-xs uppercase tracking-[0.22em] text-cta font-semibold">
              Reviews Brasil · Fundado 2026
            </p>
            <h1 className="mt-5 font-serif text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.02] tracking-tight text-primary">
              Análises independentes para decisões de compra <em className="italic text-cta">mais inteligentes</em>.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
              Testamos suplementos, equipamentos de saúde e tecnologia do dia a dia que prometem mudar
              sua vida — e publicamos os resultados honestos. Sem pagamentos por menção. Sem atalhos
              editoriais.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <CTAButton variant="primary" to="/reviews" arrow>
                Ver Últimas Análises
              </CTAButton>
              <Link to="/about" className="text-sm font-semibold text-primary editorial-link">
                Nossos padrões editoriais
              </Link>
            </div>

            <dl className="mt-12 grid grid-cols-3 gap-6 max-w-md">
              {[
                { icon: ShieldCheck, t: "Testado rigorosamente" },
                { icon: Microscope, t: "Análises imparciais" },
                { icon: FileCheck, t: "Transparente" },
              ].map((s) => (
                <div key={s.t}>
                  <s.icon className="h-5 w-5 text-cta" />
                  <dt className="mt-2 font-serif text-lg leading-snug text-primary">{s.t}</dt>
                </div>
              ))}
            </dl>
          </div>

          <div className="lg:col-span-6 fade-up">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-cta/10 via-transparent to-primary/10 rounded-2xl blur-2xl" />
              <img
                src={heroImg}
                alt="Composição editorial de produtos premium de bem-estar e tecnologia"
                width={1600}
                height={1024}
                className="relative w-full rounded-xl shadow-xl shadow-primary/10 object-cover aspect-[5/4]"
              />
              <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-xl shadow-lg px-5 py-4 max-w-xs">
                <p className="text-[11px] uppercase tracking-[0.18em] text-cta font-semibold">
                  Nesta edição
                </p>
                <p className="mt-1 font-serif text-base text-primary leading-snug">
                  Os suplementos que valem seu dinheiro em 2026
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest reviews */}
      <section className="container-prose py-20 border-t border-border">
        <div className="flex items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Últimas</p>
            <h2 className="mt-2 font-serif text-4xl md:text-5xl font-semibold text-primary">
              Últimas análises
            </h2>
          </div>
          <Link
            to="/reviews"
            className="hidden md:flex items-center gap-1 text-sm font-semibold text-primary editorial-link"
          >
            Ver todas <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          <ReviewCard review={featured} featured />
          {rest.map((r) => (
            <ReviewCard key={r.slug} review={r} />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="bg-muted/40 border-y border-border py-20">
        <div className="container-prose">
          <div className="max-w-2xl mb-12">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Seções</p>
            <h2 className="mt-2 font-serif text-4xl md:text-5xl font-semibold text-primary">
              Navegue por categoria
            </h2>
            <p className="mt-4 text-muted-foreground">
              De mergulhos profundos em suplementos a comparações de tecnologia, nossas editorias cobrem os produtos que as pessoas realmente compram.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map(
              (c: {
                slug: string;
                name: string;
                description: string | null;
                image_url: string | null;
              }) => (
                <CategoryCard
                  key={c.slug}
                  slug={c.slug}
                  name={c.name}
                  description={c.description ?? ""}
                  image={c.image_url ?? ""}
                />
              ),
            )}
          </div>
        </div>
      </section>

      {/* Why trust */}
      <section className="container-prose py-24">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs uppercase tracking-[0.22em] text-cta font-semibold">
              Por que o Reviews Brasil
            </p>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl font-semibold text-primary leading-tight">
              Análises em que você pode confiar.
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              Nossos editores e consultores clínicos mantêm cada produto ao mesmo padrão: testes reais, pesquisa real e divulgação completa de como ganhamos dinheiro.
            </p>
          </div>
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-px bg-border rounded-xl overflow-hidden border border-border">
            {[
              {
                i: ShieldCheck,
                t: "Análises independentes",
                d: "Compramos produtos no varejo e não aceitamos pagamento por cobertura.",
              },
              {
                i: BookOpen,
                t: "Padrões editoriais",
                d: "Cada análise é verificada e revisada por um editor sênior.",
              },
              {
                i: Microscope,
                t: "Pesquisa especializada",
                d: "Médicos, nutricionistas e engenheiros consultam sobre os produtos que testamos.",
              },
              {
                i: FileCheck,
                t: "Transparência de afiliados",
                d: "Divulgamos cada relação — e nunca deixamos que ela influencie o veredito.",
              },
            ].map(({ i: Icon, t, d }) => (
              <div key={t} className="bg-background p-8">
                <Icon className="h-7 w-7 text-cta" />
                <h3 className="mt-5 font-serif text-xl text-primary">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
