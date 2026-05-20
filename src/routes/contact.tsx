import { createFileRoute } from "@tanstack/react-router";
import { Mail, Newspaper, MessageSquare } from "lucide-react";
import { Breadcrumb } from "@/components/site/Breadcrumb";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contato — Reviews Brasil" },
      { name: "description", content: "Entre em contato com a equipe editorial do Reviews Brasil." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <section className="container-prose py-16 max-w-5xl">
      <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Contato" }]} />
      <p className="mt-6 text-xs uppercase tracking-[0.22em] text-cta font-semibold">Entre em contato</p>
      <h1 className="mt-3 font-serif text-5xl md:text-6xl font-semibold text-primary leading-[1.05]">Contate nossos editores</h1>
      <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
        Dicas, correções, parcerias ou perguntas gerais — lemos tudo o que chega em nossa caixa de entrada.
      </p>

      <div className="mt-14 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          {[
            { i: Newspaper, t: "Dicas editoriais", e: "editorial@reviewsblog.example", d: "Sugira um produto para analisar ou compartilhe uma dica." },
            { i: Mail, t: "Imprensa e parcerias", e: "press@reviewsblog.example", d: "Consultas da imprensa e parcerias com marcas." },
            { i: MessageSquare, t: "Perguntas gerais", e: "hello@reviewsblog.example", d: "Qualquer outra coisa, envie para nós." },
          ].map(({ i: Icon, t, e, d }) => (
            <div key={t} className="rounded-xl border border-border p-6">
              <div className="flex items-center gap-3">
                <Icon className="h-5 w-5 text-cta" />
                <h3 className="font-serif text-lg text-primary">{t}</h3>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              <a href={`mailto:${e}`} className="mt-3 inline-block text-sm font-semibold text-primary editorial-link">{e}</a>
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="lg:col-span-7 rounded-xl border border-border bg-card p-8 space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Seu nome" placeholder="Maria Silva" />
            <Field label="E-mail" type="email" placeholder="maria@dominio.com" />
          </div>
          <Field label="Assunto" placeholder="Sobre o que é isso?" />
          <div>
            <label className="text-xs uppercase tracking-[0.14em] text-muted-foreground">Mensagem</label>
            <textarea
              rows={6}
              className="mt-2 w-full rounded-md border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition"
              placeholder="Conte-nos um pouco mais…"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-semibold hover:opacity-90 transition"
          >
            Enviar mensagem
          </button>
        </form>
      </div>
    </section>
  );
}

function Field({ label, type = "text", placeholder }: { label: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-[0.14em] text-muted-foreground">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full rounded-md border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition"
      />
    </div>
  );
}
