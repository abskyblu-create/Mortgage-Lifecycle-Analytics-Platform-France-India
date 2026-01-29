-- ==========================================================
-- Actors model: who participates in each mortgage control/check
-- ==========================================================

CREATE TABLE IF NOT EXISTS actors (
  actor_id     INTEGER PRIMARY KEY AUTOINCREMENT,
  actor_name   TEXT NOT NULL,
  actor_type   TEXT NOT NULL,         -- e.g., Bank, Regulator, Legal, Registry, Intermediary
  jurisdiction_id INTEGER NULL,       -- NULL means cross-jurisdiction (EU-level concept)
  notes        TEXT NULL,
  UNIQUE(actor_name, jurisdiction_id)
);

CREATE TABLE IF NOT EXISTS actor_roles (
  role_id    INTEGER PRIMARY KEY AUTOINCREMENT,
  role_name  TEXT NOT NULL UNIQUE,    -- e.g., Owner, Validator, Executor, Oversight, Intermediary
  description TEXT NULL
);

-- Many-to-many mapping between mortgage checks and actors
CREATE TABLE IF NOT EXISTS mortgage_check_actors (
  mapping_id  INTEGER PRIMARY KEY AUTOINCREMENT,
  check_id    INTEGER NOT NULL,
  actor_id    INTEGER NOT NULL,
  role_id     INTEGER NOT NULL,
  is_primary  INTEGER NOT NULL DEFAULT 0,  -- 1 = primary actor for that check
  notes       TEXT NULL,
  UNIQUE(check_id, actor_id, role_id),
  FOREIGN KEY (check_id) REFERENCES mortgage_phase_checks(check_id) ON DELETE CASCADE,
  FOREIGN KEY (actor_id) REFERENCES actors(actor_id) ON DELETE CASCADE,
  FOREIGN KEY (role_id) REFERENCES actor_roles(role_id) ON DELETE RESTRICT
);

CREATE INDEX IF NOT EXISTS idx_mca_check ON mortgage_check_actors(check_id);
CREATE INDEX IF NOT EXISTS idx_mca_actor ON mortgage_check_actors(actor_id);



-- ==========================================================
-- View: Mortgage checks with actor mapping
-- ==========================================================

CREATE VIEW IF NOT EXISTS vw_mortgage_checks_with_actors AS
SELECT
  j.name AS jurisdiction,
  p.phase_order,
  p.phase_name,
  c.check_order,
  c.check_name,
  c.check_category,
  c.is_mandatory,
  c.required_evidence,
  c.notes AS check_notes,

  a.actor_name,
  a.actor_type,
  r.role_name,
  m.is_primary,
  m.notes AS actor_notes

FROM mortgage_phase_checks c
JOIN jurisdictions j ON j.jurisdiction_id = c.jurisdiction_id
JOIN mortgage_lifecycle_phases p ON p.phase_id = c.phase_id
LEFT JOIN mortgage_check_actors m ON m.check_id = c.check_id
LEFT JOIN actors a ON a.actor_id = m.actor_id
LEFT JOIN actor_roles r ON r.role_id = m.role_id;

