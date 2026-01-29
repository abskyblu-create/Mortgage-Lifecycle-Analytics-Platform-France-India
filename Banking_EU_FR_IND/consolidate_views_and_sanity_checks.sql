-- ==========================================================
-- Consolidation views for mortgage lifecycle analysis
-- ==========================================================

-- Main joined view
CREATE VIEW IF NOT EXISTS vw_mortgage_checks AS
SELECT
  j.name AS jurisdiction,
  p.phase_order,
  p.phase_name,
  c.check_order,
  c.check_name,
  c.check_category,
  c.required_evidence,
  c.is_mandatory,
  c.notes
FROM mortgage_phase_checks c
JOIN jurisdictions j ON j.jurisdiction_id = c.jurisdiction_id
JOIN mortgage_lifecycle_phases p ON p.phase_id = c.phase_id;

-- A compact “EU vs France vs India” comparison slice
CREATE VIEW IF NOT EXISTS vw_mortgage_checks_compact AS
SELECT
  jurisdiction,
  phase_order,
  phase_name,
  check_order,
  check_name,
  check_category,
  is_mandatory
FROM vw_mortgage_checks;


SELECT *
FROM vw_mortgage_checks
WHERE jurisdiction IN ('EU','France','India')
ORDER BY jurisdiction, phase_order, check_order;


SELECT
  jurisdiction,
  phase_order,
  phase_name,
  COUNT(*) AS checks_count,
  SUM(is_mandatory) AS mandatory_count
FROM vw_mortgage_checks
GROUP BY jurisdiction, phase_order, phase_name
ORDER BY jurisdiction, phase_order;


SELECT jurisdiction, phase_order, phase_name, check_order, check_name
FROM vw_mortgage_checks
WHERE required_evidence IS NULL OR TRIM(required_evidence)=''
ORDER BY jurisdiction, phase_order, check_order;


SELECT jurisdiction, phase_name, check_name, COUNT(*) AS cnt
FROM vw_mortgage_checks
GROUP BY jurisdiction, phase_name, check_name
HAVING COUNT(*) > 1;


