-- =========================
-- EU (Region) + France + India
-- SQLite schema
-- =========================
PRAGMA foreign_keys = ON;

-- ---------- Core: Jurisdictions ----------
CREATE TABLE IF NOT EXISTS jurisdictions (
  jurisdiction_id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name                    TEXT NOT NULL UNIQUE,
  type                    TEXT NOT NULL CHECK (type IN ('REGION','COUNTRY')),
  parent_jurisdiction_id  INTEGER NULL,
  iso_code                TEXT NULL,
  currency_code           TEXT NULL,
  notes                   TEXT NULL,
  FOREIGN KEY (parent_jurisdiction_id) REFERENCES jurisdictions(jurisdiction_id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_jurisdictions_parent ON jurisdictions(parent_jurisdiction_id);

-- ---------- Regulators ----------
CREATE TABLE IF NOT EXISTS regulators (
  regulator_id     INTEGER PRIMARY KEY AUTOINCREMENT,
  name             TEXT NOT NULL,
  jurisdiction_id  INTEGER NOT NULL,
  level            TEXT NOT NULL CHECK (level IN ('EU','NATIONAL','GLOBAL')),
  scope            TEXT NOT NULL,
  notes            TEXT NULL,
  UNIQUE (name, jurisdiction_id),
  FOREIGN KEY (jurisdiction_id) REFERENCES jurisdictions(jurisdiction_id) ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS idx_regulators_jurisdiction ON regulators(jurisdiction_id);

-- ---------- Frameworks / Rules ----------
CREATE TABLE IF NOT EXISTS frameworks (
  framework_id     INTEGER PRIMARY KEY AUTOINCREMENT,
  name             TEXT NOT NULL UNIQUE,
  instrument_type  TEXT NOT NULL CHECK (instrument_type IN (
    'EU_REGULATION','EU_DIRECTIVE','GUIDELINE','NATIONAL_LAW','GLOBAL_STANDARD'
  )),
  topic            TEXT NOT NULL CHECK (topic IN (
    'CAPITAL','CONDUCT','AML','MORTGAGE','RECOVERY','DATA_PRIVACY','PAYMENTS','RESOLUTION','OTHER'
  )),
  summary          TEXT NULL
);

CREATE TABLE IF NOT EXISTS framework_applicability (
  framework_id        INTEGER NOT NULL,
  jurisdiction_id     INTEGER NOT NULL,
  effective_from      TEXT NULL, -- ISO date string
  status              TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE','REPLACED','PROPOSED')),
  implementation_note TEXT NULL,
  PRIMARY KEY (framework_id, jurisdiction_id),
  FOREIGN KEY (framework_id) REFERENCES frameworks(framework_id) ON DELETE CASCADE,
  FOREIGN KEY (jurisdiction_id) REFERENCES jurisdictions(jurisdiction_id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_framework_app_jurisdiction ON framework_applicability(jurisdiction_id);

-- ---------- Banking structure ----------
CREATE TABLE IF NOT EXISTS banking_structure_elements (
  element_id       INTEGER PRIMARY KEY AUTOINCREMENT,
  jurisdiction_id  INTEGER NOT NULL,
  category         TEXT NOT NULL,
  name             TEXT NOT NULL,
  description      TEXT NULL,
  implications     TEXT NULL,
  FOREIGN KEY (jurisdiction_id) REFERENCES jurisdictions(jurisdiction_id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_bse_jurisdiction ON banking_structure_elements(jurisdiction_id);

-- ---------- Institutions ----------
CREATE TABLE IF NOT EXISTS institution_types (
  type_id  INTEGER PRIMARY KEY AUTOINCREMENT,
  name     TEXT NOT NULL UNIQUE,
  notes    TEXT NULL
);

CREATE TABLE IF NOT EXISTS institutions (
  institution_id               INTEGER PRIMARY KEY AUTOINCREMENT,
  name                         TEXT NOT NULL,
  home_country_jurisdiction_id INTEGER NOT NULL,
  type_id                      INTEGER NOT NULL,
  ownership                    TEXT NULL,
  has_mortgage                 INTEGER NOT NULL DEFAULT 0 CHECK (has_mortgage IN (0,1)),
  notes                        TEXT NULL,
  UNIQUE (name, home_country_jurisdiction_id),
  FOREIGN KEY (home_country_jurisdiction_id) REFERENCES jurisdictions(jurisdiction_id) ON DELETE RESTRICT,
  FOREIGN KEY (type_id) REFERENCES institution_types(type_id) ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS idx_institutions_country ON institutions(home_country_jurisdiction_id);
CREATE INDEX IF NOT EXISTS idx_institutions_type ON institutions(type_id);

CREATE TABLE IF NOT EXISTS institution_presence_yearly (
  institution_id     INTEGER NOT NULL,
  year               INTEGER NOT NULL,
  branches_count     INTEGER NULL,
  digital_primary    INTEGER NULL CHECK (digital_primary IN (0,1)),
  customers_millions REAL NULL,
  PRIMARY KEY (institution_id, year),
  FOREIGN KEY (institution_id) REFERENCES institutions(institution_id) ON DELETE CASCADE
);

-- ---------- Mortgage domain ----------
CREATE TABLE IF NOT EXISTS origination_channels (
  channel_id  INTEGER PRIMARY KEY AUTOINCREMENT,
  name        TEXT NOT NULL UNIQUE,
  notes       TEXT NULL
);

CREATE TABLE IF NOT EXISTS mortgage_products (
  product_id              INTEGER PRIMARY KEY AUTOINCREMENT,
  jurisdiction_id         INTEGER NOT NULL,
  product_name            TEXT NOT NULL,
  rate_type               TEXT NULL,
  typical_tenor_min_years INTEGER NULL,
  typical_tenor_max_years INTEGER NULL,
  prepayment_rules        TEXT NULL,
  portability_rules       TEXT NULL,
  notes                   TEXT NULL,
  UNIQUE (jurisdiction_id, product_name),
  FOREIGN KEY (jurisdiction_id) REFERENCES jurisdictions(jurisdiction_id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_mortgage_products_jurisdiction ON mortgage_products(jurisdiction_id);

CREATE TABLE IF NOT EXISTS mortgage_marketing_practices (
  practice_id          INTEGER PRIMARY KEY AUTOINCREMENT,
  jurisdiction_id      INTEGER NOT NULL,
  channel_id           INTEGER NOT NULL,
  practice             TEXT NOT NULL,
  disclosures_required TEXT NULL,
  restricted_practices TEXT NULL,
  notes                TEXT NULL,
  FOREIGN KEY (jurisdiction_id) REFERENCES jurisdictions(jurisdiction_id) ON DELETE CASCADE,
  FOREIGN KEY (channel_id) REFERENCES origination_channels(channel_id) ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS idx_marketing_jurisdiction ON mortgage_marketing_practices(jurisdiction_id);

CREATE TABLE IF NOT EXISTS underwriting_criteria (
  criteria_id             INTEGER PRIMARY KEY AUTOINCREMENT,
  jurisdiction_id         INTEGER NOT NULL,
  metric                  TEXT NOT NULL,
  typical_range_or_policy TEXT NULL,
  verification_methods    TEXT NULL,
  notes                   TEXT NULL,
  FOREIGN KEY (jurisdiction_id) REFERENCES jurisdictions(jurisdiction_id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_underwriting_jurisdiction ON underwriting_criteria(jurisdiction_id);

-- ---------- Servicing / Delinquency / Recovery ----------
CREATE TABLE IF NOT EXISTS delinquency_stages (
  stage_id    INTEGER PRIMARY KEY AUTOINCREMENT,
  name        TEXT NOT NULL UNIQUE,
  description TEXT NULL
);

CREATE TABLE IF NOT EXISTS servicing_practices (
  servicing_id     INTEGER PRIMARY KEY AUTOINCREMENT,
  jurisdiction_id  INTEGER NOT NULL,
  topic            TEXT NOT NULL,
  practice_summary TEXT NOT NULL,
  notes            TEXT NULL,
  FOREIGN KEY (jurisdiction_id) REFERENCES jurisdictions(jurisdiction_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS recovery_tools (
  tool_id                         INTEGER PRIMARY KEY AUTOINCREMENT,
  jurisdiction_id                 INTEGER NOT NULL,
  tool_name                       TEXT NOT NULL,
  preconditions                   TEXT NULL,
  typical_timeline                TEXT NULL,
  consumer_protection_constraints TEXT NULL,
  notes                           TEXT NULL,
  UNIQUE (jurisdiction_id, tool_name),
  FOREIGN KEY (jurisdiction_id) REFERENCES jurisdictions(jurisdiction_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS mortgage_recovery_process (
  process_id             INTEGER PRIMARY KEY AUTOINCREMENT,
  jurisdiction_id        INTEGER NOT NULL,
  stage_id               INTEGER NOT NULL,
  allowed_actions        TEXT NULL,
  required_notices       TEXT NULL,
  escalation_path        TEXT NULL,
  documentation_required TEXT NULL,
  UNIQUE (jurisdiction_id, stage_id),
  FOREIGN KEY (jurisdiction_id) REFERENCES jurisdictions(jurisdiction_id) ON DELETE CASCADE,
  FOREIGN KEY (stage_id) REFERENCES delinquency_stages(stage_id) ON DELETE RESTRICT
);

-- ---------- Comparison layer ----------
CREATE TABLE IF NOT EXISTS comparison_projects (
  comparison_id INTEGER PRIMARY KEY AUTOINCREMENT,
  title         TEXT NOT NULL,
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS comparison_points (
  point_id           INTEGER PRIMARY KEY AUTOINCREMENT,
  comparison_id      INTEGER NOT NULL,
  topic              TEXT NOT NULL,
  eu_baseline        TEXT NULL,
  france_focus       TEXT NULL,
  india_view         TEXT NULL,
  key_differences    TEXT NULL,
  operational_impact TEXT NULL,
  confidence         TEXT NOT NULL DEFAULT 'MED',
  sources_notes      TEXT NULL,
  FOREIGN KEY (comparison_id) REFERENCES comparison_projects(comparison_id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_comp_points_comp ON comparison_points(comparison_id);
