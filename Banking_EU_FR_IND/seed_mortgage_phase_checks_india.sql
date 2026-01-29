-- =========================
-- Mortgage Phase Checks (Checklist items)
-- Phase-wise + Jurisdiction-wise
-- =========================

CREATE TABLE IF NOT EXISTS mortgage_phase_checks (
  check_id          INTEGER PRIMARY KEY AUTOINCREMENT,
  phase_id          INTEGER NOT NULL,
  jurisdiction_id   INTEGER NOT NULL,

  check_order       INTEGER NULL,              -- ordering within a phase (optional)
  check_name        TEXT NOT NULL,             -- e.g., "KYC verification", "CIBIL check"
  check_category    TEXT NULL,                 -- KYC/Income/Credit/Property/Legal/Registry/Monitoring/Fraud
  required_evidence TEXT NULL,                 -- docs or evidence to collect
  is_mandatory      INTEGER NOT NULL DEFAULT 1 CHECK (is_mandatory IN (0,1)),
  notes             TEXT NULL,

  UNIQUE (phase_id, jurisdiction_id, check_name),

  FOREIGN KEY (phase_id) REFERENCES mortgage_lifecycle_phases(phase_id) ON DELETE RESTRICT,
  FOREIGN KEY (jurisdiction_id) REFERENCES jurisdictions(jurisdiction_id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_mpc_phase ON mortgage_phase_checks(phase_id);
CREATE INDEX IF NOT EXISTS idx_mpc_jurisdiction ON mortgage_phase_checks(jurisdiction_id);


SELECT name
FROM sqlite_master
WHERE type='table' AND name='mortgage_phase_checks';


-- =========================
-- Mortgage Lifecycle Checks
-- INDIA - Phase 1: Onboarding & Documentation
-- =========================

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
JOIN jurisdictions j ON j.name = 'India'
JOIN (
  SELECT 1 AS check_order, 'KYC (Identity + Address) verification' AS check_name,
         'KYC/AML' AS check_category,
         'PAN, Aadhaar/Passport/Driving License, photo, address proof' AS required_evidence,
         1 AS is_mandatory,
         'Basic onboarding KYC' AS notes
  UNION ALL
  SELECT 2, 'AML / Sanctions / PEP screening', 'KYC/AML',
         'Screening evidence / system logs / declaration', 1,
         'As per AML policy'
  UNION ALL
  SELECT 3, 'Credit bureau check (CIBIL/Experian/Equifax/CRIF)', 'Credit',
         'Bureau report(s), score, enquiry history', 1,
         'Used for eligibility and risk grading'
  UNION ALL
  SELECT 4, 'Income proof collection', 'Income',
         'Salary slips/Form 16/ITR, bank statements (typically 6–12 months)', 1,
         'Salaried vs self-employed document set differs'
  UNION ALL
  SELECT 5, 'Employment / Business verification (basic)', 'Income',
         'Employer confirmation / ID card / business proofs (GST, invoices) if applicable', 1,
         'Initial verification before field checks'
  UNION ALL
  SELECT 6, 'Bank statement analysis (repayment behavior & obligations)', 'Credit',
         'Account statements; EMI history; bounce/return markers; existing loans', 1,
         'Helps assess stability and hidden obligations'
  UNION ALL
  SELECT 7, 'Existing loan obligation check (DTI/FOIR estimation)', 'Credit',
         'Obligation summary from bureau + bank statements', 1,
         'Compute FOIR/DTI as per policy'
  UNION ALL
  SELECT 8, 'Applicant profile & eligibility assessment', 'Credit',
         'Age, tenure fitment, income eligibility worksheet, program eligibility', 1,
         'Pre-check before processing fees/sanction steps'
  UNION ALL
  SELECT 9, 'Document authenticity / consistency checks', 'Fraud',
         'Cross-check names/DOB/address; mismatch log; verification notes', 1,
         'Catch discrepancies early'
  UNION ALL
  SELECT 10, 'Consent capture for bureau & processing', 'Compliance',
          'Signed consent form / digital consent record', 1,
          'Mandatory for bureau pulls and processing'
  UNION ALL
  SELECT 11, 'Co-applicant/Guarantor identification (if applicable)', 'KYC/AML',
          'KYC docs + relationship proof; consent', 0,
          'Case-dependent'
  UNION ALL
  SELECT 12, 'Initial property details capture (basic)', 'Property',
          'Property address, seller/builder details, preliminary docs if available', 0,
          'Full due diligence happens in later phases'
) v
WHERE p.phase_name = 'Onboarding & Documentation';


SELECT
  p.phase_order,
  p.phase_name,
  c.check_order,
  c.check_name,
  c.check_category,
  c.is_mandatory
FROM mortgage_phase_checks c
JOIN mortgage_lifecycle_phases p ON p.phase_id = c.phase_id
JOIN jurisdictions j ON j.jurisdiction_id = c.jurisdiction_id
WHERE j.name = 'India' AND p.phase_name = 'Onboarding & Documentation'
ORDER BY c.check_order;


-- =========================
-- Mortgage Lifecycle Checks
-- INDIA - Phase 2: Pre-Sanction Verification
-- =========================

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
JOIN jurisdictions j ON j.name = 'India'
JOIN (
  SELECT
    1 AS check_order,
    'Residence verification (field visit)' AS check_name,
    'Verification' AS check_category,
    'Residence visit report, verifier notes, photos/geo-tag if policy allows' AS required_evidence,
    1 AS is_mandatory,
    'Confirm address, stability, and occupancy' AS notes

  UNION ALL
  SELECT 2, 'Office / workplace verification (for salaried)', 'Verification',
         'Office visit report or HR confirmation notes; employment proof re-check', 0,
         'Depends on risk tier/policy'

  UNION ALL
  SELECT 3, 'Business verification (for self-employed)', 'Verification',
         'Business premises visit report; GST/business proofs; cashflow indicators', 0,
         'Case-dependent; common for self-employed'

  UNION ALL
  SELECT 4, 'Neighbour / local reference checks', 'Verification',
         'Reference names + contact notes; neighbour feedback summary', 0,
         'Used as fraud-screen in some cases'

  UNION ALL
  SELECT 5, 'Property site visit (pre-sanction)', 'Property',
         'Property inspection report; construction stage notes; photos if policy', 1,
         'Validate existence, stage of construction, and basic suitability'

  UNION ALL
  SELECT 6, 'Property mapping / address validation', 'Property',
         'Map pin/location proof; site sketch; landmark validation notes', 0,
         'More common in high-fraud geographies'

  UNION ALL
  SELECT 7, 'Builder / seller profile check (basic)', 'Property',
         'Builder/seller details; reputation notes; preliminary checks if applicable', 0,
         'Important for under-construction / developer tie-ups'

  UNION ALL
  SELECT 8, 'Fraud red-flag screening (field findings)', 'Fraud',
         'Red-flag checklist; discrepancies log; escalation notes', 1,
         'Mismatch handling before credit decision'

  UNION ALL
  SELECT 9, 'Pre-sanction report (PSR) preparation', 'Process',
         'PSR document; verifier sign-off; supporting attachments', 1,
         'Consolidates verification findings'

  UNION ALL
  SELECT 10, 'Policy exception identification (if any)', 'Credit',
          'Exception note; compensating factors; approval authority reference', 0,
          'Only if case deviates from policy'

  UNION ALL
  SELECT 11, 'Tele-verification / welcome call (pre-sanction)', 'Verification',
          'Call log/record reference; answers captured; discrepancy notes', 0,
          'Often used as an additional identity/fraud check'

  UNION ALL
  SELECT 12, 'Re-validation of documents (random/sample checks)', 'Fraud',
          'Re-check notes; verification source logs', 0,
          'Risk-based / sample-based'
) v
WHERE p.phase_name = 'Pre-Sanction Verification';


SELECT
  p.phase_name,
  c.check_order,
  c.check_name,
  c.check_category,
  c.is_mandatory
FROM mortgage_phase_checks c
JOIN mortgage_lifecycle_phases p ON p.phase_id = c.phase_id
JOIN jurisdictions j ON j.jurisdiction_id = c.jurisdiction_id
WHERE j.name='India' AND p.phase_name='Pre-Sanction Verification'
ORDER BY c.check_order;


-- =========================
-- Mortgage Lifecycle Checks
-- INDIA - Phase 3: Credit Approval & Legal Due Diligence
-- =========================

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
JOIN jurisdictions j ON j.name = 'India'
JOIN (
  SELECT
    1 AS check_order,
    'Credit appraisal & risk grading' AS check_name,
    'Credit' AS check_category,
    'Appraisal note, scorecard outputs, FOIR/DTI calculation sheet, policy program mapping' AS required_evidence,
    1 AS is_mandatory,
    'Core credit decision document' AS notes

  UNION ALL
  SELECT 2, 'Loan file creation & document indexing', 'Process',
         'File checklist, document index, missing-doc tracker', 1,
         'Ensures completeness and auditability'

  UNION ALL
  SELECT 3, 'Technical valuation (property inspection by engineer)', 'Property',
         'Technical valuation report, layout/plan checks, property photos (if policy)', 1,
         'Confirms property condition and suitability'

  UNION ALL
  SELECT 4, 'Market valuation / price reasonableness check', 'Property',
         'Market valuation report, comparable sales, valuation rationale', 1,
         'Used for LTV and collateral adequacy'

  UNION ALL
  SELECT 5, 'Legal title search & legal opinion', 'Legal',
         'Advocate legal report, title chain summary, risk flags, recommended conditions', 1,
         'Checks ownership, title clarity, litigations'

  UNION ALL
  SELECT 6, 'Encumbrance / registry checks (Sub-Registrar / EC)', 'Legal',
         'Encumbrance Certificate (EC) / search report, registry extracts', 1,
         'Confirms no existing charges/claims (as per available records)'

  UNION ALL
  SELECT 7, 'KYC/credit discrepancies resolution', 'Fraud',
         'Discrepancy log, clarification docs, approval notes', 1,
         'Resolve mismatches before sanction'

  UNION ALL
  SELECT 8, 'Guarantor / co-applicant evaluation (if required)', 'Credit',
         'Guarantor KYC, bureau check, income proof, relationship proof', 0,
         'Case-dependent: risk policy and program'

  UNION ALL
  SELECT 9, 'Final eligibility & sanction amount confirmation', 'Credit',
         'Sanction computation sheet, LTV compliance, repayment schedule draft', 1,
         'Final validation before sanction letter'

  UNION ALL
  SELECT 10, 'Approval authority / delegation of powers (DoP) compliance', 'Compliance',
          'DoP matrix reference, approver sign-off, exception approvals if any', 1,
          'Ensures correct approving authority'

  UNION ALL
  SELECT 11, 'Sanction letter preparation (with conditions precedent)', 'Process',
          'Sanction letter, CP list, acceptance record', 1,
          'CPs must be tracked for disbursement readiness'

  UNION ALL
  SELECT 12, 'Negative list / internal delinquency check', 'Credit',
          'Internal system check, prior delinquency flags, fraud watchlist results', 0,
          'Depends on lender controls; recommended'

  UNION ALL
  SELECT 13, 'Insurance requirements finalisation (property/life if applicable)', 'Process',
          'Insurance requirement note, premium estimate, insurer quote (if needed)', 0,
          'Often mandatory at disbursement; captured here for readiness'

  UNION ALL
  SELECT 14, 'Documentation gap closure (additional/supporting docs)', 'Process',
          'Additional documents list, customer submission, verifier confirmation', 1,
          'Closes pending docs before moving to disbursement phase'
) v
WHERE p.phase_name = 'Credit Approval & Legal Due Diligence';


SELECT
  p.phase_name,
  c.check_order,
  c.check_name,
  c.check_category,
  c.is_mandatory
FROM mortgage_phase_checks c
JOIN mortgage_lifecycle_phases p ON p.phase_id = c.phase_id
JOIN jurisdictions j ON j.jurisdiction_id = c.jurisdiction_id
WHERE j.name='India' AND p.phase_name='Credit Approval & Legal Due Diligence'
ORDER BY c.check_order;

-- =========================
-- Mortgage Lifecycle Checks
-- INDIA - Phase 4: Disbursement & Security Perfection
-- =========================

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
JOIN jurisdictions j ON j.name = 'India'
JOIN (
  SELECT
    1 AS check_order,
    'Conditions Precedent (CP) compliance check before disbursement' AS check_name,
    'Compliance' AS check_category,
    'CP checklist, fulfilment evidence, approver sign-off' AS required_evidence,
    1 AS is_mandatory,
    'No disbursement until CPs are met' AS notes

  UNION ALL
  SELECT 2, 'Loan agreement execution & documentation (signatures/stamping)', 'Legal',
         'Executed loan agreement, sanction acceptance, KYC confirmations, stamp duty/stamping proof', 1,
         'Legal enforceability of contract'

  UNION ALL
  SELECT 3, 'Security creation (mortgage/charge) documentation', 'Legal',
         'Mortgage deed / MODT / security docs, witness details, annexures', 1,
         'Create enforceable security interest'

  UNION ALL
  SELECT 4, 'Disbursement instruction & payee validation', 'Process',
         'Customer request, seller/builder details, bank account proof, maker-checker log', 1,
         'Reduce wrong-payee and fraud risk'

  UNION ALL
  SELECT 5, 'Disbursement mode control (direct to party / tranche-based)', 'Process',
         'Disbursement schedule, builder demand letter (if construction), tranche tracker', 1,
         'Ensures proper allocation of funds'

  UNION ALL
  SELECT 6, 'Property insurance / life insurance activation (as applicable)', 'Process',
         'Policy copy, premium receipt, beneficiary details, assignment if required', 0,
         'Often mandatory; depends on lender program'

  UNION ALL
  SELECT 7, 'CERSAI registration / charge filing (secured interest)', 'Registry',
         'CERSAI acknowledgement/reference, filing proof, charge details', 1,
         'Critical for secured enforcement and priority'

  UNION ALL
  SELECT 8, 'Final property documents collection & safe custody entry', 'Process',
         'Original documents receipt list, safe custody register entry, vault reference', 1,
         'Controls collateral documentation'

  UNION ALL
  SELECT 9, 'Standing instructions / NACH / ECS setup for EMI', 'Servicing',
         'NACH/ECS mandate, bank confirmation, repayment schedule shared', 1,
         'Ensures repayment mechanism in place'

  UNION ALL
  SELECT 10, 'Post-disbursement welcome communication & terms confirmation', 'Servicing',
          'Welcome letter/email/SMS, key terms summary, grievance contacts', 0,
          'Improves transparency and reduces disputes'

  UNION ALL
  SELECT 11, 'Construction-stage monitoring setup (for under-construction loans)', 'Monitoring',
          'Inspection plan, tranche release rules, monitoring checklist', 0,
          'Only for construction-linked disbursements'

  UNION ALL
  SELECT 12, 'Record updates in core systems (loan account creation)', 'Process',
          'Loan account number, system screenshots/logs, GL postings verification', 1,
          'Accounting + audit trail'
) v
WHERE p.phase_name = 'Disbursement & Security Perfection';


SELECT
  p.phase_name,
  c.check_order,
  c.check_name,
  c.check_category,
  c.is_mandatory
FROM mortgage_phase_checks c
JOIN mortgage_lifecycle_phases p ON p.phase_id = c.phase_id
JOIN jurisdictions j ON j.jurisdiction_id = c.jurisdiction_id
WHERE j.name='India' AND p.phase_name='Disbursement & Security Perfection'
ORDER BY c.check_order;


-- =========================
-- Mortgage Lifecycle Checks
-- INDIA - Phase 5: Post-Disbursement Monitoring
-- =========================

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
JOIN jurisdictions j ON j.name = 'India'
JOIN (
  SELECT
    1 AS check_order,
    'EMI monitoring & bounce tracking' AS check_name,
    'Monitoring' AS check_category,
    'Repayment dashboard, bounce/return log, overdue ageing report' AS required_evidence,
    1 AS is_mandatory,
    'Core ongoing account monitoring' AS notes

  UNION ALL
  SELECT 2, 'End-use / fund utilisation verification (where applicable)', 'Monitoring',
         'Utilisation proof (builder receipts/invoices), inspection notes, tranche justification', 0,
         'More relevant for construction-linked disbursements'

  UNION ALL
  SELECT 3, 'Construction progress verification (for tranche loans)', 'Monitoring',
         'Site visit report, progress photos (if policy), engineer certificate', 0,
         'Triggers next tranche release'

  UNION ALL
  SELECT 4, 'Physical visits / follow-up calls (risk-based)', 'Monitoring',
         'Visit/call logs, outcomes, customer updates', 0,
         'Risk-based periodic checks'

  UNION ALL
  SELECT 5, 'No diversion of funds / anomaly detection', 'Fraud',
         'Transaction monitoring notes, red-flag alerts, investigation notes', 0,
         'Identify misuse or suspicious patterns'

  UNION ALL
  SELECT 6, 'Early Warning Signals (EWS) monitoring', 'Monitoring',
         'EWS rules list, alert reports (salary stop, repeated bounces, bureau downgrades)', 1,
         'Early detection prevents NPA'

  UNION ALL
  SELECT 7, 'Periodic credit bureau refresh (where policy allows)', 'Credit',
         'Refresh bureau report, new obligations, score movement', 0,
         'Policy-driven / consent-dependent'

  UNION ALL
  SELECT 8, 'Insurance renewal / policy continuity checks', 'Process',
         'Renewal receipts, policy status, lapse alerts', 0,
         'Reduces collateral risk; lender policies vary'

  UNION ALL
  SELECT 9, 'Customer communication & servicing (statements, requests)', 'Servicing',
         'Statements sent, service request logs, resolution notes', 1,
         'Ongoing customer experience + compliance'

  UNION ALL
  SELECT 10, 'Account review & monitoring report preparation', 'Process',
          'Periodic review note, monitoring report, exceptions/escalations', 0,
          'Used in audits and portfolio reviews'

  UNION ALL
  SELECT 11, 'Hardship identification & early forbearance offer', 'Servicing',
          'Hardship assessment, forbearance offer/decision log', 0,
          'Before delinquency escalates'

  UNION ALL
  SELECT 12, 'Portfolio controls (sampling / audit checks)', 'Compliance',
          'QC checklist, audit findings, corrective actions', 0,
          'Internal control function'
) v
WHERE p.phase_name = 'Post-Disbursement Monitoring';


SELECT
  p.phase_name,
  c.check_order,
  c.check_name,
  c.check_category,
  c.is_mandatory
FROM mortgage_phase_checks c
JOIN mortgage_lifecycle_phases p ON p.phase_id = c.phase_id
JOIN jurisdictions j ON j.jurisdiction_id = c.jurisdiction_id
WHERE j.name='India' AND p.phase_name='Post-Disbursement Monitoring'
ORDER BY c.check_order;

-- =========================
-- Mortgage Lifecycle Checks
-- INDIA - Phase 6: Delinquency, Recovery & Closure
-- =========================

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
JOIN jurisdictions j ON j.name = 'India'
JOIN (
  SELECT
    1 AS check_order,
    'Delinquency identification & DPD classification' AS check_name,
    'Collections' AS check_category,
    'DPD ageing report, repayment history, system flags' AS required_evidence,
    1 AS is_mandatory,
    'Trigger point for collections workflow' AS notes

  UNION ALL
  SELECT 2, 'Soft collections (calls, reminders, digital nudges)', 'Collections',
         'Call logs, SMS/email records, payment promise notes', 1,
         'Primary recovery channel in early delinquency'

  UNION ALL
  SELECT 3, 'Field collections / follow-up visit (risk-based)', 'Collections',
         'Visit report, customer interaction notes, payment intent outcome', 0,
         'Used if soft collections ineffective'

  UNION ALL
  SELECT 4, 'Late fee / penal interest application (as per policy)', 'Compliance',
         'System calculation, customer notification, policy reference', 0,
         'Must align with RBI conduct norms'

  UNION ALL
  SELECT 5, 'Hardship assessment & restructuring / forbearance decision', 'Servicing',
         'Hardship assessment, restructuring terms, approval notes', 0,
         'Before legal escalation where feasible'

  UNION ALL
  SELECT 6, 'NPA classification (90+ DPD) & provisioning trigger', 'Compliance',
         'NPA tagging record, provisioning calculation, policy reference', 1,
         'Regulatory classification threshold'

  UNION ALL
  SELECT 7, 'Legal notice issuance (pre-enforcement)', 'Legal',
         'Demand notice, acknowledgement proof, advocate letter', 1,
         'Formal escalation step'

  UNION ALL
  SELECT 8, 'SARFAESI action initiation (secured enforcement)', 'Legal',
         'SARFAESI notice, possession notice, enforcement timeline', 1,
         'Key Indian secured recovery mechanism'

  UNION ALL
  SELECT 9, 'Asset possession & valuation (if enforced)', 'Legal',
         'Possession memo, valuation report, inventory list', 0,
         'Depends on borrower response and asset status'

  UNION ALL
  SELECT 10, 'Auction / sale process (as applicable)', 'Legal',
          'Auction notice, bids received, sale confirmation, proceeds allocation', 0,
          'As per SARFAESI / policy'

  UNION ALL
  SELECT 11, 'One-Time Settlement (OTS) / negotiated settlement', 'Recovery',
          'OTS proposal, approval notes, settlement receipt', 0,
          'Alternative to auction/legal completion'

  UNION ALL
  SELECT 12, 'Recovery proceeds appropriation & accounting', 'Process',
          'Recovery allocation sheet, GL entries, customer intimation', 1,
          'Ensure correct accounting treatment'

  UNION ALL
  SELECT 13, 'Write-off / technical write-off (if applicable)', 'Compliance',
          'Write-off approval, policy reference, accounting entries', 0,
          'After recovery exhaustion'

  UNION ALL
  SELECT 14, 'Account closure & security release (post recovery)', 'Legal',
          'No-dues certificate, charge satisfaction, document return, CERSAI closure', 1,
          'Final lifecycle closure step'

  UNION ALL
  SELECT 15, 'Post-recovery reporting & regulatory disclosures', 'Compliance',
          'MIS reports, regulatory returns, audit trail', 1,
          'Required for audits and regulators'
) v
WHERE p.phase_name = 'Delinquency, Recovery & Closure';


SELECT
  p.phase_name,
  c.check_order,
  c.check_name,
  c.check_category,
  c.is_mandatory
FROM mortgage_phase_checks c
JOIN mortgage_lifecycle_phases p ON p.phase_id = c.phase_id
JOIN jurisdictions j ON j.jurisdiction_id = c.jurisdiction_id
WHERE j.name='India' AND p.phase_name='Delinquency, Recovery & Closure'
ORDER BY c.check_order;

