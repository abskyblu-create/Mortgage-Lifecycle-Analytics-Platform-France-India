-- =========================
-- EU + France Mortgage Specialists (accurate ecosystem entities)
-- =========================

-- 1) Add/ensure institution types (safe to re-run)
INSERT OR IGNORE INTO institution_types (name, notes)
VALUES ('Mortgage Guarantor', 'Specialist providing mortgage/loan guarantees (surety), not a bank');

INSERT OR IGNORE INTO institution_types (name, notes)
VALUES ('Mortgage Broker', 'Intermediary arranging mortgages with banks/lenders');

INSERT OR IGNORE INTO institution_types (name, notes)
VALUES ('Mortgage Credit Institution', 'Specialised mortgage bank/institution (common in some EU countries, e.g., Denmark)');

-- =========================
-- FRANCE: Mortgage ecosystem specialists
-- =========================

-- Crédit Logement (mortgage guarantee specialist)
INSERT OR IGNORE INTO institutions
(name, home_country_jurisdiction_id, type_id, ownership, has_mortgage, notes)
SELECT
  'Crédit Logement',
  j.jurisdiction_id,
  t.type_id,
  'Private (bank-owned consortium model)',
  0,
  'Major French mortgage guarantee (surety) provider used by banks; debt collection/recovery included in guarantee model.'
FROM jurisdictions j, institution_types t
WHERE j.name='France' AND t.name='Mortgage Guarantor';

-- CAFPI (mortgage broker)
INSERT OR IGNORE INTO institutions
(name, home_country_jurisdiction_id, type_id, ownership, has_mortgage, notes)
SELECT
  'CAFPI',
  j.jurisdiction_id,
  t.type_id,
  'Private',
  0,
  'Major French mortgage broker (courtier) connecting borrowers to multiple banks; negotiates mortgage rates.'
FROM jurisdictions j, institution_types t
WHERE j.name='France' AND t.name='Mortgage Broker';


-- =========================
-- EU: Denmark mortgage credit institutions (specialised mortgage banks)
-- =========================

-- Add Denmark as EU member jurisdiction if not present
INSERT OR IGNORE INTO jurisdictions (name, type, parent_jurisdiction_id, iso_code, currency_code, notes)
SELECT 'Denmark', 'COUNTRY', j.jurisdiction_id, 'DK', 'DKK',
       'EU member state; specialised mortgage credit institutions are a core part of housing finance'
FROM jurisdictions j
WHERE j.name = 'EU';

-- Nykredit Realkredit (specialised mortgage institution)
INSERT OR IGNORE INTO institutions
(name, home_country_jurisdiction_id, type_id, ownership, has_mortgage, notes)
SELECT
  'Nykredit Realkredit',
  j.jurisdiction_id,
  t.type_id,
  'Private/Mutual-group',
  1,
  'Danish specialised mortgage credit institution; cornerstone of Danish covered-bond mortgage model.'
FROM jurisdictions j, institution_types t
WHERE j.name='Denmark' AND t.name='Mortgage Credit Institution';

-- Realkredit Danmark
INSERT OR IGNORE INTO institutions
(name, home_country_jurisdiction_id, type_id, ownership, has_mortgage, notes)
SELECT
  'Realkredit Danmark',
  j.jurisdiction_id,
  t.type_id,
  'Private',
  1,
  'Danish specialised mortgage credit institution.'
FROM jurisdictions j, institution_types t
WHERE j.name='Denmark' AND t.name='Mortgage Credit Institution';

-- Nordea Kredit
INSERT OR IGNORE INTO institutions
(name, home_country_jurisdiction_id, type_id, ownership, has_mortgage, notes)
SELECT
  'Nordea Kredit',
  j.jurisdiction_id,
  t.type_id,
  'Private',
  1,
  'Danish specialised mortgage credit institution.'
FROM jurisdictions j, institution_types t
WHERE j.name='Denmark' AND t.name='Mortgage Credit Institution';

-- Jyske Realkredit
INSERT OR IGNORE INTO institutions
(name, home_country_jurisdiction_id, type_id, ownership, has_mortgage, notes)
SELECT
  'Jyske Realkredit',
  j.jurisdiction_id,
  t.type_id,
  'Private',
  1,
  'Danish specialised mortgage credit institution.'
FROM jurisdictions j, institution_types t
WHERE j.name='Denmark' AND t.name='Mortgage Credit Institution';

-- DLR Kredit (often included among Danish mortgage credit institutions)
INSERT OR IGNORE INTO institutions
(name, home_country_jurisdiction_id, type_id, ownership, has_mortgage, notes)
SELECT
  'DLR Kredit',
  j.jurisdiction_id,
  t.type_id,
  'Private/Cooperative-linked',
  1,
  'Danish specialised mortgage credit institution (commonly listed in sector overviews).'
FROM jurisdictions j, institution_types t
WHERE j.name='Denmark' AND t.name='Mortgage Credit Institution';


SELECT
  jc.name AS home_country,
  i.name,
  it.name AS institution_type,
  i.has_mortgage
FROM institutions i
JOIN jurisdictions jc ON jc.jurisdiction_id = i.home_country_jurisdiction_id
JOIN institution_types it ON it.type_id = i.type_id
WHERE jc.name IN ('France','Denmark')
ORDER BY jc.name, it.name, i.name;
