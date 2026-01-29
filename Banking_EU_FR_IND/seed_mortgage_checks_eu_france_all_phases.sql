-- ==========================================================
-- EU + FRANCE mortgage lifecycle checks (ALL 6 PHASES)
-- Principle-based EU baseline + France operational reality
-- ==========================================================

-- Helper pattern:
-- Insert checks for (EU or France) + specific phase_name

-- =========================
-- PHASE 1: Onboarding & Documentation
-- =========================

-- EU baseline
INSERT OR IGNORE INTO mortgage_phase_checks
(phase_id, jurisdiction_id, check_order, check_name, check_category, required_evidence, is_mandatory, notes)
SELECT p.phase_id, j.jurisdiction_id, v.check_order, v.check_name, v.check_category, v.required_evidence, v.is_mandatory, v.notes
FROM mortgage_lifecycle_phases p
JOIN jurisdictions j ON j.name='EU'
JOIN (
  SELECT 1 AS check_order, 'Customer identification & verification (KYC)' AS check_name,
         'KYC/AML' AS check_category,
         'Valid ID, proof of address; verification record' AS required_evidence,
         1 AS is_mandatory,
         'Baseline onboarding controls' AS notes
  UNION ALL SELECT 2, 'AML / sanctions / PEP screening', 'KYC/AML',
         'Screening evidence/logs', 1, 'AML controls'
  UNION ALL SELECT 3, 'Affordability assessment (income + expenses + obligations)', 'Credit',
         'Income proofs, expense estimate, obligations summary, affordability worksheet', 1,
         'EU principle: ability-to-repay'
  UNION ALL SELECT 4, 'Creditworthiness assessment (history/registries where applicable)', 'Credit',
         'Credit history evidence / registry query outputs', 1,
         'Country-specific implementation'
  UNION ALL SELECT 5, 'Pre-contractual information pack (ESIS/standard disclosures)', 'Compliance',
         'Disclosure pack + acknowledgement timestamp', 1,
         'MCD transparency requirement'
  UNION ALL SELECT 6, 'Data processing basis logged (GDPR) + privacy notice delivered', 'Compliance',
         'Privacy notice delivery + lawful basis/consent log', 1,
         'Operational GDPR hygiene'
) v
WHERE p.phase_name='Onboarding & Documentation';

-- France specifics
-- France specifics (FIXED: alias columns in the first SELECT)
INSERT OR IGNORE INTO mortgage_phase_checks
(phase_id, jurisdiction_id, check_order, check_name, check_category, required_evidence, is_mandatory, notes)
SELECT
  p.phase_id,
  j.jurisdiction_id,
  v.check_order,
  v.check_name,
  v.check_category,
  v.required_evidence,
  v.is_mandatory,
  v.notes
FROM mortgage_lifecycle_phases p
JOIN jurisdictions j ON j.name='France'
JOIN (
  SELECT
    1 AS check_order,
    'KYC (ID + address) + AML screening' AS check_name,
    'KYC/AML' AS check_category,
    'Pièce d’identité, justificatif domicile, screening record' AS required_evidence,
    1 AS is_mandatory,
    'Standard onboarding' AS notes

  UNION ALL
  SELECT 2, 'Income proof & stability (payslips/tax/bank statements)', 'Income',
         'Bulletins de salaire, avis d’imposition, relevés bancaires', 1,
         'Used for affordability and stability'

  UNION ALL
  SELECT 3, 'Debt ratio (DSTI) estimate & rule check', 'Credit',
         'DSTI worksheet + obligations summary', 1,
         'France: HCSF framework (DSTI cap / maturity cap)'

  UNION ALL
  SELECT 4, 'Insurance approach captured (borrower insurance intent)', 'Process',
         'Insurance quote/intent note, exclusions discussion log', 0,
         'Common in mortgage journey'

  UNION ALL
  SELECT 5, 'Broker channel disclosure (if through intermediary)', 'Compliance',
         'Intermediary info + fees disclosure (if applicable)', 0,
         'Broker-heavy distribution'

  UNION ALL
  SELECT 6, 'Usury cap check (taux d’usure compatibility)', 'Compliance',
         'APR/cost breakdown vs usury threshold for period', 1,
         'France: legal max rate cap (incl. costs)'
) v
WHERE p.phase_name='Onboarding & Documentation';



-- =========================
-- PHASE 2: Pre-Sanction Verification
-- =========================

-- EU baseline
INSERT OR IGNORE INTO mortgage_phase_checks
(phase_id, jurisdiction_id, check_order, check_name, check_category, required_evidence, is_mandatory, notes)
SELECT p.phase_id, 
j.jurisdiction_id, 
v.check_order, 
v.check_name, 
v.check_category, 
v.required_evidence, 
v.is_mandatory, 
v.notes
FROM mortgage_lifecycle_phases p
JOIN jurisdictions j ON j.name='EU'
JOIN (
  SELECT 1 AS check_order, 
  'Document verification & consistency checks' AS check_name,
  'Fraud' AS check_category,
  'Verification logs; mismatch record; follow-up notes' AS required_evidence,
  1 AS is_mandatory,
  'Fraud prevention' AS notes
  UNION ALL SELECT 2, 'Source-of-funds / source-of-income reasonableness', 'KYC/AML',
         'Income narrative + supporting documents', 1,
         'Risk-based checks'
  UNION ALL SELECT 3, 'Property information capture (basic) & eligibility gating', 'Property',
         'Property details, preliminary docs, eligibility checklist', 1,
         'Before full due diligence'
  UNION ALL SELECT 4, 'Operational risk checks (identity, impersonation, doc fraud)', 'Fraud',
         'Risk flags + escalation notes', 1,
         'Bank policy controls'
) v
WHERE p.phase_name='Pre-Sanction Verification';

-- France specifics (lighter than India fieldwork, more documentation-driven)
INSERT OR IGNORE INTO mortgage_phase_checks
(phase_id, jurisdiction_id, check_order, check_name, check_category, required_evidence, is_mandatory, notes)
SELECT 
p.phase_id, 
j.jurisdiction_id, 
v.check_order, 
v.check_name, 
v.check_category, 
v.required_evidence, 
v.is_mandatory, 
v.notes
FROM mortgage_lifecycle_phases p
JOIN jurisdictions j ON j.name='France'
JOIN (
  SELECT 
  1 AS check_order, 
  'Completeness check of borrower file (dossier)' AS check_name,
  'Process' AS check_category,
  'Document checklist; missing-doc tracker' AS required_evidence,
  1 AS is_mandatory,
  'Operational “dossier” discipline' AS notes
  UNION ALL SELECT 2, 'Affordability stress check (rate/expense sensitivity)', 'Credit',
         'Stress scenario worksheet; decision notes', 1,
         'Prudent underwriting practice'
  UNION ALL SELECT 3, 'Broker file validation (if broker channel)', 'Process',
         'Broker pack; validation checklist; fee transparency', 0,
         'Common channel in France'
  UNION ALL SELECT 4, 'Anti-fraud controls (identity/doc anomalies)', 'Fraud',
         'Red-flag list; verification record; escalation ticket', 1,
         'Fraud prevention'
) v
WHERE p.phase_name='Pre-Sanction Verification';


-- =========================
-- PHASE 3: Credit Approval & Legal Due Diligence
-- =========================

-- EU baseline (MCD creditworthiness + property valuation + governance)
INSERT OR IGNORE INTO mortgage_phase_checks
(phase_id, jurisdiction_id, check_order, check_name, check_category, required_evidence, is_mandatory, notes)
SELECT p.phase_id, j.jurisdiction_id, v.check_order, v.check_name, v.check_category, v.required_evidence, v.is_mandatory, v.notes
FROM mortgage_lifecycle_phases p
JOIN jurisdictions j ON j.name='EU'
JOIN (
  SELECT 1 AS check_order, 'Formal creditworthiness decision (ability-to-repay)' AS check_name, 'Credit' AS check_category,
         'Decision memo; affordability worksheet; obligations summary' AS required_evidence, 1 AS is_mandatory,
         'Core MCD obligation' AS notes
  UNION ALL SELECT 2, 'Property valuation (independent or policy-compliant)', 'Property',
         'Valuation report + methodology note', 1,
         'MCD valuation principle'
  UNION ALL SELECT 3, 'APR / total cost calculation validated', 'Compliance',
         'APR computation sheet; fees list', 1,
         'Consumer transparency + pricing discipline'
  UNION ALL SELECT 4, 'Decision governance (approver authority + audit trail)', 'Compliance',
         'Approval log; delegation/authority record', 1,
         'EBA governance expectations'
  UNION ALL SELECT 5, 'Offer documentation prepared (terms, conditions, disclosures)', 'Process',
         'Offer pack; key terms summary; acknowledgement workflow', 1,
         'Prepares for contracting'
) v
WHERE p.phase_name='Credit Approval & Legal Due Diligence';

-- France specifics (notary/security/guarantee logic + HCSF + usury)
INSERT OR IGNORE INTO mortgage_phase_checks
(phase_id, jurisdiction_id, check_order, check_name, check_category, required_evidence, is_mandatory, notes)
SELECT p.phase_id, j.jurisdiction_id, v.check_order, v.check_name, v.check_category, v.required_evidence, v.is_mandatory, v.notes
FROM mortgage_lifecycle_phases p
JOIN jurisdictions j ON j.name='France'
JOIN (
  SELECT 1 AS check_order, 'HCSF compliance check (DSTI + maturity)' AS check_name, 'Compliance' AS check_category,
         'DSTI worksheet + maturity; exception log if any' AS required_evidence, 1 AS is_mandatory,
         'Macroprudential compliance' AS notes
  UNION ALL SELECT 2, 'Property valuation (policy compliant)', 'Property',
         'Valuation report', 1,
         'Collateral adequacy'
  UNION ALL SELECT 3, 'Security choice: guarantee (caution) vs mortgage charge', 'Legal',
         'Security selection note; guarantor/guarantee docs OR mortgage deed path', 1,
         'France uses guarantee frequently; mortgage via notary possible'
  UNION ALL SELECT 4, 'Usury cap (taux d’usure) final check on full cost', 'Compliance',
         'APR/cost vs usury threshold snapshot', 1,
         'Legal cap must not be exceeded'
  UNION ALL SELECT 5, 'Offer pack prepared (offre de prêt) incl. mandatory information', 'Process',
         'Offer pack; acceptance workflow prepared', 1,
         'Formal offer stage'
  UNION ALL SELECT 6, 'Mandatory reflection period controls prepared (10 days)', 'Compliance',
         'Offer sent date; acceptance earliest date controls', 1,
         'Borrower protection timing rule'
) v
WHERE p.phase_name='Credit Approval & Legal Due Diligence';


-- =========================
-- PHASE 4: Disbursement & Security Perfection
-- =========================

-- EU baseline
INSERT OR IGNORE INTO mortgage_phase_checks
(phase_id, jurisdiction_id, check_order, check_name, check_category, required_evidence, is_mandatory, notes)
SELECT p.phase_id, j.jurisdiction_id, v.check_order, v.check_name, v.check_category, v.required_evidence, v.is_mandatory, v.notes
FROM mortgage_lifecycle_phases p
JOIN jurisdictions j ON j.name='EU'
JOIN (
  SELECT 1 AS check_order, 'Contract execution & record retention' AS check_name, 'Legal' AS check_category,
         'Signed contract; storage/audit record' AS required_evidence, 1 AS is_mandatory,
         'Enforceability + audit' AS notes
  UNION ALL SELECT 2, 'Security registration/perfection (country registry)', 'Registry',
         'Registry filing proof / notary acts (country-specific)', 1,
         'Perfection of lender rights'
  UNION ALL SELECT 3, 'Disbursement controls & payee validation', 'Process',
         'Payee validation; maker-checker controls; disbursement instruction', 1,
         'Operational risk control'
  UNION ALL SELECT 4, 'Insurance activation (as required by lender/program)', 'Process',
         'Insurance policy and premium record', 0,
         'Common requirement'
) v
WHERE p.phase_name='Disbursement & Security Perfection';

-- France specifics (notary signing + funds release + security registration)
INSERT OR IGNORE INTO mortgage_phase_checks
(phase_id, jurisdiction_id, check_order, check_name, check_category, required_evidence, is_mandatory, notes)
SELECT p.phase_id, j.jurisdiction_id, v.check_order, v.check_name, v.check_category, v.required_evidence, v.is_mandatory, v.notes
FROM mortgage_lifecycle_phases p
JOIN jurisdictions j ON j.name='France'
JOIN (
  SELECT 1 AS check_order, 'Offer acceptance after reflection period (>=10 days)' AS check_name, 'Compliance' AS check_category,
         'Accepted offer date vs received date proof' AS required_evidence, 1 AS is_mandatory,
         'Cannot accept before the allowed date' AS notes
  UNION ALL SELECT 2, 'Notary coordination for purchase deed and fund release', 'Process',
         'Notary appointment, deed schedule, funds call', 1,
         'France: notary central in property transfer'
  UNION ALL SELECT 3, 'Security implementation: guarantee/caution or mortgage registration', 'Legal',
         'Guarantee certificate OR notarial mortgage filing proof', 1,
         'Security must be in place'
  UNION ALL SELECT 4, 'Final disbursement to notary/seller and accounting posting', 'Process',
         'Funds transfer proof; ledger postings', 1,
         'Controlled disbursement'
  UNION ALL SELECT 5, 'Borrower insurance effective (date aligned with disbursement)', 'Process',
         'Insurance effective date + policy record', 0,
         'Commonly required'
) v
WHERE p.phase_name='Disbursement & Security Perfection';


-- =========================
-- PHASE 5: Post-Disbursement Monitoring
-- =========================

-- EU baseline (EBA lifecycle monitoring)
INSERT OR IGNORE INTO mortgage_phase_checks
(phase_id, jurisdiction_id, check_order, check_name, check_category, required_evidence, is_mandatory, notes)
SELECT p.phase_id, j.jurisdiction_id, v.check_order, v.check_name, v.check_category, v.required_evidence, v.is_mandatory, v.notes
FROM mortgage_lifecycle_phases p
JOIN jurisdictions j ON j.name='EU'
JOIN (
  SELECT 1 AS check_order, 'Repayment monitoring + early warning indicators' AS check_name, 'Monitoring' AS check_category,
         'Servicing dashboard; EWS triggers; action log' AS required_evidence, 1 AS is_mandatory,
         'EBA: prevent performing loans turning non-performing' AS notes
  UNION ALL SELECT 2, 'Customer servicing & conduct controls (complaints, support)', 'Servicing',
         'Requests log; complaint handling log', 1,
         'Conduct expectations'
  UNION ALL SELECT 3, 'Periodic portfolio reviews (risk + concentration)', 'Monitoring',
         'Portfolio review note; risk reports', 0,
         'Bank risk management'
) v
WHERE p.phase_name='Post-Disbursement Monitoring';

-- France specifics
INSERT OR IGNORE INTO mortgage_phase_checks
(phase_id, jurisdiction_id, check_order, check_name, check_category, required_evidence, is_mandatory, notes)
SELECT p.phase_id, j.jurisdiction_id, v.check_order, v.check_name, v.check_category, v.required_evidence, v.is_mandatory, v.notes
FROM mortgage_lifecycle_phases p
JOIN jurisdictions j ON j.name='France'
JOIN (
  SELECT 1 AS check_order, 'EMI monitoring & incident detection' AS check_name, 'Monitoring' AS check_category,
         'Payment incident log; arrears dashboard' AS required_evidence, 1 AS is_mandatory,
         'Servicing discipline' AS notes
  UNION ALL SELECT 2, 'Early engagement / hardship handling (forbearance options)', 'Servicing',
         'Hardship assessment; forbearance decision record', 0,
         'Before default escalation'
  UNION ALL SELECT 3, 'Insurance continuity checks (if lender requires)', 'Process',
         'Policy status; renewal record', 0,
         'Risk control'
) v
WHERE p.phase_name='Post-Disbursement Monitoring';


-- =========================
-- PHASE 6: Delinquency, Recovery & Closure
-- =========================

-- EU baseline (principle-based)
INSERT OR IGNORE INTO mortgage_phase_checks
(phase_id, jurisdiction_id, check_order, check_name, check_category, required_evidence, is_mandatory, notes)
SELECT p.phase_id, j.jurisdiction_id, v.check_order, v.check_name, v.check_category, v.required_evidence, v.is_mandatory, v.notes
FROM mortgage_lifecycle_phases p
JOIN jurisdictions j ON j.name='EU'
JOIN (
  SELECT 1 AS check_order, 'Arrears classification and collections workflow' AS check_name, 'Collections' AS check_category,
         'DPD/arrears report; workflow actions log' AS required_evidence, 1 AS is_mandatory,
         'Structured collections' AS notes
  UNION ALL SELECT 2, 'Forbearance assessment before enforcement', 'Servicing',
         'Forbearance assessment + decision log', 0,
         'Consumer protection oriented'
  UNION ALL SELECT 3, 'Legal enforcement (country court/secured process)', 'Legal',
         'Legal file; notices; court filings (country-specific)', 0,
         'Varies widely by member state'
  UNION ALL SELECT 4, 'Closure / release of security post-recovery', 'Legal',
         'Release docs; registry updates', 1,
         'Clean closure'
) v
WHERE p.phase_name='Delinquency, Recovery & Closure';

-- France specifics (still principle-based: collections + legal path + security release)
INSERT OR IGNORE INTO mortgage_phase_checks
(phase_id, jurisdiction_id, check_order, check_name, check_category, required_evidence, is_mandatory, notes)
SELECT p.phase_id, j.jurisdiction_id, v.check_order, v.check_name, v.check_category, v.required_evidence, v.is_mandatory, v.notes
FROM mortgage_lifecycle_phases p
JOIN jurisdictions j ON j.name='France'
JOIN (
  SELECT 1 AS check_order, 'Arrears detection + soft collections' AS check_name, 'Collections' AS check_category,
         'Arrears dashboard; call/email logs; payment promises' AS required_evidence, 1 AS is_mandatory,
         'Early collections' AS notes
  UNION ALL SELECT 2, 'Rescheduling/forbearance decision (if eligible)', 'Servicing',
         'Decision note; revised schedule', 0,
         'Before legal'
  UNION ALL SELECT 3, 'Legal escalation (notices/court as applicable)', 'Legal',
         'Notice file; legal counsel notes; filings if any', 0,
         'Depends on security type and case'
  UNION ALL SELECT 4, 'Security enforcement / recovery proceeds handling', 'Recovery',
         'Recovery allocation sheet; settlement record', 0,
         'Outcome stage'
  UNION ALL SELECT 5, 'Closure + security release (mainlevée / guarantee closure)', 'Legal',
         'Release document; registry update if mortgage; closure record', 1,
         'Final closure hygiene'
) v
WHERE p.phase_name='Delinquency, Recovery & Closure';


SELECT
  j.name AS jurisdiction,
  p.phase_order,
  p.phase_name,
  c.check_order,
  c.check_name,
  c.check_category,
  c.is_mandatory
FROM mortgage_phase_checks c
JOIN jurisdictions j ON j.jurisdiction_id = c.jurisdiction_id
JOIN mortgage_lifecycle_phases p ON p.phase_id = c.phase_id
WHERE j.name IN ('EU','France')
ORDER BY j.name, p.phase_order, c.check_order;


SELECT
  j.name AS jurisdiction,
  p.phase_order,
  p.phase_name,
  COUNT(*) AS checks_count
FROM mortgage_phase_checks c
JOIN jurisdictions j ON j.jurisdiction_id = c.jurisdiction_id
JOIN mortgage_lifecycle_phases p ON p.phase_id = c.phase_id
WHERE j.name IN ('EU','France')
GROUP BY j.name, p.phase_order, p.phase_name
ORDER BY j.name, p.phase_order;
