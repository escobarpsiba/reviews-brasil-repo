import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export function FAQAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-6 py-5 text-left"
            >
              <span className="font-serif text-lg md:text-xl text-primary">{it.q}</span>
              {isOpen ? <Minus className="h-5 w-5 text-cta shrink-0" /> : <Plus className="h-5 w-5 text-muted-foreground shrink-0" />}
            </button>
            {isOpen && (
              <p className="pb-6 -mt-2 text-base leading-relaxed text-muted-foreground max-w-3xl">{it.a}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
