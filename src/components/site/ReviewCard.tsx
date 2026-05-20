import { Link } from "@tanstack/react-router";

type ReviewData = {
  slug: string;
  title: string;
  excerpt?: string;
  featured_image_url?: string;
  image?: string;
  categories?: { name: string; slug: string };
  category?: string;
  categorySlug?: string;
  authors?: { name: string };
  author?: string;
  date?: string;
  published_at?: string;
  readTime?: string;
  rating?: number;
};

function getCategoryName(r: ReviewData) {
  if (r.categories?.name) return r.categories.name;
  if (r.category) return r.category;
  return "";
}

function getAuthorName(r: ReviewData) {
  if (r.authors?.name) return r.authors.name;
  if (r.author) return r.author;
  return "";
}

function getImage(r: ReviewData) {
  return r.featured_image_url || r.image || "";
}

function getDate(r: ReviewData) {
  if (r.date) return r.date;
  if (r.published_at) return new Date(r.published_at).toLocaleDateString("pt-BR", { month: "short", day: "numeric", year: "numeric" });
  return "";
}

export function ReviewCard({ review, featured = false }: { review: ReviewData; featured?: boolean }) {
  return (
    <article className={`group fade-up ${featured ? "md:col-span-2" : ""}`}>
      <Link to="/reviews/$slug" params={{ slug: review.slug }} className="block">
        <div className="overflow-hidden rounded-lg bg-muted">
          <img
            src={getImage(review)}
            alt={review.title}
            loading="lazy"
            className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${featured ? "aspect-[16/10]" : "aspect-[4/3]"}`}
          />
        </div>
        <div className="pt-5">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            <span className="text-cta font-semibold">{getCategoryName(review)}</span>
            <span className="h-px w-6 bg-border" />
            <span>{review.readTime || "Análise"}</span>
          </div>
          <h3 className={`mt-3 font-serif font-semibold text-primary group-hover:text-cta transition-colors ${featured ? "text-3xl md:text-4xl" : "text-xl md:text-2xl"} leading-tight`}>
            {review.title}
          </h3>
          <p className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed line-clamp-2">
            {review.excerpt}
          </p>
          <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
            <span className="font-medium text-foreground">{getAuthorName(review)}</span>
            <span>·</span>
            <span>{getDate(review)}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
