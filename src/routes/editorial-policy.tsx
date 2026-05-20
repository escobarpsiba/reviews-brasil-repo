import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/editorial-policy")({
  head: () => ({
    meta: [{ title: "Política Editorial — Reviews Brasil" }, { name: "description", content: "Como o Reviews Brasil testa, pesquisa, verifica e atualiza suas análises." }],
    links: [{ rel: "canonical", href: "/editorial-policy" }],
  }),
  component: () => (
    <LegalPage
      eyebrow="Editorial"
      title="Política Editorial"
      breadcrumbLabel="Política Editorial"
      updated="1 de maio de 2026"
      intro="O Reviews Brasil existe para ajudar os leitores a tomar melhores decisões de compra. Nossa política editorial descreve como testamos produtos, pesquisamos informações, lidamos com correções e mantemos nossas análises honestas ao longo do tempo."
      sections={[
        { h: "Como escolhemos produtos", p: "Cobrimos produtos que nossos leitores pedem, produtos que ganham tração real no mercado e produtos que nossos editores e consultores clínicos acreditam merecer escrutínio. Marcas não podem pagar para serem analisadas." },
        { h: "Como testamos", p: "Sempre que possível, compramos produtos no varejo e os usamos pelo período que um comprador típico usaria. Suplementos são avaliados por um mínimo de quatro semanas. Dispositivos vestíveis e tecnologia são testados por pelo menos 30 dias." },
        { h: "Como pesquisamos", p: "Alegações de saúde são baseadas em estudos revisados por pares. Especificações de produtos são confirmadas por escrito com o fabricante. Feedback de clientes é coletado de compradores verificados em múltiplas plataformas." },
        { h: "Verificação de fatos", p: "Cada análise é revisada por um editor sênior antes da publicação. Conteúdo de saúde e médico é adicionalmente revisado por um consultor credenciado. Fontes são vinculadas ou citadas inline." },
        { h: "Correções", p: "Se errarmos algo, corrigimos de forma transparente. Atualizações materiais são datadas no topo do artigo e rastreadas em um registro de alterações no final." },
        { h: "Atualizações", p: "As análises são revisitadas pelo menos uma vez a cada doze meses. Análises desatualizadas são atualizadas, aposentadas ou claramente sinalizadas como cobertura legada." },
      ]}
    />
  ),
});
