import { Star } from "lucide-react";
import { CTAButton } from "./CTAButton";

export function SidebarProductCard({
  name,
  image,
  rating,
  verdict,
  highlights,
}: {
  name: string;
  image: string;
  rating: number;
  verdict: string;
  highlights: { label: string; value: string }[];
}) {
  return (
    <aside className="rounded-xl border border-border bg-card overflow-hidden">
      <div className="bg-muted aspect-square">
        <img src={image} alt={name} loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="p-6">
        <p className="text-[11px] uppercase tracking-[0.18em] text-cta font-semibold">Escolha do Editor</p>
        <h3 className="mt-1 font-serif text-xl text-primary">{name}</h3>

        <div className="mt-3 flex items-center gap-2">
          <div className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={`h-4 w-4 ${i < Math.round(rating) ? "fill-cta text-cta" : "text-border"}`} />
            ))}
          </div>
          <span className="text-sm font-semibold text-primary">{rating.toFixed(1)}</span>
          <span className="text-xs text-muted-foreground">/ 5</span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-foreground/80">{verdict}</p>

        <dl className="mt-5 divide-y divide-border border-y border-border">
          {highlights.map((h) => (
            <div key={h.label} className="flex items-center justify-between py-2.5 text-sm">
              <dt className="text-muted-foreground">{h.label}</dt>
              <dd className="font-medium text-foreground">{h.value}</dd>
            </div>
          ))}
        </dl>

        <CTAButton variant="cta" className="mt-6 w-full justify-center" arrow>
          Ver Preço Atual
        </CTAButton>
        <p className="mt-3 text-[11px] text-muted-foreground text-center">
          Pode conter links de afiliados. Podemos ganhar uma comissão.
        </p>
      </div>
    </aside>
  );
}
