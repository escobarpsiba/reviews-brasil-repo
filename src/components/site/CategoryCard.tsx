import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export function CategoryCard({
  slug,
  name,
  description,
  image,
}: {
  slug: string;
  name: string;
  description: string;
  image: string;
}) {
  return (
    <Link
      to="/category/$slug"
      params={{ slug }}
      className="group relative overflow-hidden rounded-lg border border-border bg-card transition hover:border-primary/30 hover:shadow-sm"
    >
      <div className="aspect-[5/3] overflow-hidden bg-muted">
        <img src={image} alt={name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      </div>
      <div className="p-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-serif text-lg font-semibold text-primary">{name}</h3>
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{description}</p>
        </div>
        <ArrowUpRight className="h-5 w-5 mt-1 text-muted-foreground transition group-hover:text-cta group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
