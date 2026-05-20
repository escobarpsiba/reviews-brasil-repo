export function NewsletterSection() {
  return (
    <section className="container-prose my-24">
      <div className="rounded-2xl bg-primary text-primary-foreground px-6 py-14 md:px-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,white,transparent_60%)]" />
        <div className="relative max-w-2xl">
          <p className="text-xs uppercase tracking-[0.22em] opacity-70">O Resumo</p>
          <h2 className="mt-3 font-serif text-3xl md:text-5xl font-semibold leading-tight">
            Um e-mail. Todo domingo. As análises que valem seu tempo.
          </h2>
          <p className="mt-4 text-base opacity-80 max-w-lg">
            Junte-se a mais de 48.000 leitores que recebem nossas análises independentes de produtos, escolhas dos editores e as coisas que paramos de recomendar discretamente.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md"
          >
            <input
              type="email"
              required
              placeholder="voce@dominio.com"
              className="flex-1 rounded-full bg-white/10 border border-white/20 px-5 py-3 text-sm text-primary-foreground placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/40"
            />
            <button
              type="submit"
              className="rounded-full bg-cta text-cta-foreground px-6 py-3 text-sm font-semibold hover:opacity-90 transition"
            >
              Assinar
            </button>
          </form>
          <p className="mt-3 text-xs opacity-60">Sem spam. Cancele a qualquer momento.</p>
        </div>
      </div>
    </section>
  );
}
