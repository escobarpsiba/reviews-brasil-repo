import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [{ title: "Política de Privacidade — Reviews Brasil" }, { name: "description", content: "Como o Reviews Brasil coleta, usa e protege suas informações." }],
    links: [{ rel: "canonical", href: "/privacy-policy" }],
  }),
  component: () => (
    <LegalPage
      eyebrow="Jurídico"
      title="Política de Privacidade"
      breadcrumbLabel="Política de Privacidade"
      updated="1 de maio de 2026"
      intro="Esta Política de Privacidade explica como o Reviews Brasil coleta, usa, compartilha e protege informações sobre você quando você visita nosso site ou assina nossa newsletter."
      sections={[
        { h: "Informações que coletamos", p: "Coletamos informações que você fornece diretamente (como seu e-mail quando você se inscreve), informações coletadas automaticamente (como endereço IP, dados de dispositivo e navegador) e análises sobre como você usa o site." },
        { h: "Como usamos as informações", p: "Usamos as informações para enviar a newsletter que você solicitou, melhorar o site, medir tráfego e desempenho de conteúdo e cumprir nossas obrigações legais." },
        { h: "Cookies", p: "Usamos cookies próprios e de terceiros para análises e para lembrar suas preferências. Você pode desabilitar cookies nas configurações do seu navegador; alguns recursos podem não funcionar como esperado sem eles." },
        { h: "Compartilhamento", p: "Não vendemos suas informações pessoais. Compartilhamos dados com prestadores de serviços (como plataformas de e-mail e análise) apenas conforme necessário para operar o site, sob contratos que exigem que protejam suas informações." },
        { h: "Seus direitos", p: "Dependendo da sua jurisdição, você pode ter o direito de acessar, corrigir, excluir ou exportar as informações pessoais que temos sobre você. Entre em contato conosco para exercer esses direitos." },
        { h: "Contato", p: "Para questões de privacidade, envie e-mail para privacidade@reviewsblog.example." },
      ]}
    />
  ),
});
