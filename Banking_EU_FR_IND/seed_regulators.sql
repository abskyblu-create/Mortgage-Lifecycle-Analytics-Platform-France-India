-- =========================
-- EU Regulators
-- =========================
INSERT OR IGNORE INTO regulators (name, jurisdiction_id, level, scope, notes)
SELECT 'European Central Bank (SSM)', jurisdiction_id, 'EU',
       'Prudential supervision of significant banks',
       'Single Supervisory Mechanism'
FROM jurisdictions WHERE name = 'EU';

INSERT OR IGNORE INTO regulators (name, jurisdiction_id, level, scope, notes)
SELECT 'European Banking Authority (EBA)', jurisdiction_id, 'EU',
       'Banking regulation and technical standards',
       'Issues RTS/ITS and supervisory guidelines'
FROM jurisdictions WHERE name = 'EU';

INSERT OR IGNORE INTO regulators (name, jurisdiction_id, level, scope, notes)
SELECT 'Single Resolution Board (SRB)', jurisdiction_id, 'EU',
       'Bank resolution',
       'Handles resolution of failing banks'
FROM jurisdictions WHERE name = 'EU';

-- =========================
-- France Regulators
-- =========================
INSERT OR IGNORE INTO regulators (name, jurisdiction_id, level, scope, notes)
SELECT 'ACPR', jurisdiction_id, 'NATIONAL',
       'Prudential supervision and consumer conduct',
       'Supervises banks and insurers'
FROM jurisdictions WHERE name = 'France';

INSERT OR IGNORE INTO regulators (name, jurisdiction_id, level, scope, notes)
SELECT 'Banque de France', jurisdiction_id, 'NATIONAL',
       'Central banking and credit oversight',
       'Hosts credit registers and macro oversight'
FROM jurisdictions WHERE name = 'France';

INSERT OR IGNORE INTO regulators (name, jurisdiction_id, level, scope, notes)
SELECT 'CNIL', jurisdiction_id, 'NATIONAL',
       'Data protection and privacy',
       'French GDPR enforcement authority'
FROM jurisdictions WHERE name = 'France';

-- =========================
-- India Regulators
-- =========================
INSERT OR IGNORE INTO regulators (name, jurisdiction_id, level, scope, notes)
SELECT 'Reserve Bank of India (RBI)', jurisdiction_id, 'NATIONAL',
       'Banking and NBFC regulation',
       'Primary banking regulator'
FROM jurisdictions WHERE name = 'India';

INSERT OR IGNORE INTO regulators (name, jurisdiction_id, level, scope, notes)
SELECT 'National Housing Bank (NHB)', jurisdiction_id, 'NATIONAL',
       'Housing finance supervision',
       'Regulates housing finance companies'
FROM jurisdictions WHERE name = 'India';

INSERT OR IGNORE INTO regulators (name, jurisdiction_id, level, scope, notes)
SELECT 'CERSAI', jurisdiction_id, 'NATIONAL',
       'Security interest registry',
       'Mortgage and collateral registration'
FROM jurisdictions WHERE name = 'India';


SELECT j.name AS jurisdiction, r.name, r.scope
FROM regulators r
JOIN jurisdictions j ON j.jurisdiction_id = r.jurisdiction_id
ORDER BY j.name;

COMMIT;