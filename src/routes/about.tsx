import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, BookOpen, Microscope, FileCheck } from "lucide-react";
import { Breadcrumb } from "@/components/site/Breadcrumb";
import { NewsletterSection } from "@/components/site/NewsletterSection";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Sobre Nós — Reviews Brasil" },
      { name: "description", content: "Reviews Brasil é uma publicação editorial independente que cobre os produtos que afetam sua saúde, sua casa e seu bolso." },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="container-prose pt-16 pb-20 max-w-4xl">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Sobre" }]} />
        <p className="mt-6 text-xs uppercase tracking-[0.22em] text-cta font-semibold">Sobre o Reviews Brasil</p>
        <h1 className="mt-3 font-serif text-5xl md:text-7xl font-semibold text-primary leading-[1.02]">
          Feito para leitores que se recusam a ser vendidos.
        </h1>
        <p className="mt-8 text-xl text-foreground/80 leading-relaxed max-w-3xl">
          O Reviews Brasil é uma publicação editorial independente baseada nos Estados Unidos. Nossos escritores,
          editores e consultores clínicos testam os produtos que afetam sua saúde, sua casa e seu
          bolso — e publicam análises que você pode realmente usar para tomar uma decisão.
        </p>
      </section>

      <section className="container-prose pb-20 grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="font-serif text-3xl text-primary">Nossa missão</h2>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            A maioria das coberturas de produtos na internet é escrita por pessoas que nunca abriram a caixa.
            Fundamos o Reviews Brasil porque os consumidores merecem mais. Nosso mandato editorial é simples:
            compre o produto, use o produto, faça a pesquisa — e diga a verdade.
          </p>
        </div>
        <div>
          <h2 className="font-serif text-3xl text-primary">Como trabalhamos</h2>
          <p className="mt-4 text-foreground/80 leading-relaxed">
            Compramos os produtos que analisamos no varejo. Não aceitamos pagamento, presentes ou vantagens das
            marcas que cobrimos. Quando links de afiliados existem, eles são divulgados de forma proeminente e nunca
            influenciam o veredito. Editores sêniores revisam cada peça antes da publicação.
          </p>
        </div>
      </section>

      <section className="bg-muted/40 border-y border-border py-20">
        <div className="container-prose max-w-5xl">
          <h2 className="font-serif text-4xl text-primary">Os padrões aos quais nos submetemos</h2>
          <div className="mt-10 grid sm:grid-cols-2 gap-px bg-border rounded-xl overflow-hidden border border-border">
            {[
              { i: ShieldCheck, t: "Independência", d: "Sem pagamentos por menção. Sem análises patrocinadas. Nunca." },
              { i: BookOpen, t: "Verificação de fatos", d: "Cada afirmação é originada, verificada e revisada por um editor sênior." },
              { i: Microscope, t: "Contribuição especializada", d: "Médicos, nutricionistas e engenheiros consultam sobre coberturas técnicas." },
              { i: FileCheck, t: "Divulgação completa", d: "Relações de afiliados são divulgadas em cada página em que aparecem." },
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
