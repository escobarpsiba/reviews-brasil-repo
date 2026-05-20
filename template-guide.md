# How to Fork This App for a New Project

Guia passo a passo para criar uma nova versão deste app para outro nicho/idioma, por exemplo um site de reviews em português para o público brasileiro.

---

## 1. Criar o Projeto Base

```bash
# Clonar o repositório
git clone <seu-repo> novo-projeto
cd novo-projeto

# Remover o vínculo com o repositório original
rm -rf .git

# Iniciar novo repositório
git init
git add .
git commit -m "Initial commit: fork from editorial-hub"
```

> **Alternativa:** criar um template no GitHub e usar `Use this template`.

---

## 2. Configurar Ambiente e Variáveis

### 2.1. Criar projeto no Supabase

1. Acesse [supabase.com](https://supabase.com) e crie um novo projeto
2. Anote a **Project URL**, **anon key** e **service_role key**

### 2.2. Configurar arquivos de ambiente

**`.env`** (raiz do projeto):
```env
SUPABASE_URL=https://seu-projeto.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOi...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOi...
```

**`.dev.vars`** (Cloudflare local dev):
```env
SUPABASE_URL=https://seu-projeto.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOi...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOi...
```

### 2.3. Rodar a migration do banco

1. No Supabase Dashboard, vá em **SQL Editor**
2. Abra `supabase/migration.sql` e execute todo o conteúdo
3. Isso cria todas as tabelas, RLS policies, triggers e seed data

### 2.4. Configurar Storage

1. No Supabase Dashboard, vá em **Storage**
2. Crie um bucket chamado `media`
3. Marque como **Public bucket**

### 2.5. Configurar Autenticação

1. No Supabase Dashboard, vá em **Authentication → Settings**
2. Em **Email Auth**, habilite o login com email/senha
3. Desabilite **Confirm email** se quiser login imediato (opcional)
4. Crie um usuário admin manualmente em **Authentication → Users**

---

## 3. Personalizar o App

### 3.1. Nome e identidade visual

Edite os seguintes arquivos:

| O que mudar | Arquivo |
|---|---|
| Título do site (meta tags) | `src/routes/__root.tsx` (linha 72) |
| Título da página inicial | `src/routes/index.tsx` (linha 17 e 43) |
| Descrição da página inicial | `src/routes/index.tsx` (linha 18-21 e 47-49) |
| Texto do hero | `src/routes/index.tsx` (linhas 40-49) |
| Seção "Why Reviews Blog" | `src/routes/index.tsx` (linhas 157-201) |
| Textos do footer | Configurado via admin em `/admin/settings` |
| Logo e favicon | Configurado via admin em `/admin/settings` |

### 3.2. Paleta de cores (Tailwind)

Edite `src/styles.css` para mudar as variáveis CSS:

```css
:root {
  --color-cta: ...;    /* Cor de destaque (botões, links) */
  --color-primary: ...; /* Cor do texto principal */
  --color-background: ...;
  /* etc */
}
```

> Dica: use o Inspect do navegador para identificar quais variáveis mudar.

### 3.3. Imagens

Substitua as imagens em `src/assets/`:
- `hero-editorial.jpg` — imagem do hero na home
- `review-*.jpg` — imagens de placeholder para reviews

### 3.4. Páginas legais e institucionais

Edite os arquivos em `src/routes/`:
- `about.tsx` — Sobre o projeto
- `contact.tsx` — Contato
- `editorial-policy.tsx` — Política editorial
- `affiliate-disclosure.tsx` — Disclosure de links afiliados
- `medical-disclaimer.tsx` — Aviso médico (se aplicável)
- `privacy-policy.tsx` — Política de privacidade
- `terms-of-use.tsx` — Termos de uso

### 3.5. Nome do projeto no Cloudflare

Edite `wrangler.jsonc`:
```json
{
  "name": "nome-do-seu-projeto"
}
```

### 3.6. Package name

Edite `package.json`:
```json
{
  "name": "nome-do-seu-projeto"
}
```

---

## 4. Seed Data

As categorias e configurações iniciais estão em `supabase/migration.sql` no final do arquivo.
Edite antes de rodar a migration, ou altere depois pelo admin.

### Categorias padrão (exemplo em português):
```sql
INSERT INTO categories (name, slug, description) VALUES
  ('Suplementos', 'suplementos', 'Análises de suplementos alimentares'),
  ('Saúde Masculina', 'saude-masculina', 'Produtos para saúde do homem'),
  ('Bem-estar', 'bem-estar', 'Bem-estar e qualidade de vida'),
  ('Tecnologia', 'tecnologia', ' Gadgets e tecnologia do dia a dia'),
  ('Estilo de Vida', 'estilo-de-vida', 'Produtos para o dia a dia');
```

---

## 5. Funcionalidades que Podem Ser Adaptadas

| Funcionalidade | Como adaptar |
|---|---|
| **Idioma** | Traduzir textos nos arquivos TSX (home, about, etc.) |
| **Newsletter** | Integrar com um serviço de email marketing (ConvertKit, Mailchimp, etc.) ou manter o Supabase |
| **Sistema de afiliados** | Editar links de afiliados nos reviews pelo admin |
| **SEO** | Configurar meta tags, schema.org, sitemap — tudo pelo admin |
| **Domínio personalizado** | Configurar no Cloudflare Dashboard → Workers → Triggers → Custom Domain |

---

## 6. Desenvolvimento Local

```bash
npm install        # Instalar dependências
npm run dev        # Iniciar servidor local (http://localhost:3000)
```

Acesse `/admin/login` para fazer login e começar a usar o admin.

---

## 7. Build e Deploy

```bash
npm run build          # Compilar para produção
npx wrangler deploy    # Publicar no Cloudflare
```

---

## 8. Checklist de Lançamento

- [ ] Supabase project criado e migration executada
- [ ] Bucket `media` criado e público
- [ ] Login admin configurado e testado
- [ ] Variáveis de ambiente configuradas (.env e .dev.vars)
- [ ] Imagens substituídas (hero, reviews placeholder)
- [ ] Textos traduzidos/adaptados para o idioma alvo
- [ ] Paleta de cores ajustada (se necessário)
- [ ] Páginas legais editadas
- [ ] Nome do worker atualizado no `wrangler.jsonc`
- [ ] Domínio configurado no Cloudflare
- [ ] Build passa sem erros (`npm run build`)
- [ ] Deploy publicado (`npx wrangler deploy`)
- [ ] Testar fluxo completo: home → reviews → categoria → review individual
- [ ] Testar admin: login → criar review → editar → publicar → upload de imagem

---

## 9. Manutenção

```bash
git pull                    # Atualizar código
npm install                 # Atualizar dependências
npm run build               # Verificar se compila
npx wrangler deploy         # Publicar atualizações
```

Para atualizar o Supabase:
- Mudanças no schema: execute novos SQL no SQL Editor
- Novas colunas: talvez precise atualizar as server functions em `src/lib/db.ts`

---

## 10. Arquivos que Você NÃO Precisa Mexer

| Arquivo | Motivo |
|---|---|
| `src/lib/db.ts` | Server functions genéricas — funcionam para qualquer projeto |
| `src/lib/supabase.ts` | Factory de clientes Supabase — genérico |
| `src/lib/auth.tsx` | Sistema de auth — genérico |
| `src/components/admin/` | Componentes do admin — genéricos |
| `src/components/ui/` | Componentes shadcn/ui — genéricos |
| `src/components/site/Header.tsx` | Header — funciona com qualquer conteúdo |
| `src/components/site/Footer.tsx` | Footer — configuração via admin |
| `src/routes/admin/` | Rotas do admin — genéricas |
| `vite.config.ts` | Config de build — genérica |
| `src/server.ts` | Entry point Cloudflare — genérico |

---

## Resumo do Fluxo de Criação

```
1. git clone → rm -rf .git → git init
2. Criar Supabase project + rodar migration
3. Configurar .env e .dev.vars
4. npm install + npm run dev
5. Traduzir textos + trocar imagens
6. Ajustar cores (opcional)
7. Criar usuário admin no Supabase
8. Fazer login em /admin
9. Configurar site (logo, redes sociais, etc.) em /admin/settings
10. npm run build + npx wrangler deploy
```
