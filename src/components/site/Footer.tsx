import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-primary text-primary-foreground">
      <div className="container-prose py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2 max-w-sm">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-2xl font-semibold">Reviews</span>
            <span className="text-[10px] uppercase tracking-[0.22em] opacity-70">Brasil</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed opacity-80">
            Análises independentes e reportagens editoriais para decisões de compra mais inteligentes.
            Testamos o que recomendamos e divulgamos como ganhamos dinheiro.
          </p>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.18em] opacity-70">Seções</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/reviews" className="hover:underline">Todas as Análises</Link></li>
            <li><Link to="/category/supplements" className="hover:underline">Suplementos</Link></li>
            <li><Link to="/category/mens-health" className="hover:underline">Saúde Masculina</Link></li>
            <li><Link to="/category/wellness" className="hover:underline">Bem-estar</Link></li>
            <li><Link to="/category/technology" className="hover:underline">Tecnologia</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.18em] opacity-70">Empresa</h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/about" className="hover:underline">Sobre Nós</Link></li>
            <li><Link to="/editorial-policy" className="hover:underline">Política Editorial</Link></li>
            <li><Link to="/affiliate-disclosure" className="hover:underline">Divulgação de Afiliados</Link></li>
            <li><Link to="/medical-disclaimer" className="hover:underline">Aviso Médico</Link></li>
            <li><Link to="/privacy-policy" className="hover:underline">Política de Privacidade</Link></li>
            <li><Link to="/terms-of-use" className="hover:underline">Termos de Uso</Link></li>
            <li><Link to="/contact" className="hover:underline">Contato</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-prose py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs opacity-70">
          <p>
            © {new Date().getFullYear()} Reviews Brasil. Alguns links em nossas análises são links de afiliados. Podemos ganhar uma comissão sem custo para você.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:opacity-100">Twitter</a>
            <a href="#" className="hover:opacity-100">Instagram</a>
            <a href="#" className="hover:opacity-100">YouTube</a>
            <a href="#" className="hover:opacity-100">RSS</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
