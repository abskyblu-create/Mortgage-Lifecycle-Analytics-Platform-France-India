-- =========================
-- Wise (EU payments fintech; not a bank)
-- =========================

-- Add Belgium (EU member) if not already present
INSERT OR IGNORE INTO jurisdictions (name, type, parent_jurisdiction_id, iso_code, currency_code, notes)
SELECT 'Belgium', 'COUNTRY', j.jurisdiction_id, 'BE', 'EUR',
       'EU member state; home of Wise Europe SA/NV'
FROM jurisdictions j
WHERE j.name = 'EU';

-- Add a more accurate institution type for Wise
INSERT OR IGNORE INTO institution_types (name, notes)
VALUES ('Payments Fintech', 'Payment institution / money transfer fintech (not a bank)');

-- Insert Wise EU entity
INSERT OR IGNORE INTO institutions
(name, home_country_jurisdiction_id, type_id, ownership, has_mortgage, notes)
SELECT
  'Wise Europe SA/NV',
  j.jurisdiction_id,
  t.type_id,
  'Public (Wise PLC group)',
  0,
  'EU entity: authorised payment institution supervised by National Bank of Belgium; EEA passporting.'
FROM jurisdictions j, institution_types t
WHERE j.name='Belgium' AND t.name='Payments Fintech';


SELECT
  jc.name AS home_country,
  i.name,
  it.name AS institution_type,
  i.has_mortgage
FROM institutions i
JOIN jurisdictions jc ON jc.jurisdiction_id = i.home_country_jurisdiction_id
JOIN institution_types it ON it.type_id = i.type_id
WHERE i.name LIKE 'Wise%' OR i.name LIKE 'Revolut%' OR i.name LIKE 'N26%'
ORDER BY i.name;


-- =========================
-- Qonto (France) - Payment institution (not a bank)
-- =========================

-- Ensure Payments Fintech type exists (safe to re-run)
INSERT OR IGNORE INTO institution_types (name, notes)
VALUES ('Payments Fintech', 'Payment institution / money transfer fintech (not a bank)');

-- Insert Qonto legal entity (trade name Qonto = Olinda SAS)
INSERT OR IGNORE INTO institutions
(name, home_country_jurisdiction_id, type_id, ownership, has_mortgage, notes)
SELECT
  'Qonto (Olinda SAS)',
  j.jurisdiction_id,
  t.type_id,
  'Private',
  0,
  'French payment institution supervised by ACPR (Banque de France).'
FROM jurisdictions j, institution_types t
WHERE j.name='France' AND t.name='Payments Fintech';


SELECT
  jc.name AS home_country,
  i.name,
  it.name AS institution_type
FROM institutions i
JOIN jurisdictions jc ON jc.jurisdiction_id = i.home_country_jurisdiction_id
JOIN institution_types it ON it.type_id = i.type_id
WHERE i.name LIKE 'Qonto%'
ORDER BY i.name;


-- =========================
-- INDIA Fintech / Digital Banking Anchors
-- =========================

-- 1) Add institution type: Payments Bank (licensed bank category in India)
INSERT OR IGNORE INTO institution_types (name, notes)
VALUES ('Payments Bank', 'RBI-licensed payments bank (limited banking model)');

-- 2) Insert Airtel Payments Bank
INSERT OR IGNORE INTO institutions
(name, home_country_jurisdiction_id, type_id, ownership, has_mortgage, notes)
SELECT
  'Airtel Payments Bank Limited',
  j.jurisdiction_id,
  t.type_id,
  'Private',
  0,
  'RBI-licensed payments bank'
FROM jurisdictions j, institution_types t
WHERE j.name='India' AND t.name='Payments Bank';

-- 3) Insert India Post Payments Bank (IPPB)
INSERT OR IGNORE INTO institutions
(name, home_country_jurisdiction_id, type_id, ownership, has_mortgage, notes)
SELECT
  'India Post Payments Bank (IPPB)',
  j.jurisdiction_id,
  t.type_id,
  'Public',
  0,
  '100% Government of India-owned payments bank under Department of Posts'
FROM jurisdictions j, institution_types t
WHERE j.name='India' AND t.name='Payments Bank';

-- 4) Insert Paytm Payments Bank (important case study; note restrictions)
INSERT OR IGNORE INTO institutions
(name, home_country_jurisdiction_id, type_id, ownership, has_mortgage, notes)
SELECT
  'Paytm Payments Bank',
  j.jurisdiction_id,
  t.type_id,
  'Private',
  0,
  'Payments bank; RBI imposed restrictions from 2024 due to supervisory concerns'
FROM jurisdictions j, institution_types t
WHERE j.name='India' AND t.name='Payments Bank';


SELECT
  jc.name AS home_country,
  i.name,
  it.name AS institution_type,
  i.ownership,
  i.has_mortgage
FROM institutions i
JOIN jurisdictions jc ON jc.jurisdiction_id = i.home_country_jurisdiction_id
JOIN institution_types it ON it.type_id = i.type_id
WHERE jc.name='India'
ORDER BY i.name;


-- =========================
-- INDIA: Razorpay (Payments Fintech, not a bank)
-- =========================

-- Ensure institution type exists (safe to re-run)
INSERT OR IGNORE INTO institution_types (name, notes)
VALUES ('Payments Fintech', 'Payment institution / payment services fintech (not a bank)');

-- Insert Razorpay
INSERT OR IGNORE INTO institutions
(name, home_country_jurisdiction_id, type_id, ownership, has_mortgage, notes)
SELECT
  'Razorpay',
  j.jurisdiction_id,
  t.type_id,
  'Private',
  0,
  'Indian payments fintech (payment gateway/collections stack). Not a bank; operates in RBI-regulated payments ecosystem.'
FROM jurisdictions j, institution_types t
WHERE j.name='India' AND t.name='Payments Fintech';


SELECT
  jc.name AS home_country,
  i.name,
  it.name AS institution_type,
  i.ownership
FROM institutions i
JOIN jurisdictions jc ON jc.jurisdiction_id = i.home_country_jurisdiction_id
JOIN institution_types it ON it.type_id = i.type_id
WHERE i.name='Razorpay';




