import { createFileRoute } from "@tanstack/react-router";
import { getPublishedReviews, getCategories } from "@/lib/db";
import { ReviewCard } from "@/components/site/ReviewCard";
import { SearchBar } from "@/components/site/SearchBar";
import { Breadcrumb } from "@/components/site/Breadcrumb";

export const Route = createFileRoute("/reviews")({
  loader: async () => {
    const [reviews, categories] = await Promise.all([
      getPublishedReviews(),
      getCategories(),
    ]);
    return { reviews, categories };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: "Todas as Análises — Reviews Brasil" },
      { name: "description", content: "Veja todas as análises de produtos da equipe editorial do Reviews Brasil." },
    ],
    links: [{ rel: "canonical", href: "/reviews" }],
  }),
  component: ReviewsIndex,
});

function ReviewsIndex() {
  const { reviews, categories } = Route.useLoaderData();
  return (
    <>
      <section className="container-prose pt-12 pb-10">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Análises" }]} />
        <div className="mt-6 max-w-3xl">
          <h1 className="font-serif text-5xl md:text-6xl font-semibold text-primary leading-tight">Todas as análises</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Reportagens independentes sobre os produtos que nossos editores testam, classificados e revisitados.
          </p>
        </div>
      </section>

      <section className="container-prose pb-20">
        <div className="grid lg:grid-cols-12 gap-12">
          <aside className="lg:col-span-3 space-y-8">
            <div>
              <SearchBar />
            </div>
            <div>
              <h3 className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Categorias</h3>
              <ul className="mt-4 space-y-1">
                <li>
                  <button className="w-full text-left px-3 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium">
                    Todas as categorias
                  </button>
                </li>
                {categories.map((c) => (
                  <li key={c.slug}>
                    <button className="w-full text-left px-3 py-2 rounded-md hover:bg-muted text-sm text-foreground/80">
                      {c.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-border p-5 bg-muted/40">
              <p className="text-xs uppercase tracking-[0.18em] text-cta font-semibold">Nota do editor</p>
              <p className="mt-2 text-sm text-foreground/80 leading-relaxed">
                Atualizado toda terça-feira. Análises com mais de 12 meses são retestadas ou aposentadas.
              </p>
            </div>
          </aside>

          <div className="lg:col-span-9">
            {reviews.length === 0 ? (
              <p className="text-muted-foreground py-12 text-center">Nenhuma análise publicada ainda.</p>
            ) : (
              <div className="grid sm:grid-cols-2 gap-10">
                {reviews.map((r) => <ReviewCard key={r.slug} review={r} />)}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
