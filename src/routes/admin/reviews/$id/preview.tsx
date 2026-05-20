import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Star, ShieldCheck } from "lucide-react";
import { getReviewById } from "@/lib/db";

export const Route = createFileRoute("/admin/reviews/$id/preview")({
  head: () => ({ meta: [{ title: "Preview — Admin" }, { name: "robots", content: "noindex" }] }),
  loader: async ({ params }) => {
    const review = await getReviewById({ data: params.id });
    if (!review) throw notFound();
    return { review };
  },
  component: PreviewReview,
  notFoundComponent: () => <div className="p-8 text-slate-500">Review not found.</div>,
  errorComponent: ({ error }) => <div className="p-8 text-red-600">{error.message}</div>,
});

function PreviewReview() {
  const { review } = Route.useLoaderData();
  const categoryName = (review.categories as { name?: string } | null)?.name ?? "";
  const authorName = (review.authors as { name?: string } | null)?.name ?? "";

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="sticky top-0 z-30 bg-[#0b1a36] text-white px-4 md:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3 text-sm">
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
          <span className="font-medium">Preview Mode</span>
          <span className="text-slate-400 hidden sm:inline">
            This is how the review will look on the live site.
          </span>
        </div>
        <Link
          to="/admin/reviews/$id"
          params={{ id: review.id }}
          className="inline-flex items-center gap-2 rounded-md bg-white/10 hover:bg-white/20 px-3 py-1.5 text-sm font-medium"
        >
          <ArrowLeft className="h-4 w-4" /> Back to edit
        </Link>
      </div>

      <article className="max-w-3xl mx-auto px-5 py-12 bg-white">
        <p className="text-xs uppercase tracking-[0.22em] text-blue-600 font-semibold">
          {categoryName}
        </p>
        <h1 className="mt-3 font-serif text-4xl md:text-5xl font-semibold text-slate-900 leading-tight">
          {review.title}
        </h1>
        <div className="mt-5 flex items-center gap-4 text-sm text-slate-600">
          {authorName && (
            <span>
              By <strong>{authorName}</strong>
            </span>
          )}
          {review.updated_at && (
            <>
              <span>·</span>
              <span>Updated {new Date(review.updated_at).toLocaleDateString()}</span>
            </>
          )}
          {review.rating && (
            <>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                {review.rating} / 5
              </span>
            </>
          )}
        </div>
        {review.featured_image_url && (
          <img
            src={review.featured_image_url}
            alt=""
            className="mt-8 w-full aspect-[16/9] object-cover rounded-xl"
          />
        )}
        <div className="prose prose-slate max-w-none mt-10 text-slate-700 leading-relaxed">
          <h2 className="font-serif text-2xl text-slate-900">Quick Verdict</h2>
          <p>{review.excerpt || "No excerpt provided."}</p>
          {review.product_name && (
            <>
              <h2 className="font-serif text-2xl text-slate-900 mt-8">Product</h2>
              <p>{review.product_name} is reviewed in detail below.</p>
            </>
          )}
        </div>
      </article>
    </div>
  );
}
