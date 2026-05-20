import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/medical-disclaimer")({
  head: () => ({
    meta: [{ title: "Aviso Médico — Reviews Brasil" }, { name: "description", content: "O Reviews Brasil não é um profissional de saúde. Esta página descreve os limites do nosso conteúdo de saúde." }],
    links: [{ rel: "canonical", href: "/medical-disclaimer" }],
  }),
  component: () => (
    <LegalPage
      eyebrow="Aviso"
      title="Aviso Médico"
      breadcrumbLabel="Aviso Médico"
      updated="1 de maio de 2026"
      intro="O Reviews Brasil publica conteúdo editorial sobre produtos relacionados à saúde. Não somos um profissional de saúde, e nada neste site se destina a ser aconselhamento médico."
      sections={[
        { h: "Não é aconselhamento médico", p: "Todo o conteúdo do Reviews Brasil é apenas para fins informativos e educacionais. Não substitui aconselhamento, diagnóstico ou tratamento médico profissional." },
        { h: "Consulte seu médico", p: "Sempre busque a orientação de um profissional de saúde licenciado para qualquer dúvida sobre uma condição médica, medicação, ou antes de iniciar qualquer suplemento ou novo regime de saúde." },
        { h: "Resultados individuais variam", p: "Os resultados de saúde de suplementos, rotinas de bem-estar e produtos de estilo de vida diferem de pessoa para pessoa. Nossos testes refletem nossa experiência e a pesquisa publicada — não uma garantia de resultados para qualquer indivíduo." },
        { h: "Emergências", p: "Se você acredita que está tendo uma emergência médica, ligue para o número de emergência local imediatamente. Não confie em informações deste site." },
      ]}
    />
  ),
});
