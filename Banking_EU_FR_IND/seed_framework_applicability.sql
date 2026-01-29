	-- =========================
-- EU applicability
-- =========================
INSERT OR IGNORE INTO framework_applicability (framework_id, jurisdiction_id, status)
SELECT f.framework_id, j.jurisdiction_id, 'ACTIVE'
FROM frameworks f, jurisdictions j
WHERE j.name = 'EU'
AND f.name IN (
  'Basel III',
  'CRR / CRD',
  'Mortgage Credit Directive (MCD)',
  'GDPR'
);

-- =========================
-- France applicability
-- =========================
INSERT OR IGNORE INTO framework_applicability (framework_id, jurisdiction_id, status, implementation_note)
SELECT f.framework_id, j.jurisdiction_id, 'ACTIVE',
       'Implemented under French law and supervised by ACPR/CNIL'
FROM frameworks f, jurisdictions j
WHERE j.name = 'France'
AND f.name IN (
  'Basel III',
  'CRR / CRD',
  'Mortgage Credit Directive (MCD)',
  'GDPR'
);

-- =========================
-- India applicability
-- =========================
INSERT OR IGNORE INTO framework_applicability (framework_id, jurisdiction_id, status)
SELECT f.framework_id, j.jurisdiction_id, 'ACTIVE'
FROM frameworks f, jurisdictions j
WHERE j.name = 'India'
AND f.name IN (
  'Basel III',
  'RBI Housing Finance Guidelines',
  'SARFAESI Act',
  'Insolvency and Bankruptcy Code (IBC)'
);

SELECT j.name AS jurisdiction, f.name AS framework
FROM framework_applicability fa
JOIN frameworks f ON f.framework_id = fa.framework_id
JOIN jurisdictions j ON j.jurisdiction_id = fa.jurisdiction_id
ORDER BY j.name, f.name;
