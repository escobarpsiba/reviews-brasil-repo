import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getCategoryBySlug, getPublishedReviews } from "@/lib/db";
import { ReviewCard } from "@/components/site/ReviewCard";
import { Breadcrumb } from "@/components/site/Breadcrumb";

export const Route = createFileRoute("/category/$slug")({
  loader: async ({ params }) => {
    const [cat, allReviews] = await Promise.all([
      getCategoryBySlug({ data: params.slug }),
      getPublishedReviews(),
    ]);
    if (!cat) throw notFound();
    const catReviews = allReviews.filter(
      (r: { categories?: { slug: string } }) => r.categories?.slug === params.slug,
    );
    return { category: cat, reviews: catReviews };
  },
  head: ({ loaderData }) => {
    const cat = loaderData?.category;
    return {
      meta: [
        { title: cat ? `${cat.name} — Reviews Brasil` : "Categoria — Reviews Brasil" },
        { name: "description", content: cat?.description ?? "" },
        { property: "og:url", content: `/category/${cat?.slug}` },
      ],
      links: [{ rel: "canonical", href: `/category/${cat?.slug}` }],
    };
  },
  notFoundComponent: () => (
    <div className="container-prose py-24 text-center">
      <h1 className="font-serif text-4xl text-primary">Categoria não encontrada</h1>
      <Link to="/reviews" className="mt-6 inline-block editorial-link text-cta font-semibold">
        Ver todas as análises
      </Link>
    </div>
  ),
  errorComponent: ({ error }) => (
    <div className="container-prose py-24 text-center text-muted-foreground">{error.message}</div>
  ),
  component: CategoryPage,
});

function CategoryPage() {
  const { category, reviews: catReviews } = Route.useLoaderData();
  return (
    <>
      <section className="container-prose pt-12 pb-14">
        <Breadcrumb
          items={[
            { label: "Início", to: "/" },
            { label: "Categorias", to: "/" },
            { label: category.name },
          ]}
        />
        <div className="mt-6 max-w-3xl">
          <h1 className="font-serif text-5xl md:text-6xl font-semibold text-primary leading-tight">
            {category.name}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{category.description}</p>
          <p className="mt-2 text-sm text-muted-foreground">
            {catReviews.length} análise{catReviews.length !== 1 ? "s" : ""}
          </p>
        </div>
      </section>

      <section className="container-prose pb-20">
        {catReviews.length === 0 ? (
          <p className="text-muted-foreground py-12">Nenhuma análise nesta categoria ainda.</p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-10">
            {catReviews.map((r: { slug: string }) => (
              <ReviewCard key={r.slug} review={r} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
