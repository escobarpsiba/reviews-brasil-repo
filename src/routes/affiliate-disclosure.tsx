import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/affiliate-disclosure")({
  head: () => ({
    meta: [{ title: "Divulgação de Afiliados — Reviews Brasil" }, { name: "description", content: "Como o Reviews Brasil usa links de afiliados e como os mantemos longe de nossa cobertura editorial." }],
    links: [{ rel: "canonical", href: "/affiliate-disclosure" }],
  }),
  component: () => (
    <LegalPage
      eyebrow="Divulgação"
      title="Divulgação de Afiliados"
      breadcrumbLabel="Divulgação de Afiliados"
      updated="1 de maio de 2026"
      intro="O Reviews Brasil usa links de afiliados para financiar nosso trabalho editorial. Esta página explica exatamente o que isso significa e a barreira que mantemos entre nosso modelo de negócios e nossas análises."
      sections={[
        { h: "O que é um link de afiliado?", p: "Quando você clica em certos links neste site e completa uma compra, podemos ganhar uma pequena comissão do varejista. O preço que você paga não muda, e não coletamos ou compartilhamos suas informações pessoais através desses links." },
        { h: "Como usamos a receita de afiliados", p: "A receita de afiliados ajuda a pagar nossos editores, verificadores de fatos, consultores clínicos e os produtos que compramos no varejo para analisar. É uma das várias fontes de receita que nos permitem permanecer independentes da influência de anunciantes." },
        { h: "Nossa barreira", p: "Decisões editoriais — incluindo o que cobrir, como avaliar um produto e o que recomendar — são tomadas inteiramente pela equipe editorial e mantidas separadas de quaisquer relações comerciais. A disponibilidade de afiliado de um produto não tem influência sobre sua pontuação." },
        { h: "Conformidade com a FTC", p: "O Reviews Brasil cumpre as Diretrizes de Endosso da FTC. As relações de afiliados são divulgadas de forma proeminente no topo de qualquer artigo que contenha links de afiliados e novamente onde quer que tais links apareçam." },
      ]}
    />
  ),
});
