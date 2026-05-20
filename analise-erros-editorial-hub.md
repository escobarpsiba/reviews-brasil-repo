# Análise de Fluxo — Editorial Hub

## Visão Geral

O projeto é um blog editorial (Reviews Blog) construído com:

- TanStack Start (SSR full-stack) + TanStack Router (file-based routing)
- Supabase como banco de dados e autenticação
- Tailwind CSS v4 + shadcn/ui (Radix primitives)
- Vite + plugin Lovable + Cloudflare Workers para deploy

---

## 🔴 Erros Críticos

### 1. Dashboard Admin — Campos inexistentes no retorno real do Supabase

**Arquivo:** `src/routes/admin/index.tsx` L60-63

O componente consome `getAllReviews()` que retorna dados reais do Supabase com campos como `categories: { name, slug }` e `authors: { name }`. No entanto, o template da tabela usa campos que não existem no tipo Supabase:

```tsx
// ❌ ERRADO — esses campos não existem no retorno de getAllReviews()
<td>{r.category}</td>   // deveria ser r.categories?.name
<td>{r.author}</td>     // deveria ser r.authors?.name
<td>{r.updatedAt}</td>  // deveria ser r.updated_at
```

**Impacto:** As colunas "Category", "Author" e "Updated" ficam sempre em branco no dashboard admin.

---

### 2. Filtro de Status com Case Mismatch — Admin Reviews List

**Arquivo:** `src/routes/admin/reviews/index.tsx` L88-91

Os `<option>` no filtro de status usam título capitalizado (`Published`, `Draft`, `Scheduled`) mas o banco armazena em minúsculas (`published`, `draft`, `scheduled`):

```tsx
// ❌ Os valores do banco são lowercase; a comparação nunca bate
<option>Published</option>
<option>Draft</option>
<option>Scheduled</option>
```

No filtro: `r.status === status` — isso compara `"published"` (DB) com `"Published"` (select) → falha silenciosa.

**Impacto:** O filtro de status não funciona — sempre exibe todos os reviews independentemente do filtro selecionado.

---

### 3. StatusBadge recebe lowercase do banco, mas espera Titlecase

**Arquivo:** `src/components/admin/ui.tsx` L27-32

O mapa de cores do `StatusBadge` usa chaves capitalizadas:

```tsx
const map = {
  Published: "bg-emerald-50 ...",  // chave: "Published"
  Draft: "bg-slate-100 ...",
  ...
};
```

Mas o banco retorna `status = "published"` (lowercase). Então todos os badges mostram o estilo padrão "Draft" (cinza), nunca verde para "published".

---

### 4. ReviewForm — Preview link quebrado para Reviews novas

**Arquivo:** `src/components/admin/ReviewForm.tsx` L490-495

```tsx
<Link
  to="/admin/reviews/$id/preview"
  params={{ id: review?.id ?? "rv-001" }}  // ❌ fallback hardcoded inválido
>
  Preview
</Link>
```

Quando `ReviewForm` é renderizado pela rota `/admin/reviews/new` (sem `review?.id`), o link de Preview vai para `/admin/reviews/rv-001/preview`, que não existe no banco. O loader lança `notFound()`.

---

## 🟡 Problemas de Lógica / UX

### 5. Sem proteção de rota no Admin — qualquer usuário acessa sem login

**Arquivo:** `src/routes/__root.tsx` L140-157 + todas as rotas `/admin/*`

Nenhuma rota admin verifica se o usuário está autenticado antes de renderizar. O `AuthProvider` carrega o usuário via `useEffect` (client-side), mas o loader das rotas admin (`getDashboardMetrics`, `getAllReviews`, etc.) roda no servidor sem nenhuma verificação de sessão.

**Impacto:** Qualquer pessoa que acesse `/admin` diretamente tem acesso completo ao painel (a proteção é puramente visual). Em produção (Cloudflare Workers), isso expõe dados reais do Supabase.

---

### 6. `getFormOptions()` chamado via `useEffect` no cliente — mas é uma Server Function

**Arquivo:** `src/components/admin/ReviewForm.tsx` L103-107

```tsx
useEffect(() => {
  getFormOptions()  // Server Function chamada no cliente via useEffect
    .then(opts => setOptions(opts))
    .catch(console.error);
}, []);
```

`getFormOptions()` usa `getServiceClient()` (chave `service_role`). Em TanStack Start com SSR, server functions funcionam tanto no servidor quanto no cliente. Porém, o estado inicial do form (`categoryId`, `authorId`) pode não estar populado quando as options chegam (race condition visual). O correto seria carregar options via loader da rota (como já é feito em outros lugares).

---

### 7. `admin-mock.ts` importado em nenhum lugar — dead code

**Arquivo:** `src/lib/admin-mock.ts`

O arquivo contém dados mock (`adminReviews`, `adminCategories`, `adminAuthors`, etc.) mas nenhuma rota admin o importa. Todos já consomem dados reais do Supabase. Este arquivo é resquício de uma fase anterior e pode ser removido.

---

### 8. `result` de `signIn` não é utilizado

**Arquivo:** `src/routes/admin/login.tsx` L27-28

```tsx
const result = await signIn({ email, password });  // ❌ result nunca é usado
const profile = await getProfile();
```

O resultado de `signIn` (que contém a sessão e o usuário) é ignorado. O código faz uma segunda chamada `getProfile()` usando o cliente anônimo. Se o Supabase não persistir a sessão entre chamadas (o que é o caso, pois `persistSession: false` em `supabase.ts`), `getProfile()` pode retornar `null` logo após o login.

---

## 🟠 Avisos / Melhorias

### 9. `persistSession: false` no cliente Supabase

**Arquivo:** `src/lib/supabase.ts` L13-15

```ts
_anonClient = createClient(url, key, {
  auth: { persistSession: false },  // ⚠️ Sessão não persiste entre requests
});
```

Com SSR, isso é intencional para evitar compartilhar sessão entre usuários. Porém, para o fluxo de login funcionar no cliente, o cookie/session precisa ser gerenciado manualmente ou via middleware. Atualmente, após login, a sessão não é persistida, podendo causar falha na verificação de autenticação em navegações subsequentes.

---

### 10. `Trash2` importado mas não utilizado em admin reviews index

**Arquivo:** `src/routes/admin/reviews/index.tsx` L3

```tsx
import { PlusCircle, Search, Star, Edit, Eye, Trash2 } from "lucide-react";
//                                               ^^^^^^ importado, nunca usado
```

---

## ✅ O que está funcionando corretamente

| Componente | Status |
|---|---|
| Configuração do Vite / TanStack Start | ✅ OK |
| Variáveis de ambiente (.env) | ✅ OK |
| Route tree gerado automaticamente | ✅ OK |
| Loader de dados públicos (reviews, categories) | ✅ OK |
| Página de review individual (`/reviews/$slug`) | ✅ OK |
| Componentes site: Header, Footer, ReviewCard, CategoryCard | ✅ OK |
| Formulário de review (tabs, campos, save) | ✅ OK (exceto bug #4) |
| Error boundaries e not-found handlers | ✅ OK |
| `saveFullReview` (pros/cons/faqs) | ✅ OK |

---

## Resumo de Prioridades

| # | Severidade | Problema |
|---|---|---|
| 1 | 🔴 Crítico | Dashboard admin mostra colunas vazias (campos errados) |
| 2 | 🔴 Crítico | Filtro de status nunca funciona (case mismatch) |
| 3 | 🔴 Crítico | StatusBadge sempre cinza (case mismatch) |
| 4 | 🔴 Crítico | Preview link quebrado para review nova |
| 5 | 🟡 Alto | Sem autenticação guard nas rotas admin |
| 6 | 🟡 Médio | `getFormOptions` em `useEffect` gera race condition |
| 8 | 🟡 Médio | Sessão de login pode não persistir (`getProfile` retorna null) |
| 7 | 🟠 Baixo | `admin-mock.ts` é dead code |
| 9 | 🟠 Baixo | `persistSession: false` requer gerenciamento manual de sessão |
| 10 | 🟠 Baixo | Import não utilizado (`Trash2`) |
