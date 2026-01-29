-- =========================
-- INDIA: Mortgage-focused institutions (HFC / NBFC)
-- =========================

-- Ensure NBFC/HFC institution type exists
INSERT OR IGNORE INTO institution_types (name, notes)
VALUES ('NBFC/HFC', 'Non-bank financial company / Housing finance company (India)');

-- 1) LIC Housing Finance
INSERT OR IGNORE INTO institutions
(name, home_country_jurisdiction_id, type_id, ownership, has_mortgage, notes)
SELECT
  'LIC Housing Finance Ltd',
  j.jurisdiction_id,
  t.type_id,
  'Public/State-linked',
  1,
  'Major Indian housing finance company; focused on retail mortgages'
FROM jurisdictions j, institution_types t
WHERE j.name='India' AND t.name='NBFC/HFC';

-- 2) PNB Housing Finance
INSERT OR IGNORE INTO institutions
(name, home_country_jurisdiction_id, type_id, ownership, has_mortgage, notes)
SELECT
  'PNB Housing Finance Ltd',
  j.jurisdiction_id,
  t.type_id,
  'Public/State-linked',
  1,
  'Large housing finance company; active in retail home loans and recovery'
FROM jurisdictions j, institution_types t
WHERE j.name='India' AND t.name='NBFC/HFC';


SELECT
  i.name,
  it.name AS institution_type,
  i.has_mortgage
FROM institutions i
JOIN institution_types it ON it.type_id = i.type_id
WHERE it.name='NBFC/HFC';


-- 3) Bajaj Housing Finance
INSERT OR IGNORE INTO institutions
(name, home_country_jurisdiction_id, type_id, ownership, has_mortgage, notes)
SELECT
  'Bajaj Housing Finance Ltd',
  j.jurisdiction_id,
  t.type_id,
  'Private',
  1,
  'Large private housing finance company; strong retail mortgage and LAP portfolio'
FROM jurisdictions j, institution_types t
WHERE j.name='India' AND t.name='NBFC/HFC';


SELECT
  i.name,
  it.name AS institution_type,
  i.ownership,
  i.has_mortgage
FROM institutions i
JOIN institution_types it ON it.type_id = i.type_id
WHERE it.name='NBFC/HFC'
ORDER BY i.name;
