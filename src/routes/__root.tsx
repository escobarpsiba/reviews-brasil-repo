import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { AuthProvider } from "@/lib/auth";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Erro 404</p>
        <h1 className="mt-3 font-serif text-5xl font-semibold text-primary">Página não encontrada</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          A página que você procura não existe ou foi movida.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
        >
          Voltar ao início
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-3xl font-semibold text-primary">Algo deu errado</h1>
        <p className="mt-2 text-sm text-muted-foreground">Tente atualizar ou volte para o início.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Tentar novamente
          </button>
          <a
            href="/"
            className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:bg-muted"
          >
            Ir para o início
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Reviews Brasil — Análises Independentes para Decisões de Compra Mais Inteligentes" },
      {
        name: "description",
        content:
          "Análises independentes e lideradas por especialistas de suplementos, saúde masculina, bem-estar, tecnologia e produtos de estilo de vida.",
      },
      {
        property: "og:title",
        content: "Reviews Brasil — Análises Independentes para Decisões de Compra Mais Inteligentes",
      },
      {
        property: "og:description",
        content:
          "Análises independentes e lideradas por especialistas de suplementos, saúde masculina, bem-estar, tecnologia e produtos de estilo de vida.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Reviews Brasil" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Reviews Brasil — Análises Independentes para Decisões de Compra Mais Inteligentes",
      },
      {
        name: "twitter:description",
        content:
          "Análises independentes e lideradas por especialistas de suplementos, saúde masculina, bem-estar, tecnologia e produtos de estilo de vida.",
      },
      {
        property: "og:image",
        content:
          "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/80d81eee-f4be-4da0-8cb8-9b483482e289/id-preview-0054bc71--b342aa1a-1159-4232-84f4-cd13e4f4e85d.lovable.app-1779160276476.png",
      },
      {
        name: "twitter:image",
        content:
          "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/80d81eee-f4be-4da0-8cb8-9b483482e289/id-preview-0054bc71--b342aa1a-1159-4232-84f4-cd13e4f4e85d.lovable.app-1779160276476.png",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,400;8..60,500;8..60,600;8..60,700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isAdmin = pathname.startsWith("/admin");
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <div className="flex min-h-screen flex-col">
          {!isAdmin && <Header />}
          <main className="flex-1">
            <Outlet />
          </main>
          {!isAdmin && <Footer />}
        </div>
      </AuthProvider>
      <Toaster />
    </QueryClientProvider>
  );
}
