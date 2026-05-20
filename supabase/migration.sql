-- ============================================
-- Reviews Blog — Supabase Migration
-- Schema completo com Supabase Auth nativo
-- ============================================

-- 1. PROFILES (vinculado ao auth.users do Supabase)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'editor' CHECK (role IN ('admin', 'editor', 'author')),
  avatar_url TEXT,
  bio TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Função helper para verificar role (evita recursão RLS)
CREATE OR REPLACE FUNCTION public.get_user_role()
RETURNS TEXT
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN (SELECT role FROM profiles WHERE id = auth.uid());
END;
$$;

-- Cria profile automaticamente quando um usuário se cadastra no Auth
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO profiles (id, name, role)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'name', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data ->> 'role', 'editor')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- 2. CATEGORIES
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  image_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories(slug);

-- 3. AUTHORS
CREATE TABLE IF NOT EXISTS authors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  photo_url TEXT,
  expertise TEXT,
  bio TEXT,
  twitter_handle TEXT,
  linkedin_handle TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. REVIEWS
DO $$ BEGIN
  CREATE TYPE review_status AS ENUM ('draft', 'published', 'scheduled', 'archived');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  excerpt TEXT,
  content TEXT,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  author_id UUID REFERENCES authors(id) ON DELETE SET NULL,
  featured_image_url TEXT,
  product_name TEXT,
  affiliate_link TEXT,
  cta_button_text TEXT DEFAULT 'Check Latest Price',
  price DECIMAL(10,2),
  discount TEXT,
  rating DECIMAL(2,1) CHECK (rating >= 0 AND rating <= 5),
  status review_status NOT NULL DEFAULT 'draft',
  published_at TIMESTAMPTZ,
  scheduled_at TIMESTAMPTZ,
  views INTEGER NOT NULL DEFAULT 0,
  affiliate_clicks INTEGER NOT NULL DEFAULT 0,
  meta_title TEXT,
  meta_description TEXT,
  canonical_url TEXT,
  focus_keyword TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_reviews_slug ON reviews(slug);
CREATE INDEX IF NOT EXISTS idx_reviews_status ON reviews(status);
CREATE INDEX IF NOT EXISTS idx_reviews_category_id ON reviews(category_id);
CREATE INDEX IF NOT EXISTS idx_reviews_author_id ON reviews(author_id);
CREATE INDEX IF NOT EXISTS idx_reviews_published_at ON reviews(published_at);
CREATE INDEX IF NOT EXISTS idx_reviews_views ON reviews(views DESC);

-- 5. REVIEW PROS
CREATE TABLE IF NOT EXISTS review_pros (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  review_id UUID NOT NULL REFERENCES reviews(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_review_pros_review_id ON review_pros(review_id);

-- 6. REVIEW CONS
CREATE TABLE IF NOT EXISTS review_cons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  review_id UUID NOT NULL REFERENCES reviews(id) ON DELETE CASCADE,
  text TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_review_cons_review_id ON review_cons(review_id);

-- 7. REVIEW FAQS
CREATE TABLE IF NOT EXISTS review_faqs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  review_id UUID NOT NULL REFERENCES reviews(id) ON DELETE CASCADE,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_review_faqs_review_id ON review_faqs(review_id);

-- 8. MEDIA LIBRARY
CREATE TABLE IF NOT EXISTS media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  url TEXT NOT NULL,
  size_bytes INTEGER,
  mime_type TEXT,
  width INTEGER,
  height INTEGER,
  alt_text TEXT,
  uploaded_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 9. NEWSLETTER SUBSCRIBERS
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  subscribed_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  unsubscribed_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_newsletter_subscribers_email ON newsletter_subscribers(email);

-- 10. SITE SETTINGS
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

-- Habilita RLS (seguro rodar novamente)
ALTER TABLE IF EXISTS profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS authors ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS review_pros ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS review_cons ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS review_faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS media ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS settings ENABLE ROW LEVEL SECURITY;

-- Remove policies antigas (para recriar sem conflito)
DROP POLICY IF EXISTS "Public can read published reviews" ON reviews;
DROP POLICY IF EXISTS "Public can read categories" ON categories;
DROP POLICY IF EXISTS "Public can read authors" ON authors;
DROP POLICY IF EXISTS "Public can read published pros" ON review_pros;
DROP POLICY IF EXISTS "Public can read published cons" ON review_cons;
DROP POLICY IF EXISTS "Public can read published faqs" ON review_faqs;
DROP POLICY IF EXISTS "Anyone can subscribe" ON newsletter_subscribers;
DROP POLICY IF EXISTS "Admin full access reviews" ON reviews;
DROP POLICY IF EXISTS "Admin full access categories" ON categories;
DROP POLICY IF EXISTS "Admin full access authors" ON authors;
DROP POLICY IF EXISTS "Admin full access review_pros" ON review_pros;
DROP POLICY IF EXISTS "Admin full access review_cons" ON review_cons;
DROP POLICY IF EXISTS "Admin full access review_faqs" ON review_faqs;
DROP POLICY IF EXISTS "Admin full access media" ON media;
DROP POLICY IF EXISTS "Admin full access settings" ON settings;
DROP POLICY IF EXISTS "Admin full access newsletter" ON newsletter_subscribers;
DROP POLICY IF EXISTS "Users read own profile" ON profiles;
DROP POLICY IF EXISTS "Users update own profile" ON profiles;
DROP POLICY IF EXISTS "Admin read all profiles" ON profiles;

-- Público: leitura de conteúdo publicado
CREATE POLICY "Public can read published reviews"
  ON reviews FOR SELECT
  USING (status = 'published');

CREATE POLICY "Public can read categories"
  ON categories FOR SELECT
  TO PUBLIC
  USING (true);

CREATE POLICY "Public can read authors"
  ON authors FOR SELECT
  TO PUBLIC
  USING (true);

CREATE POLICY "Public can read published pros"
  ON review_pros FOR SELECT
  USING (
    EXISTS (SELECT 1 FROM reviews WHERE reviews.id = review_pros.review_id AND reviews.status = 'published')
  );

CREATE POLICY "Public can read published cons"
  ON review_cons FOR SELECT
  USING (
    EXISTS (SELECT 1 FROM reviews WHERE reviews.id = review_cons.review_id AND reviews.status = 'published')
  );

CREATE POLICY "Public can read published faqs"
  ON review_faqs FOR SELECT
  USING (
    EXISTS (SELECT 1 FROM reviews WHERE reviews.id = review_faqs.review_id AND reviews.status = 'published')
  );

CREATE POLICY "Anyone can subscribe"
  ON newsletter_subscribers FOR INSERT
  WITH CHECK (true);

-- Admin: usa a função SECURITY DEFINER para evitar recursão RLS
CREATE POLICY "Admin full access reviews"
  ON reviews FOR ALL
  USING (public.get_user_role() IN ('admin', 'editor'));

CREATE POLICY "Admin full access categories"
  ON categories FOR ALL
  USING (public.get_user_role() IN ('admin', 'editor'));

CREATE POLICY "Admin full access authors"
  ON authors FOR ALL
  USING (public.get_user_role() IN ('admin', 'editor'));

CREATE POLICY "Admin full access review_pros"
  ON review_pros FOR ALL
  USING (public.get_user_role() IN ('admin', 'editor'));

CREATE POLICY "Admin full access review_cons"
  ON review_cons FOR ALL
  USING (public.get_user_role() IN ('admin', 'editor'));

CREATE POLICY "Admin full access review_faqs"
  ON review_faqs FOR ALL
  USING (public.get_user_role() IN ('admin', 'editor'));

CREATE POLICY "Admin full access media"
  ON media FOR ALL
  USING (public.get_user_role() IN ('admin', 'editor'));

CREATE POLICY "Admin full access settings"
  ON settings FOR ALL
  USING (public.get_user_role() IN ('admin', 'editor'));

CREATE POLICY "Admin full access newsletter"
  ON newsletter_subscribers FOR ALL
  USING (public.get_user_role() IN ('admin', 'editor'));

-- Profiles: cada um vê e edita o próprio; admins veem todos
CREATE POLICY "Users read own profile"
  ON profiles FOR SELECT
  USING (id = auth.uid());

CREATE POLICY "Users update own profile"
  ON profiles FOR UPDATE
  USING (id = auth.uid());

CREATE POLICY "Admin read all profiles"
  ON profiles FOR SELECT
  USING (public.get_user_role() = 'admin');

-- ============================================
-- TRIGGERS (updated_at)
-- ============================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_profiles_updated_at ON profiles;
DROP TRIGGER IF EXISTS update_categories_updated_at ON categories;
DROP TRIGGER IF EXISTS update_authors_updated_at ON authors;
DROP TRIGGER IF EXISTS update_reviews_updated_at ON reviews;

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_categories_updated_at
  BEFORE UPDATE ON categories
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_authors_updated_at
  BEFORE UPDATE ON authors
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_reviews_updated_at
  BEFORE UPDATE ON reviews
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- SEED DATA
-- ============================================

INSERT INTO settings (key, value) VALUES
  ('site_name', '"Reviews Brasil"'),
  ('site_logo_url', '"https://reviewsbrasil.com/logo.svg"'),
  ('favicon_url', '"https://reviewsbrasil.com/favicon.ico"'),
  ('contact_email', '"contato@reviewsbrasil.com"'),
  ('footer_tagline', '"Reviews independentes para decisões de compra mais inteligentes."'),
  ('copyright_text', '"© 2026 Reviews Brasil. Todos os direitos reservados."'),
  ('affiliate_disclosure_text', '"O Reviews Brasil pode ganhar uma comissão quando você compra através dos links em nosso site, sem custo adicional para você. Nossas escolhas editoriais são independentes de relacionamentos com anunciantes."'),
  ('medical_disclaimer_text', '"O conteúdo do Reviews Brasil é apenas para fins informativos e não substitui o aconselhamento médico profissional. Consulte sempre seu médico antes de iniciar um novo suplemento."'),
  ('social_twitter', '"https://x.com/reviewsbrasil"'),
  ('social_instagram', '"https://instagram.com/reviewsbrasil"'),
  ('social_youtube', '"https://youtube.com/@reviewsbrasil"'),
  ('social_linkedin', '""'),
  ('default_meta_title', '"Reviews Brasil — Análises Independentes para Decisões Inteligentes"'),
  ('default_meta_description', '"Análises independentes e baseadas em evidências de suplementos, saúde, bem-estar, tecnologia e estilo de vida."'),
  ('default_og_image', '"https://reviewsbrasil.com/og-default.jpg"'),
  ('organization_name', '"Reviews Brasil"'),
  ('organization_logo', '"https://reviewsbrasil.com/logo.png"'),
  ('twitter_handle', '"@reviewsbrasil"'),
  ('founding_year', '"2026"')
ON CONFLICT (key) DO NOTHING;

INSERT INTO categories (name, slug, description) VALUES
  ('Suplementos', 'suplementos', 'Análises baseadas em evidências de vitaminas, nootrópicos e fórmulas de performance.'),
  ('Saúde Masculina', 'saude-masculina', 'Informações independentes sobre testosterona, próstata, sono e recuperação.'),
  ('Bem-estar', 'bem-estar', 'Rotinas diárias, ferramentas de recuperação e longevidade testadas na vida real.'),
  ('Tecnologia', 'tecnologia', 'Wearables, casa inteligente e tecnologia de saúde analisados com rigor.'),
  ('Estilo de Vida', 'estilo-de-vida', 'Essenciais do dia a dia, ferramentas de trabalho e as marcas que valem seu dinheiro.'),
  ('Produtos em Alta', 'produtos-em-alta', 'O que está vendendo, o que vale a pena — e o que pular este mês.')
ON CONFLICT (slug) DO NOTHING;
