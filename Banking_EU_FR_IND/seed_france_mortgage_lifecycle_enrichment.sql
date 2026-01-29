-- ==========================================================
-- France Mortgage Lifecycle Enrichment (ALL PHASES)
-- Uses WITH ... VALUES to avoid UNION alias errors in SQLite
-- ==========================================================

-- Helper: Insert checks for a given phase (France only)
-- NOTE: Uses INSERT OR IGNORE so rerunning is safe.

-- -------------------------
-- PHASE 1: Onboarding & Documentation (France - enriched)
-- -------------------------
WITH v(check_order, check_name, check_category, required_evidence, is_mandatory, notes) AS (
  VALUES
  (1, 'KYC identity + address verification + AML/PEP screening', 'KYC/AML',
      'Pièce d’identité / titre de séjour, justificatif domicile, screening logs', 1,
      'Foundational borrower identity and AML controls'),
  (2, 'Household composition capture (co-borrower, dependents)', 'Underwriting',
      'Household declaration; co-borrower details', 1,
      'France underwriting is typically household-based'),
  (3, 'Marital property regime (régime matrimonial) recorded', 'Legal',
      'Marriage regime evidence (if applicable); legal note', 0,
      'Can impact enforceability and ownership'),
  (4, 'Income proof & stability (CDI/CDD/freelance) validated', 'Income',
      '3 bulletins de salaire, avis d’imposition, employment status proof', 1,
      'Used for affordability and stability assessment'),
  (5, 'Bank statements behaviour review (3–6 months)', 'Credit',
      'Relevés bancaires (3–6 months) + analyst notes', 1,
      'Detect payment stress patterns'),
  (6, 'Usury cap compatibility check (taux d’usure)', 'Compliance',
      'APR/cost breakdown vs applicable usury threshold snapshot', 1,
      'Legal max APR/cost must not be exceeded')
)
INSERT OR IGNORE INTO mortgage_phase_checks
(phase_id, jurisdiction_id, check_order, check_name, check_category, required_evidence, is_mandatory, notes)
SELECT p.phase_id, j.jurisdiction_id, v.check_order, v.check_name, v.check_category, v.required_evidence, v.is_mandatory, v.notes
FROM mortgage_lifecycle_phases p
JOIN jurisdictions j ON j.name='France'
JOIN v
WHERE p.phase_name='Onboarding & Documentation';


-- -------------------------
-- PHASE 2: Pre-Sanction & Verification (France - enriched)
-- -------------------------
WITH v(check_order, check_name, check_category, required_evidence, is_mandatory, notes) AS (
  VALUES
  (1, 'HCSF DSTI check (≤ 35%)', 'Compliance',
      'DSTI worksheet incl. insurance + obligations; exception log if any', 1,
      'Macroprudential constraint (France)'),
  (2, 'HCSF maturity check (≤ 25 years, with defined exceptions)', 'Compliance',
      'Amortization schedule; maturity rule check; exception basis', 1,
      'France: maturity caps and derogations exist'),
  (3, 'Stress-test repayment capacity (rate / expense sensitivity)', 'Credit',
      'Stress scenario worksheet + decision note', 1,
      'Prudence against rate movements'),
  (4, 'Employment stability scoring (CDI/CDD/freelance continuity)', 'Underwriting',
      'Employment history summary; stability score notes', 1,
      'Key underwriting input'),
  (5, 'Banque de France incident file checks (FICP/FCC flags)', 'Credit',
      'FICP/FCC check evidence + analyst interpretation', 0,
      'Banks may consult incident indicators depending on process')
)
INSERT OR IGNORE INTO mortgage_phase_checks
(phase_id, jurisdiction_id, check_order, check_name, check_category, required_evidence, is_mandatory, notes)
SELECT p.phase_id, j.jurisdiction_id, v.check_order, v.check_name, v.check_category, v.required_evidence, v.is_mandatory, v.notes
FROM mortgage_lifecycle_phases p
JOIN jurisdictions j ON j.name='France'
JOIN v
WHERE p.phase_name='Pre-Sanction Verification';


-- -------------------------
-- PHASE 3: Credit Approval & Legal Due Diligence (France - enriched)
-- -------------------------
WITH v(check_order, check_name, check_category, required_evidence, is_mandatory, notes) AS (
  VALUES
  (1, 'Loan committee / delegated authority approval logged', 'Governance',
      'Approval memo; delegation/authority log; audit trail', 1,
      'Decision governance'),
  (2, 'Offre de prêt prepared (regulated offer pack)', 'Compliance',
      'Offer pack; disclosures; APR and fees breakdown', 1,
      'Offer documentation is tightly regulated'),
  (3, '10-day reflection period control (délai de réflexion)', 'Compliance',
      'Offer receipt date; acceptance earliest-date control', 1,
      'Borrower cannot accept before 10 days'),
  (4, 'Property title / encumbrance checks (notary/legal path)', 'Legal',
      'Title verification summary; encumbrance notes', 1,
      'Legal clearance before contracting'),
  (5, 'Urban planning / zoning compliance checks', 'Legal',
      'Urban planning extracts / compliance notes', 0,
      'Depends on property and lender policy'),
  (6, 'Mandatory diagnostics captured (e.g., DPE energy)', 'Property',
      'Diagnostics documents; DPE reference', 0,
      'Often required in the transaction file')
)
INSERT OR IGNORE INTO mortgage_phase_checks
(phase_id, jurisdiction_id, check_order, check_name, check_category, required_evidence, is_mandatory, notes)
SELECT p.phase_id, j.jurisdiction_id, v.check_order, v.check_name, v.check_category, v.required_evidence, v.is_mandatory, v.notes
FROM mortgage_lifecycle_phases p
JOIN jurisdictions j ON j.name='France'
JOIN v
WHERE p.phase_name='Credit Approval & Legal Due Diligence';


-- -------------------------
-- PHASE 4: Disbursement & Security Perfection (France - enriched)
-- -------------------------
WITH v(check_order, check_name, check_category, required_evidence, is_mandatory, notes) AS (
  VALUES
  (1, 'Notary coordination: deed signing + funds call schedule', 'Process',
      'Notary appointment; deed schedule; funds call/settlement note', 1,
      'Notaire is central actor'),
  (2, 'Security choice recorded (guarantee/caution vs mortgage charge)', 'Legal',
      'Security selection note; guarantee certificate OR mortgage deed path', 1,
      'France often uses guarantees (e.g., Crédit Logement)'),
  (3, 'Lien registration/perfection completed (registry/notary)', 'Registry',
      'Registration proof / notarial filing proof', 1,
      'Ensures enforceable collateral'),
  (4, 'Disbursement execution controlled (release to notary/seller)', 'Process',
      'Transfer proof; ledger postings; maker-checker controls', 1,
      'Funds release controlled'),
  (5, 'Borrower insurance effective (assurance emprunteur) aligned', 'Servicing',
      'Insurance policy record; effective date alignment', 0,
      'Often required by lender')
)
INSERT OR IGNORE INTO mortgage_phase_checks
(phase_id, jurisdiction_id, check_order, check_name, check_category, required_evidence, is_mandatory, notes)
SELECT p.phase_id, j.jurisdiction_id, v.check_order, v.check_name, v.check_category, v.required_evidence, v.is_mandatory, v.notes
FROM mortgage_lifecycle_phases p
JOIN jurisdictions j ON j.name='France'
JOIN v
WHERE p.phase_name='Disbursement & Security Perfection';


-- -------------------------
-- PHASE 5: Post-Disbursement Monitoring (France - enriched)
-- -------------------------
WITH v(check_order, check_name, check_category, required_evidence, is_mandatory, notes) AS (
  VALUES
  (1, 'Payment regularity monitoring + early warning triggers', 'Monitoring',
      'Servicing dashboard; EWS triggers; action log', 1,
      'Early hardship detection encouraged'),
  (2, 'Insurance validity monitoring (borrower + property)', 'Servicing',
      'Insurance status; renewal record', 0,
      'Insurance compliance over time'),
  (3, 'Life event tracking (job loss, divorce) for risk review', 'Monitoring',
      'Customer contact logs; event flags; review note', 0,
      'Supportive servicing reduces defaults'),
  (4, 'Restructuring preference (pre-contentious) documented', 'Collections',
      'Forbearance/restructuring assessment notes', 0,
      'Preference for restructure before enforcement')
)
INSERT OR IGNORE INTO mortgage_phase_checks
(phase_id, jurisdiction_id, check_order, check_name, check_category, required_evidence, is_mandatory, notes)
SELECT p.phase_id, j.jurisdiction_id, v.check_order, v.check_name, v.check_category, v.required_evidence, v.is_mandatory, v.notes
FROM mortgage_lifecycle_phases p
JOIN jurisdictions j ON j.name='France'
JOIN v
WHERE p.phase_name='Post-Disbursement Monitoring';


-- -------------------------
-- PHASE 6: Delinquency, Recovery & Closure (France - enriched)
-- -------------------------
WITH v(check_order, check_name, check_category, required_evidence, is_mandatory, notes) AS (
  VALUES
  (1, 'Delinquency staging (30/60-90/90+ DPD) recorded', 'Collections',
      'DPD staging logic; arrears reports', 1,
      'Operational staging into pre-contentious/contentious'),
  (2, 'Formal notice (mise en demeure) issued & logged', 'Legal',
      'Notice copy; delivery proof; timeline log', 1,
      'Formal step before legal escalation'),
  (3, 'Borrower mediation / support rights tracked', 'Servicing',
      'Mediation/contact log; hardship assessment record', 0,
      'Consumer protection doctrine'),
  (4, 'Banque de France incident reporting considerations (FICP etc.)', 'Compliance',
      'Incident report log; reference notes', 0,
      'Depending on incident type and status'),
  (5, 'Judicial dependency marker (court process required for enforcement)', 'Legal',
      'Legal counsel notes; court filing status; case id if any', 0,
      'Enforcement typically judicial and slower'),
  (6, 'Bailiff (huissier/commissaire de justice) action tracking', 'Legal',
      'Bailiff instruction; action logs', 0,
      'Key actor in enforcement process'),
  (7, 'Seasonal enforcement friction marker (trêve hivernale)', 'Legal',
      'Flag if eviction steps impacted by winter truce window', 0,
      'Eviction restrictions exist during trêve hivernale'),
  (8, 'Resolution path captured (restructure/grace/settlement/foreclosure)', 'Recovery',
      'Outcome + allocation sheet; closure reason', 1,
      'Closure requires reason and traceability'),
  (9, 'Security release / closure hygiene (mainlevée / guarantee closure)', 'Legal',
      'Release docs; registry update if mortgage; closure record', 1,
      'Final closure and release')
)
INSERT OR IGNORE INTO mortgage_phase_checks
(phase_id, jurisdiction_id, check_order, check_name, check_category, required_evidence, is_mandatory, notes)
SELECT p.phase_id, j.jurisdiction_id, v.check_order, v.check_name, v.check_category, v.required_evidence, v.is_mandatory, v.notes
FROM mortgage_lifecycle_phases p
JOIN jurisdictions j ON j.name='France'
JOIN v
WHERE p.phase_name='Delinquency, Recovery & Closure';


SELECT
  jurisdiction,
  phase_order,
  phase_name,
  COUNT(*) AS checks_count,
  SUM(is_mandatory) AS mandatory_count
FROM vw_mortgage_checks
WHERE jurisdiction='France'
GROUP BY jurisdiction, phase_order, phase_name
ORDER BY phase_order;

