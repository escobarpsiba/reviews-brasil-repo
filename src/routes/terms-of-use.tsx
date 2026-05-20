import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/terms-of-use")({
  head: () => ({
    meta: [{ title: "Termos de Uso — Reviews Brasil" }, { name: "description", content: "Os termos que regem seu uso do Reviews Brasil." }],
    links: [{ rel: "canonical", href: "/terms-of-use" }],
  }),
  component: () => (
    <LegalPage
      eyebrow="Jurídico"
      title="Termos de Uso"
      breadcrumbLabel="Termos de Uso"
      updated="1 de maio de 2026"
      intro="Ao acessar ou usar o Reviews Brasil, você concorda com estes Termos de Uso. Por favor, leia-os com atenção."
      sections={[
        { h: "Uso do site", p: "Você pode usar o Reviews Brasil para fins pessoais e não comerciais. Você não pode raspar, redistribuir ou republicar nosso conteúdo sem permissão por escrito." },
        { h: "Propriedade intelectual", p: "Todo conteúdo editorial, marca e design do Reviews Brasil são propriedade do Reviews Brasil ou de seus licenciadores e são protegidos pela lei de direitos autorais dos EUA e internacional." },
        { h: "Sem garantias", p: "O Reviews Brasil é fornecido 'como está' e 'conforme disponibilidade'. Não oferecemos garantias — expressas ou implícitas — sobre a precisão ou confiabilidade de qualquer conteúdo do site." },
        { h: "Limitação de responsabilidade", p: "Na máxima extensão permitida por lei, o Reviews Brasil e sua equipe não são responsáveis por danos indiretos, incidentais ou consequenciais decorrentes do uso do site." },
        { h: "Alterações", p: "Podemos atualizar estes termos de tempos em tempos. A data da 'Última atualização' no topo desta página reflete a versão mais recente." },
      ]}
    />
  ),
});
