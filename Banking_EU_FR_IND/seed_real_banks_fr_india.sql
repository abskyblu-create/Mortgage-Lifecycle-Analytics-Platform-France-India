-- =========================
-- REAL BANKS: France (focus) + India
-- Requires: jurisdictions + institution_types already seeded
-- =========================

-- ---------- France ----------
INSERT OR IGNORE INTO institutions
(name, home_country_jurisdiction_id, type_id, ownership, has_mortgage, notes)
SELECT
  'BNP Paribas',
  j.jurisdiction_id,
  t.type_id,
  'Private',
  1,
  'Major French universal bank'
FROM jurisdictions j, institution_types t
WHERE j.name='France' AND t.name='Universal Bank';

INSERT OR IGNORE INTO institutions
(name, home_country_jurisdiction_id, type_id, ownership, has_mortgage, notes)
SELECT
  'Crédit Agricole',
  j.jurisdiction_id,
  t.type_id,
  'Cooperative/Mutual',
  1,
  'Major French banking group with cooperative roots'
FROM jurisdictions j, institution_types t
WHERE j.name='France' AND t.name='Cooperative Bank';

INSERT OR IGNORE INTO institutions
(name, home_country_jurisdiction_id, type_id, ownership, has_mortgage, notes)
SELECT
  'Groupe BPCE',
  j.jurisdiction_id,
  t.type_id,
  'Cooperative/Mutual',
  1,
  'Group including Banque Populaire & Caisse d’Epargne networks'
FROM jurisdictions j, institution_types t
WHERE j.name='France' AND t.name='Cooperative Bank';

INSERT OR IGNORE INTO institutions
(name, home_country_jurisdiction_id, type_id, ownership, has_mortgage, notes)
SELECT
  'Société Générale',
  j.jurisdiction_id,
  t.type_id,
  'Private',
  1,
  'Major French universal bank'
FROM jurisdictions j, institution_types t
WHERE j.name='France' AND t.name='Universal Bank';

INSERT OR IGNORE INTO institutions
(name, home_country_jurisdiction_id, type_id, ownership, has_mortgage, notes)
SELECT
  'La Banque Postale',
  j.jurisdiction_id,
  t.type_id,
  'Public/State-linked',
  1,
  'French retail bank with public service roots'
FROM jurisdictions j, institution_types t
WHERE j.name='France' AND t.name='Savings Bank';


-- ---------- India ----------
INSERT OR IGNORE INTO institutions
(name, home_country_jurisdiction_id, type_id, ownership, has_mortgage, notes)
SELECT
  'State Bank of India (SBI)',
  j.jurisdiction_id,
  t.type_id,
  'Public',
  1,
  'Largest Indian public sector bank'
FROM jurisdictions j, institution_types t
WHERE j.name='India' AND t.name='Universal Bank';

INSERT OR IGNORE INTO institutions
(name, home_country_jurisdiction_id, type_id, ownership, has_mortgage, notes)
SELECT
  'HDFC Bank',
  j.jurisdiction_id,
  t.type_id,
  'Private',
  1,
  'Largest Indian private sector bank (by market cap in recent years)'
FROM jurisdictions j, institution_types t
WHERE j.name='India' AND t.name='Universal Bank';

INSERT OR IGNORE INTO institutions
(name, home_country_jurisdiction_id, type_id, ownership, has_mortgage, notes)
SELECT
  'ICICI Bank',
  j.jurisdiction_id,
  t.type_id,
  'Private',
  1,
  'Major Indian private sector bank'
FROM jurisdictions j, institution_types t
WHERE j.name='India' AND t.name='Universal Bank';

INSERT OR IGNORE INTO institutions
(name, home_country_jurisdiction_id, type_id, ownership, has_mortgage, notes)
SELECT
  'Axis Bank',
  j.jurisdiction_id,
  t.type_id,
  'Private',
  1,
  'Major Indian private sector bank'
FROM jurisdictions j, institution_types t
WHERE j.name='India' AND t.name='Universal Bank';

INSERT OR IGNORE INTO institutions
(name, home_country_jurisdiction_id, type_id, ownership, has_mortgage, notes)
SELECT
  'Kotak Mahindra Bank',
  j.jurisdiction_id,
  t.type_id,
  'Private',
  1,
  'Major Indian private sector bank'
FROM jurisdictions j, institution_types t
WHERE j.name='India' AND t.name='Universal Bank';

SELECT
  j.name AS country,
  i.name AS institution,
  it.name AS institution_type,
  i.ownership,
  i.has_mortgage
FROM institutions i
JOIN jurisdictions j ON j.jurisdiction_id = i.home_country_jurisdiction_id
JOIN institution_types it ON it.type_id = i.type_id
ORDER BY country, institution;
