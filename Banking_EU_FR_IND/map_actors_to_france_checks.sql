-- ==========================================================
-- Auto-map actors to France checks using keyword rules
-- Safe to run multiple times (INSERT OR IGNORE + UNIQUE)
-- ==========================================================

-- Helper: fetch ids using subqueries

-- BANK as default owner for all France checks (primary owner)
INSERT OR IGNORE INTO mortgage_check_actors(check_id, actor_id, role_id, is_primary, notes)
SELECT
  c.check_id,
  a.actor_id,
  r.role_id,
  1 AS is_primary,
  'Default: lender owns the control'
FROM mortgage_phase_checks c
JOIN jurisdictions j ON j.jurisdiction_id = c.jurisdiction_id AND j.name='France'
JOIN actors a ON a.actor_name='Bank (Lender)' AND a.jurisdiction_id=j.jurisdiction_id
JOIN actor_roles r ON r.role_name='Owner';

-- NOTAIRE: checks that mention notary / deed / funds release
INSERT OR IGNORE INTO mortgage_check_actors(check_id, actor_id, role_id, is_primary, notes)
SELECT
  c.check_id,
  a.actor_id,
  r.role_id,
  1,
  'Notary-led execution'
FROM mortgage_phase_checks c
JOIN jurisdictions j ON j.jurisdiction_id=c.jurisdiction_id AND j.name='France'
JOIN actors a ON a.actor_name='Notaire' AND a.jurisdiction_id=j.jurisdiction_id
JOIN actor_roles r ON r.role_name='Executor'
WHERE lower(c.check_name) LIKE '%notary%'
   OR lower(c.check_name) LIKE '%notaire%'
   OR lower(c.check_name) LIKE '%deed%'
   OR lower(c.check_name) LIKE '%fund%release%';

-- LAND REGISTRY: lien/registration/perfection
INSERT OR IGNORE INTO mortgage_check_actors(check_id, actor_id, role_id, is_primary, notes)
SELECT
  c.check_id,
  a.actor_id,
  r.role_id,
  1,
  'Registry perfection'
FROM mortgage_phase_checks c
JOIN jurisdictions j ON j.jurisdiction_id=c.jurisdiction_id AND j.name='France'
JOIN actors a ON a.actor_name='Land Registry (Service de publicité foncière)' AND a.jurisdiction_id=j.jurisdiction_id
JOIN actor_roles r ON r.role_name='Executor'
WHERE lower(c.check_name) LIKE '%lien%'
   OR lower(c.check_name) LIKE '%register%'
   OR lower(c.check_name) LIKE '%registration%'
   OR lower(c.check_name) LIKE '%perfection%'
   OR lower(c.check_name) LIKE '%registry%';

-- HCSF: checks that mention HCSF / DSTI / maturity cap
INSERT OR IGNORE INTO mortgage_check_actors(check_id, actor_id, role_id, is_primary, notes)
SELECT
  c.check_id,
  a.actor_id,
  r.role_id,
  0,
  'Macroprudential oversight'
FROM mortgage_phase_checks c
JOIN jurisdictions j ON j.jurisdiction_id=c.jurisdiction_id AND j.name='France'
JOIN actors a ON a.actor_name='HCSF' AND a.jurisdiction_id=j.jurisdiction_id
JOIN actor_roles r ON r.role_name='Oversight'
WHERE lower(c.check_name) LIKE '%hcsf%'
   OR lower(c.check_name) LIKE '%dsti%'
   OR lower(c.check_name) LIKE '%maturity%';

-- BANQUE DE FRANCE: FICP/FCC/usury
INSERT OR IGNORE INTO mortgage_check_actors(check_id, actor_id, role_id, is_primary, notes)
SELECT
  c.check_id,
  a.actor_id,
  r.role_id,
  0,
  'Ecosystem / reference data / incident files'
FROM mortgage_phase_checks c
JOIN jurisdictions j ON j.jurisdiction_id=c.jurisdiction_id AND j.name='France'
JOIN actors a ON a.actor_name='Banque de France' AND a.jurisdiction_id=j.jurisdiction_id
JOIN actor_roles r ON r.role_name='Oversight'
WHERE lower(c.check_name) LIKE '%ficp%'
   OR lower(c.check_name) LIKE '%fcc%'
   OR lower(c.check_name) LIKE '%usury%'
   OR lower(c.check_name) LIKE '%taux d’usure%'
   OR lower(c.check_name) LIKE '%taux%usure%';

-- ACPR: prudential supervision (tag as oversight on key compliance controls)
INSERT OR IGNORE INTO mortgage_check_actors(check_id, actor_id, role_id, is_primary, notes)
SELECT
  c.check_id,
  a.actor_id,
  r.role_id,
  0,
  'Prudential supervision'
FROM mortgage_phase_checks c
JOIN jurisdictions j ON j.jurisdiction_id=c.jurisdiction_id AND j.name='France'
JOIN actors a ON a.actor_name='ACPR' AND a.jurisdiction_id=j.jurisdiction_id
JOIN actor_roles r ON r.role_name='Oversight'
WHERE lower(c.check_category) IN ('compliance','kyc/aml','governance');

-- COURT & BAILIFF: legal escalation / enforcement / eviction / trêve hivernale
INSERT OR IGNORE INTO mortgage_check_actors(check_id, actor_id, role_id, is_primary, notes)
SELECT
  c.check_id,
  a.actor_id,
  r.role_id,
  1,
  'Judicial enforcement'
FROM mortgage_phase_checks c
JOIN jurisdictions j ON j.jurisdiction_id=c.jurisdiction_id AND j.name='France'
JOIN actors a ON a.actor_name='Court (Judicial)' AND a.jurisdiction_id=j.jurisdiction_id
JOIN actor_roles r ON r.role_name='Executor'
WHERE lower(c.check_name) LIKE '%court%'
   OR lower(c.check_name) LIKE '%judicial%'
   OR lower(c.check_name) LIKE '%legal escalation%'
   OR lower(c.check_name) LIKE '%enforcement%';

INSERT OR IGNORE INTO mortgage_check_actors(check_id, actor_id, role_id, is_primary, notes)
SELECT
  c.check_id,
  a.actor_id,
  r.role_id,
  1,
  'Bailiff action'
FROM mortgage_phase_checks c
JOIN jurisdictions j ON j.jurisdiction_id=c.jurisdiction_id AND j.name='France'
JOIN actors a ON a.actor_name='Bailiff (Commissaire de justice)' AND a.jurisdiction_id=j.jurisdiction_id
JOIN actor_roles r ON r.role_name='Executor'
WHERE lower(c.check_name) LIKE '%bailiff%'
   OR lower(c.check_name) LIKE '%huissier%'
   OR lower(c.check_name) LIKE '%commissaire%justice%'
   OR lower(c.check_name) LIKE '%trêve%'
   OR lower(c.check_name) LIKE '%winter%';

   
   SELECT
  jurisdiction,
  phase_order,
  phase_name,
  check_order,
  check_name,
  actor_name,
  role_name,
  is_primary
FROM vw_mortgage_checks_with_actors
WHERE jurisdiction='France'
ORDER BY phase_order, check_order, is_primary DESC, actor_name;
