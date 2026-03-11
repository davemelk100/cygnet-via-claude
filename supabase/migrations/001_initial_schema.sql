-- ============================================================
-- Cygnet Institute — Supabase Schema
-- Run in Supabase SQL Editor or via supabase db push
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ── Pages ─────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS pages (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug       TEXT UNIQUE NOT NULL,
  title      TEXT NOT NULL,
  content    TEXT,
  status     TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_pages_slug   ON pages (slug);
CREATE INDEX idx_pages_status ON pages (status);

-- ── SEO Metadata ──────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS seo_metadata (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  page_id         UUID REFERENCES pages (id) ON DELETE CASCADE,
  title           TEXT,
  description     TEXT,
  canonical       TEXT,
  og_title        TEXT,
  og_description  TEXT,
  og_image        TEXT,
  noindex         BOOLEAN DEFAULT FALSE,
  schema_json     JSONB
);

CREATE INDEX idx_seo_page_id ON seo_metadata (page_id);

-- ── Navigation ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS navigation (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  label     TEXT NOT NULL,
  url       TEXT NOT NULL,
  "order"   INTEGER NOT NULL DEFAULT 0,
  location  TEXT NOT NULL DEFAULT 'header' CHECK (location IN ('header', 'footer', 'both')),
  parent_id UUID REFERENCES navigation (id) ON DELETE SET NULL
);

CREATE INDEX idx_nav_location ON navigation (location);
CREATE INDEX idx_nav_order    ON navigation ("order");

-- ── FAQs ──────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS faqs (
  id        UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question  TEXT NOT NULL,
  answer    TEXT NOT NULL,
  "order"   INTEGER NOT NULL DEFAULT 0,
  category  TEXT,
  published BOOLEAN DEFAULT TRUE
);

CREATE INDEX idx_faqs_published ON faqs (published);
CREATE INDEX idx_faqs_order     ON faqs ("order");

-- ── Testimonials ──────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS testimonials (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name         TEXT NOT NULL,
  quote        TEXT NOT NULL,
  role         TEXT,
  organization TEXT,
  image_url    TEXT,
  "order"      INTEGER NOT NULL DEFAULT 0,
  published    BOOLEAN DEFAULT TRUE
);

CREATE INDEX idx_testimonials_published ON testimonials (published);

-- ── Resources ─────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS resources (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title        TEXT NOT NULL,
  slug         TEXT UNIQUE NOT NULL,
  content      TEXT NOT NULL,
  excerpt      TEXT,
  category     TEXT,
  published_at TIMESTAMPTZ,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_resources_slug      ON resources (slug);
CREATE INDEX idx_resources_published ON resources (published_at);

-- ── Workshops ─────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS workshops (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title       TEXT NOT NULL,
  description TEXT,
  date        TIMESTAMPTZ,
  location    TEXT,
  signup_url  TEXT,
  capacity    INTEGER,
  published   BOOLEAN DEFAULT TRUE,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_workshops_date      ON workshops (date);
CREATE INDEX idx_workshops_published ON workshops (published);

-- ── Form Submissions ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS form_submissions (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type       TEXT NOT NULL CHECK (type IN ('contact', 'training', 'newsletter', 'workshop')),
  name       TEXT,
  email      TEXT NOT NULL,
  phone      TEXT,
  data       JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_form_submissions_type       ON form_submissions (type);
CREATE INDEX idx_form_submissions_created_at ON form_submissions (created_at DESC);
CREATE INDEX idx_form_submissions_email      ON form_submissions (email);

-- ── Site Settings ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS site_settings (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

-- ── Updated_at trigger ────────────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER pages_updated_at
  BEFORE UPDATE ON pages
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ── Row Level Security ────────────────────────────────────────
ALTER TABLE pages             ENABLE ROW LEVEL SECURITY;
ALTER TABLE seo_metadata      ENABLE ROW LEVEL SECURITY;
ALTER TABLE navigation        ENABLE ROW LEVEL SECURITY;
ALTER TABLE faqs              ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials      ENABLE ROW LEVEL SECURITY;
ALTER TABLE resources         ENABLE ROW LEVEL SECURITY;
ALTER TABLE workshops         ENABLE ROW LEVEL SECURITY;
ALTER TABLE form_submissions  ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings     ENABLE ROW LEVEL SECURITY;

-- Public read access for published content
CREATE POLICY "Public read pages"         ON pages            FOR SELECT USING (status = 'published');
CREATE POLICY "Public read navigation"    ON navigation       FOR SELECT USING (TRUE);
CREATE POLICY "Public read faqs"          ON faqs             FOR SELECT USING (published = TRUE);
CREATE POLICY "Public read testimonials"  ON testimonials     FOR SELECT USING (published = TRUE);
CREATE POLICY "Public read resources"     ON resources        FOR SELECT USING (published_at IS NOT NULL AND published_at <= NOW());
CREATE POLICY "Public read workshops"     ON workshops        FOR SELECT USING (published = TRUE);
CREATE POLICY "Public read site_settings" ON site_settings    FOR SELECT USING (TRUE);
CREATE POLICY "Public read seo_metadata"  ON seo_metadata     FOR SELECT USING (TRUE);

-- Form submissions: insert only from public, no read
CREATE POLICY "Public insert form_submissions" ON form_submissions FOR INSERT WITH CHECK (TRUE);

-- ── Seed Data ─────────────────────────────────────────────────
INSERT INTO site_settings (key, value) VALUES
  ('site_name',        'Cygnet Institute of Personal Financial Literacy'),
  ('contact_email',    'info@cygnetinstitute.org'),
  ('donation_url',     'https://givebutter.com/cygnetinstitute'),
  ('ein',              '00-0000000'),
  ('nonprofit_status', '501(c)(3)')
ON CONFLICT (key) DO NOTHING;

INSERT INTO navigation (label, url, "order", location) VALUES
  ('Veterans Training',  '/veterans-training',   1, 'header'),
  ('LQFM Approach',      '/three-pillars-lqfm',  2, 'header'),
  ('Training Pathway',   '/lqfa-pathway',        3, 'header'),
  ('Workshops',          '/workshops',           4, 'header'),
  ('About',              '/about',               5, 'header'),
  ('Donate',             '/donate',              6, 'header'),
  ('About',              '/about',               1, 'footer'),
  ('Contact',            '/contact',             2, 'footer'),
  ('FAQ',                '/faq',                 3, 'footer'),
  ('Privacy Policy',     '/privacy',             4, 'footer'),
  ('Accessibility',      '/accessibility',       5, 'footer')
ON CONFLICT DO NOTHING;

INSERT INTO faqs (question, answer, "order", category, published) VALUES
  ('What is Cygnet Institute?',               'Cygnet Institute of Personal Financial Literacy is a 501(c)(3) nonprofit providing financial literacy training, financial advisor training, and veteran career transition education through the LQFM approach.',                                                   1, 'General',       TRUE),
  ('Is Cygnet Institute a nonprofit?',        'Yes. Cygnet Institute is a 501(c)(3) tax-exempt nonprofit organization. Donations are tax-deductible to the extent permitted by law.',                                                                                                                   2, 'General',       TRUE),
  ('What is LQFM?',                           'LQFM stands for Lifestyle Quality Financial Management — a comprehensive, cash-flow-centered financial planning approach built on three pillars: coordination of all financial domains, cash flow as the unifying thread, and complete plan transparency.', 3, 'LQFM & LQFA',  TRUE),
  ('What is LQFA?',                           'LQFA stands for Lifestyle Quality Financial Advisor — an advisor trained in the LQFM approach operating under a fee-based, fiduciary model.',                                                                                                            4, 'LQFM & LQFA',  TRUE),
  ('Who is the training for?',                'Our training is designed primarily for military veterans transitioning to civilian careers. We welcome all individuals interested in fee-based, fiduciary financial advisory careers.',                                                                    5, 'Training',      TRUE),
  ('How do veterans transition into this career?', 'Veterans apply to the LQFA training pathway, learn the LQFM process and fiduciary financial planning, deliver community workshops, and launch careers as fee-based financial advisors.',                                                            6, 'Training',      TRUE),
  ('How do donations support the mission?',   'Donations fund veteran training scholarships, community financial literacy workshops, and curriculum development. Cygnet Institute publishes annual Form 990 reports for full transparency.',                                                              7, 'General',       TRUE)
ON CONFLICT DO NOTHING;
