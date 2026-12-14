-- =====================================================================
-- Schéma de la base de données du portail MEPDD (PostgreSQL ≥ 14)
-- Toutes les tables de contenu disposent d'un indicateur is_demo qui
-- permet d'identifier les contenus de démonstration à remplacer.
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS unaccent;

-- Utilisateurs de l'espace d'administration ---------------------------
CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  name          TEXT NOT NULL,
  email         TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role          TEXT NOT NULL CHECK (role IN ('administrateur', 'editeur', 'gestionnaire')),
  active        BOOLEAN NOT NULL DEFAULT TRUE,
  token_version INTEGER NOT NULL DEFAULT 0,
  last_login_at TIMESTAMPTZ,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Tentatives de connexion (limitation de débit et verrouillage) -------
CREATE TABLE IF NOT EXISTS login_attempts (
  id         SERIAL PRIMARY KEY,
  identifier TEXT NOT NULL,
  ip         TEXT NOT NULL,
  success    BOOLEAN NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS login_attempts_lookup ON login_attempts (identifier, created_at);
CREATE INDEX IF NOT EXISTS login_attempts_ip ON login_attempts (ip, created_at);

-- Journal d'audit -----------------------------------------------------
CREATE TABLE IF NOT EXISTS audit_log (
  id         SERIAL PRIMARY KEY,
  user_id    INTEGER REFERENCES users(id) ON DELETE SET NULL,
  action     TEXT NOT NULL,
  entity     TEXT NOT NULL,
  entity_id  TEXT,
  details    TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Paramètres institutionnels (clé / valeur) ---------------------------
CREATE TABLE IF NOT EXISTS settings (
  key        TEXT PRIMARY KEY,
  value      TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Ministre (enregistrement unique) ------------------------------------
CREATE TABLE IF NOT EXISTS minister (
  id              INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  full_name       TEXT NOT NULL,
  title           TEXT NOT NULL,
  photo           TEXT,
  message_title   TEXT NOT NULL,
  message_excerpt TEXT NOT NULL,
  message_body    TEXT NOT NULL,
  biography       TEXT NOT NULL,
  is_placeholder  BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Menu de navigation --------------------------------------------------
CREATE TABLE IF NOT EXISTS menu_items (
  id          SERIAL PRIMARY KEY,
  parent_id   INTEGER REFERENCES menu_items(id) ON DELETE CASCADE,
  label       TEXT NOT NULL,
  href        TEXT NOT NULL,
  description TEXT,
  position    INTEGER NOT NULL DEFAULT 0,
  visible     BOOLEAN NOT NULL DEFAULT TRUE
);

-- Pages éditoriales ---------------------------------------------------
CREATE TABLE IF NOT EXISTS pages (
  id          SERIAL PRIMARY KEY,
  section     TEXT NOT NULL,
  slug        TEXT NOT NULL,
  title       TEXT NOT NULL,
  summary     TEXT NOT NULL DEFAULT '',
  body        TEXT NOT NULL DEFAULT '',
  image       TEXT,
  aside_title TEXT,
  aside_body  TEXT,
  position    INTEGER NOT NULL DEFAULT 0,
  published   BOOLEAN NOT NULL DEFAULT TRUE,
  is_demo     BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (section, slug)
);

-- Domaines d'intervention ---------------------------------------------
CREATE TABLE IF NOT EXISTS domains (
  id       SERIAL PRIMARY KEY,
  title    TEXT NOT NULL,
  text     TEXT NOT NULL,
  image    TEXT NOT NULL,
  href     TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0
);

-- Actualités, communiqués, discours -----------------------------------
CREATE TABLE IF NOT EXISTS news (
  id           SERIAL PRIMARY KEY,
  slug         TEXT NOT NULL UNIQUE,
  title        TEXT NOT NULL,
  category     TEXT NOT NULL,
  excerpt      TEXT NOT NULL,
  body         TEXT NOT NULL,
  image        TEXT,
  image_credit TEXT,
  location     TEXT,
  status       TEXT NOT NULL DEFAULT 'brouillon' CHECK (status IN ('brouillon', 'publie')),
  featured     BOOLEAN NOT NULL DEFAULT FALSE,
  is_demo      BOOLEAN NOT NULL DEFAULT FALSE,
  published_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  author_id    INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS news_listing ON news (status, published_at DESC);

-- Agenda et événements ------------------------------------------------
CREATE TABLE IF NOT EXISTS events (
  id          SERIAL PRIMARY KEY,
  title       TEXT NOT NULL,
  kind        TEXT NOT NULL CHECK (kind IN ('agenda', 'evenement')),
  starts_at   TIMESTAMPTZ NOT NULL,
  ends_at     TIMESTAMPTZ,
  location    TEXT,
  description TEXT NOT NULL DEFAULT '',
  published   BOOLEAN NOT NULL DEFAULT TRUE,
  is_demo     BOOLEAN NOT NULL DEFAULT FALSE
);

-- Projets et initiatives ----------------------------------------------
CREATE TABLE IF NOT EXISTS projects (
  id          SERIAL PRIMARY KEY,
  slug        TEXT NOT NULL UNIQUE,
  title       TEXT NOT NULL,
  theme       TEXT NOT NULL,
  summary     TEXT NOT NULL,
  context     TEXT NOT NULL DEFAULT '',
  objectives  TEXT NOT NULL DEFAULT '',
  zone        TEXT NOT NULL DEFAULT '',
  partners    TEXT NOT NULL DEFAULT '',
  activities  TEXT NOT NULL DEFAULT '',
  results     TEXT NOT NULL DEFAULT '',
  status      TEXT NOT NULL DEFAULT 'en-preparation' CHECK (status IN ('en-preparation', 'en-cours', 'acheve')),
  period      TEXT,
  image       TEXT,
  position    INTEGER NOT NULL DEFAULT 0,
  published   BOOLEAN NOT NULL DEFAULT TRUE,
  is_demo     BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Chiffres clés -------------------------------------------------------
CREATE TABLE IF NOT EXISTS stats (
  id          SERIAL PRIMARY KEY,
  label       TEXT NOT NULL,
  value       NUMERIC,
  unit        TEXT,
  description TEXT,
  source      TEXT,
  year        INTEGER,
  is_official BOOLEAN NOT NULL DEFAULT FALSE,
  position    INTEGER NOT NULL DEFAULT 0
);

-- Médiathèque (photos et vidéos) --------------------------------------
CREATE TABLE IF NOT EXISTS media (
  id         SERIAL PRIMARY KEY,
  kind       TEXT NOT NULL DEFAULT 'photo' CHECK (kind IN ('photo', 'video')),
  title      TEXT NOT NULL,
  caption    TEXT,
  category   TEXT NOT NULL,
  src        TEXT,
  video_url  TEXT,
  credit     TEXT,
  taken_at   DATE,
  position   INTEGER NOT NULL DEFAULT 0,
  published  BOOLEAN NOT NULL DEFAULT TRUE,
  is_demo    BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Documentation -------------------------------------------------------
CREATE TABLE IF NOT EXISTS documents (
  id           SERIAL PRIMARY KEY,
  title        TEXT NOT NULL,
  category     TEXT NOT NULL,
  description  TEXT NOT NULL DEFAULT '',
  reference    TEXT,
  published_on DATE NOT NULL DEFAULT CURRENT_DATE,
  file_path    TEXT NOT NULL,
  file_format  TEXT NOT NULL DEFAULT 'PDF',
  file_size    INTEGER NOT NULL DEFAULT 0,
  downloads    INTEGER NOT NULL DEFAULT 0,
  published    BOOLEAN NOT NULL DEFAULT TRUE,
  is_demo      BOOLEAN NOT NULL DEFAULT FALSE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Messages reçus via le formulaire de contact -------------------------
CREATE TABLE IF NOT EXISTS messages (
  id         SERIAL PRIMARY KEY,
  name       TEXT NOT NULL,
  email      TEXT NOT NULL,
  phone      TEXT,
  subject    TEXT NOT NULL,
  service    TEXT NOT NULL,
  body       TEXT NOT NULL,
  ip         TEXT,
  status     TEXT NOT NULL DEFAULT 'nouveau' CHECK (status IN ('nouveau', 'en-cours', 'traite')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
