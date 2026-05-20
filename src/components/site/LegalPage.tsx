import { Breadcrumb } from "@/components/site/Breadcrumb";

type Section = { h: string; p: string | string[] };

export function LegalPage({
  eyebrow,
  title,
  intro,
  sections,
  updated,
  breadcrumbLabel,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: Section[];
  updated: string;
  breadcrumbLabel: string;
}) {
  return (
    <article className="container-prose py-16 max-w-3xl">
      <Breadcrumb items={[{ label: "Início", to: "/" }, { label: breadcrumbLabel }]} />
      <p className="mt-6 text-xs uppercase tracking-[0.22em] text-cta font-semibold">{eyebrow}</p>
      <h1 className="mt-3 font-serif text-5xl md:text-6xl font-semibold text-primary leading-[1.05]">{title}</h1>
      <p className="mt-2 text-xs text-muted-foreground">Última atualização: {updated}</p>
      <p className="mt-8 text-xl text-foreground/80 leading-relaxed">{intro}</p>

      <div className="mt-12 space-y-10">
        {sections.map((s) => (
          <section key={s.h}>
            <h2 className="font-serif text-2xl md:text-3xl text-primary">{s.h}</h2>
            {Array.isArray(s.p) ? (
              s.p.map((para, i) => (
                <p key={i} className="mt-4 text-base leading-[1.8] text-foreground/80">{para}</p>
              ))
            ) : (
              <p className="mt-4 text-base leading-[1.8] text-foreground/80">{s.p}</p>
            )}
          </section>
        ))}
      </div>
    </article>
  );
}
