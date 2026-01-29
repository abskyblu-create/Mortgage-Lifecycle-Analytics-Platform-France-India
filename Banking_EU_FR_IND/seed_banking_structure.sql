-- =========================
-- EU Banking Structure (Baseline)
-- =========================
INSERT OR IGNORE INTO banking_structure_elements
(jurisdiction_id, category, name, description, implications)
SELECT jurisdiction_id,
       'Supervision Model',
       'Banking Union',
       'Single Supervisory Mechanism and Single Resolution Mechanism for significant banks',
       'Centralised supervision for large banks; harmonised prudential rules'
FROM jurisdictions WHERE name = 'EU';

INSERT OR IGNORE INTO banking_structure_elements
(jurisdiction_id, category, name, description, implications)
SELECT jurisdiction_id,
       'Bank Types',
       'Universal Banks and Cooperative Banks',
       'EU banking landscape dominated by universal banks with strong cooperative sector',
       'Large balance sheets; mortgages are core retail products'
FROM jurisdictions WHERE name = 'EU';

-- =========================
-- France Banking Structure
-- =========================
INSERT OR IGNORE INTO banking_structure_elements
(jurisdiction_id, category, name, description, implications)
SELECT jurisdiction_id,
       'Licensing',
       'ACPR Banking License',
       'Banks and lenders must be licensed and supervised by ACPR',
       'Strict entry requirements; strong consumer protection'
FROM jurisdictions WHERE name = 'France';

INSERT OR IGNORE INTO banking_structure_elements
(jurisdiction_id, category, name, description, implications)
SELECT jurisdiction_id,
       'Distribution Model',
       'Branch + Broker Hybrid',
       'Mortgage distribution via branches and independent brokers',
       'Brokers play a significant role in mortgage origination'
FROM jurisdictions WHERE name = 'France';

-- =========================
-- India Banking Structure
-- =========================
INSERT OR IGNORE INTO banking_structure_elements
(jurisdiction_id, category, name, description, implications)
SELECT jurisdiction_id,
       'Bank Types',
       'Public, Private, RRBs, Cooperative Banks',
       'Highly diversified banking structure with strong public sector presence',
       'Government ownership influences credit and recovery practices'
FROM jurisdictions WHERE name = 'India';

INSERT OR IGNORE INTO banking_structure_elements
(jurisdiction_id, category, name, description, implications)
SELECT jurisdiction_id,
       'Non-Bank Lenders',
       'NBFCs and Housing Finance Companies (HFCs)',
       'Large role of non-bank lenders in housing finance',
       'Higher risk tolerance; faster recovery tools available'
FROM jurisdictions WHERE name = 'India';


SELECT j.name AS jurisdiction, b.category, b.name
FROM banking_structure_elements b
JOIN jurisdictions j ON j.jurisdiction_id = b.jurisdiction_id
ORDER BY j.name;
